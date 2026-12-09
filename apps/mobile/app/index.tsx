import React, { useCallback, useEffect, useRef, useState } from "react";
import { AppState, Pressable, StyleSheet, Text, View } from "react-native";
import { Redirect } from "expo-router";
import type { Session } from "@supabase/supabase-js";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase, supabaseConfigured } from "../lib/supabase";
import LoginScreen from "../src/features/auth/LoginScreen";
import ResidentRegistrationScreen from "../src/features/auth/ResidentRegistrationScreen";
import SplashScreen from "../components/SplashScreen";
import { getApiBaseUrl } from "../src/lib/api-url";
import { subscribeConnectionRestored } from "../src/lib/connection-events";
import * as ExpoSplashScreen from "expo-splash-screen";
import AppLogo from "../src/features/shared/AppLogo";
type Role = "resident" | "security";
type Membership = { estate_id: string; membership_role: string; status: string };
type ProfileResponse = {
  estateMemberships?: Membership[];
  residentUnits?: { units?: { buildings?: { estate_id?: string } | null } | null }[];
  globalRoles?: string[];
  error?: string;
};
const normalizeRole = (value?: string | null) => value?.trim().toLowerCase().replace(/-/g, "_") || "";
type RoleErrorKind = "network" | "access" | "verification";
class RoleCheckError extends Error {
  kind: RoleErrorKind;
  status?: number;
  constructor(message: string, kind: RoleErrorKind, status?: number) {
    super(message);
    this.name = "RoleCheckError";
    this.kind = kind;
    this.status = status;
  }
}
const isTransientRoleError = (error: unknown) => {
  if (!(error instanceof Error)) return false;
  const details = (error.name + " " + error.message).toLowerCase();
  const status = (error as Error & { status?: number }).status;
  return error.name === "TypeError" || error.name === "AbortError" ||
    error.name === "TimeoutError" || details.includes("fetchrequestcanceled") ||
    details.includes("network request failed") || details.includes("failed to fetch") ||
    (typeof status === "number" && status >= 500);
};
const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds));
const ROLE_REQUEST_TIMEOUT_MS = 25_000;
function fetchWithRoleTimeout(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = ROLE_REQUEST_TIMEOUT_MS,
): Promise<Response> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      const error = new Error("Role verification request timed out.");
      error.name = "TimeoutError";
      reject(error);
    }, timeoutMs);
    // Do not abort native fetch on timeout. Expo Go on iOS can surface
    // AbortController cancellation as a network failure even when the API
    // request is still completing. Ignore late results after the timeout.
    fetch(input, init).then(
      response => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(response);
      },
      error => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        reject(error);
      },
    );
  });
}

export default function MobileEntryRoute() {
  const [session, setSession] = useState<Session | null>(null);
  const [restoring, setRestoring] = useState(true);
  const [checkingRole, setCheckingRole] = useState(false);
  const [roleError, setRoleError] = useState("");
  const [roleErrorKind, setRoleErrorKind] = useState<RoleErrorKind | null>(null);
  const roleCheckInFlight = useRef<{ token: string; promise: Promise<Role> } | null>(null);
  const roleNetworkProbeDone = useRef(false);
  const [message, setMessage] = useState("");
  const [registration, setRegistration] = useState(false);

  useEffect(() => {
    if (!restoring) {
      void ExpoSplashScreen.hideAsync().catch((error) => {
        console.warn("[CB Nest splash] Could not hide native splash:", error);
      });
    }
  }, [restoring]);

  useEffect(() => {
    let active = true;
    let settled = false;
    const sessionTimeout = setTimeout(() => {
      if (!active || settled) return;
      settled = true;
      console.warn("[CB Nest Supabase session restore] Timed out after 5 seconds.");
      setMessage("Session restoration timed out. You can sign in again.");
      setSession(null);
      setRestoring(false);
    }, 5_000);
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active || settled) return;
      settled = true;
      clearTimeout(sessionTimeout);
      if (error) {
        console.error("[CB Nest Supabase session restore] Failed", {
          name: error.name,
          message: error.message,
          status: (error as typeof error & { status?: number }).status,
        });
        setMessage("We couldn't restore your session. Please sign in again.");
      }
      setSession(data.session);
      setRestoring(false);
    }).catch((error) => {
      if (active && !settled) {
        settled = true;
        clearTimeout(sessionTimeout);
        console.error("[CB Nest Supabase session restore] Failed:", error);
        setMessage("We couldn't restore your session. Please sign in again.");
        setRestoring(false);
      }
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => { active = false; clearTimeout(sessionTimeout); data.subscription.unsubscribe(); };
  }, []);

  const refreshRole = useCallback((token: string): Promise<Role> => {
    if (roleCheckInFlight.current) {
      const activeCheck = roleCheckInFlight.current;
      if (activeCheck.token === token) return activeCheck.promise;
      return activeCheck.promise.catch(() => null as unknown as Role).then(() => refreshRole(token));
    }
    const run = async (): Promise<Role> => {
      const apiBaseUrl = getApiBaseUrl();
      if (!apiBaseUrl) throw new RoleCheckError(
        "The mobile API address is missing. Set EXPO_PUBLIC_API_URL in apps/mobile/.env, then restart Expo with --clear.",
        "verification"
      );
      setCheckingRole(true);
      setRoleError("");
      // Keep network-error state active while automatic recovery is running.
      // Callers clear the error kind only after verification succeeds.
      for (let attempt = 1; attempt <= 3; attempt += 1) {
        try {
          // Avoid AbortSignal.timeout on iOS: native fetch cancellation was
          // previously being surfaced as a false role/access failure.
          console.info("[CB Nest role check] Starting authenticated verification", { attempt, apiBaseUrl });
          // One-time unauthenticated probe isolates React Native fetch/networking
          // from bearer-token validation. A 401 is the expected healthy response.
          if (!roleNetworkProbeDone.current) {
            roleNetworkProbeDone.current = true;
            const probeStartedAt = Date.now();
            console.info("[CB Nest role check] Starting unauthenticated API health probe");
            try {
              const probeResponse = await fetchWithRoleTimeout(
                apiBaseUrl + "/health",
                { headers: { Accept: "application/json", "Cache-Control": "no-cache" } },
                8_000,
              );
              const healthBody = await probeResponse.json().catch(() => ({})) as {
                status?: string; service?: string; database?: string; authentication?: string;
              };
              console.info("[CB Nest role check] API health probe completed", {
                httpStatus: probeResponse.status,
                apiStatus: healthBody.status,
                service: healthBody.service,
                database: healthBody.database,
                authentication: healthBody.authentication,
                durationMs: Date.now() - probeStartedAt,
              });
            } catch (probeError) {
              console.warn("[CB Nest role check] API health probe failed", {
                name: probeError instanceof Error ? probeError.name : typeof probeError,
                message: probeError instanceof Error ? probeError.message : String(probeError),
                durationMs: Date.now() - probeStartedAt,
              });
            }
          }
          // /v1/me already returns the authenticated user's active estate memberships
          // and resident units. A second /v1/estates call repeated the full auth
          // middleware (token verification, account status and legal consent),
          // adding latency without contributing any role information.
          const profileResponse = await fetchWithRoleTimeout(apiBaseUrl + "/v1/me", {
            headers: { Authorization: "Bearer " + token, Accept: "application/json" },
          });
          console.info("[CB Nest role check] API response status", { attempt, profileStatus: profileResponse.status });
          if ([401, 403].includes(profileResponse.status)) {
            throw new RoleCheckError("Your session is not authorised for mobile access. Sign in again or contact your estate administrator.", "access", profileResponse.status);
          }
          if (!profileResponse.ok) {
            const body = await profileResponse.json().catch(() => ({})) as { error?: string };
            const failure = new Error(body.error || "The CB Nest service could not verify your account.") as Error & { status?: number };
            failure.status = profileResponse.status;
            throw failure;
          }
          const profileBody = await profileResponse.json() as ProfileResponse;
          const activeMemberships = (profileBody.estateMemberships || []).filter(m => m.status?.trim().toLowerCase() === "active");
          const roles = new Set(activeMemberships.map(m => normalizeRole(m.membership_role)));
          const hasResidentUnit = (profileBody.residentUnits || []).length > 0;
          const role: Role | null =
            roles.has("resident") || hasResidentUnit ? "resident" :
            roles.has("security") ? "security" : null;
          if (!role) throw new RoleCheckError(
            "No active Resident or Security role was found. Facility Manager and Super Admin accounts must use the web portal.",
            "access"
          );
          return role;
        } catch (error) {
          console.error("[CB Nest role check] Request failed", {
            attempt,
            name: error instanceof Error ? error.name : typeof error,
            message: error instanceof Error ? error.message : String(error),
            status: error instanceof RoleCheckError ? error.status : (error as { status?: number } | null)?.status,
          });
          if (error instanceof RoleCheckError && error.kind === "access") throw error;
          if (isTransientRoleError(error)) {
            if (attempt < 3) { await wait(500 * attempt); continue; }
            throw new RoleCheckError("Can't connect to CB Nest right now. Check your internet connection and tap to retry.", "network");
          }
          throw new RoleCheckError(error instanceof Error ? error.message : "We couldn't verify your account. Please try again.", "verification");
        }
      }
      throw new RoleCheckError("Can't connect to CB Nest right now. Check your internet connection and tap to retry.", "network");
    };
    const pending = run().finally(() => {
      setCheckingRole(false);
      if (roleCheckInFlight.current?.promise === pending) roleCheckInFlight.current = null;
    });
    roleCheckInFlight.current = { token, promise: pending };
    return pending;
  }, []);

  const [verifiedRole, setVerifiedRole] = useState<Role | null>(null);
  useEffect(() => {
    let active = true;
    setVerifiedRole(null);
    setRoleError("");
    if (!session?.access_token) return () => { active = false; };
    void refreshRole(session.access_token).then(role => {
      if (active) setVerifiedRole(role);
    }).catch(error => {
      if (active) {
        setRoleError(error instanceof Error ? error.message : "Unable to verify your mobile role.");
        setRoleErrorKind(error instanceof RoleCheckError ? error.kind : "verification");
      }
    });
    return () => { active = false; };
  }, [session?.access_token, refreshRole]);


  // Recover role verification automatically after a transient network failure.
  // The connection banner emits an event when connectivity returns; a slower
  // 20-second foreground check also covers networks that recover gradually.
  useEffect(() => {
    if (!session?.access_token || roleErrorKind !== "network" || verifiedRole) return;
    let active = true;
    let retryInFlight = false;
    const retryRoleCheck = () => {
      if (!active || retryInFlight || AppState.currentState !== "active") return;
      retryInFlight = true;
      void refreshRole(session.access_token).then((role) => {
        if (!active) return;
        setVerifiedRole(role);
        setRoleError("");
        setRoleErrorKind(null);
      }).catch((error) => {
        if (!active) return;
        setRoleError(error instanceof Error ? error.message : "Can't connect to CB Nest right now.");
        setRoleErrorKind(error instanceof RoleCheckError ? error.kind : "network");
      }).finally(() => {
        retryInFlight = false;
      });
    };
    const unsubscribe = subscribeConnectionRestored(retryRoleCheck);
    const interval = setInterval(retryRoleCheck, 20_000);
    const appStateSubscription = AppState.addEventListener("change", (next) => {
      if (next === "active") retryRoleCheck();
    });
    return () => {
      active = false;
      unsubscribe();
      clearInterval(interval);
      appStateSubscription.remove();
    };
  }, [session?.access_token, roleErrorKind, verifiedRole, refreshRole]);

  const submitAuth = async (email: string, password: string) => {
    setMessage("");
    if (!supabaseConfigured) throw new Error("Sign-in configuration is missing. Contact your administrator.");
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@") || !password) throw new Error("Enter your registered email address and password.");
    const { data, error } = await supabase.functions.invoke("account-login", { body: { email: cleanEmail, password } });
    if (error) {
      const response = (error as { context?: Response }).context;
      const status = response?.status;
      const body = response
        ? await response.clone().json().catch(() => ({})) as { error?: string; message?: string; retry_after_seconds?: number }
        : {};
      console.error("[CB Nest account login] Edge Function rejected request", {
        status,
        error: body.error || error.name,
        message: body.message || error.message,
      });
      if (body.error === "invalid_credentials" || status === 401) {
        throw new Error("Email or password is incorrect. Check your details and try again.");
      }
      if (body.error === "account_locked" || status === 423) {
        throw new Error(body.message || "Your account is temporarily locked. Please try again later.");
      }
      if (body.error === "email_not_confirmed") {
        throw new Error(body.message || "Your email address has not been confirmed.");
      }
      if (body.error === "account_pending_approval") {
        throw new Error(body.message || "Your account is awaiting administrator approval.");
      }
      if (status === 429) {
        throw new Error(body.message || "Too many sign-in attempts. Please wait and try again.");
      }
      throw new Error(body.message || (status && status >= 500
        ? "CB Nest sign-in is temporarily unavailable. Please try again shortly."
        : "Sign-in could not be completed. Please try again."));
    }
    if (data?.error) {
      const retry = Number(data.retry_after_seconds || 0);
      throw new Error(data.message || (data.error === "account_locked" ? "Account locked. Try again in " + Math.ceil(retry / 60) + " minutes." : "Email or password is incorrect."));
    }
    if (!data?.session) throw new Error("Authentication service returned no session. Please try again.");
    const { error: sessionError } = await supabase.auth.setSession(data.session);
    if (sessionError) throw sessionError;
  };

  const resetPassword = async (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes("@")) { setMessage("Enter your registered email address first."); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
    setMessage(error ? error.message : "If an account exists for this email, a password reset link has been sent.");
  };

  if (restoring || (session && (checkingRole || (!verifiedRole && !roleError)))) return <SplashScreen />;
  if (session && verifiedRole === "resident") return <Redirect href={"/(resident)" as never} />;
  if (session && verifiedRole === "security") return <Redirect href={"/(security)" as never} />;

  if (session && roleError) return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <AppLogo size={72} />
        <Text style={styles.heading}>{roleErrorKind === "access" ? "Mobile access unavailable" : roleErrorKind === "network" ? "Can't connect" : "Unable to verify access"}</Text>
        <Text style={styles.body}>{roleErrorKind === "network" ? "Can't connect, tap to retry. Check your internet connection and try again." : roleError}</Text>
        <Pressable disabled={checkingRole} onPress={() => void refreshRole(session.access_token).then(role => { setVerifiedRole(role); setRoleError(""); setRoleErrorKind(null); }).catch(e => { setRoleError(e instanceof Error ? e.message : "Role check failed."); setRoleErrorKind(e instanceof RoleCheckError ? e.kind : "verification"); })} style={styles.retry}>
          <Text style={styles.retryText}>{checkingRole ? "CONNECTING..." : "RETRY"}</Text>
        </Pressable>
        <Pressable onPress={() => void supabase.auth.signOut()}><Text style={styles.signOut}>SIGN OUT</Text></Pressable>
      </View>
    </SafeAreaView>
  );

  if (registration && !session) return <ResidentRegistrationScreen onBack={() => setRegistration(false)} />;
  return (
    <View style={styles.safe}>
      <LoginScreen onSubmit={submitAuth} onForgotPassword={resetPassword} onCreateAccount={() => setRegistration(true)} />
      {!!message && <Text style={styles.notice}>{message}</Text>}
      {!supabaseConfigured && <Text style={styles.notice}>Sign-in configuration is missing. Contact your administrator.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#080808" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 28, gap: 14 },
  brand: { color: "#D4A84B", fontSize: 20, fontWeight: "900", letterSpacing: 2 },
  heading: { color: "#F7F3EA", fontSize: 21, fontWeight: "800", textAlign: "center" },
  body: { color: "#A7A095", fontSize: 13, lineHeight: 20, textAlign: "center" },
  retry: { borderWidth: 1, borderColor: "#6B5324", borderRadius: 10, paddingHorizontal: 20, paddingVertical: 13, marginTop: 8 },
  retryText: { color: "#D9A93F", fontSize: 11, fontWeight: "900" },
  signOut: { color: "#A7A095", fontSize: 11, fontWeight: "800", padding: 12 },
  notice: { color: "#D4AF37", textAlign: "center", paddingHorizontal: 20, paddingBottom: 14, backgroundColor: "#080808" },
});
