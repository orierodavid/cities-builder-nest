import React, { useCallback, useEffect, useRef, useState } from "react";
import { AppState, Pressable, StyleSheet, Text, View } from "react-native";
import { Redirect } from "expo-router";
import type { Session } from "@supabase/supabase-js";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase, supabaseConfigured } from "../lib/supabase";
import LoginScreen from "../src/features/auth/LoginScreen";
import ResidentRegistrationScreen from "../src/features/auth/ResidentRegistrationScreen";
import SplashScreen from "../components/SplashScreen";
import { subscribeConnectionRestored } from "../src/lib/connection-events";
import * as ExpoSplashScreen from "expo-splash-screen";
import AppLogo from "../src/features/shared/AppLogo";
type Role = "resident" | "security";
type Membership = { estate_id: string; membership_role: string; status: string };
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
    error.name === "TimeoutError" || details.includes("network request failed") ||
    details.includes("failed to fetch") || details.includes("fetcherror") ||
    details.includes("timeout") ||
    (typeof status === "number" && (status === 408 || status === 429 || status >= 500));
};
const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds));
const ROLE_REQUEST_TIMEOUT_MS = 12_000;

function withRoleCheckTimeout<T>(operation: Promise<T>, timeoutMs = ROLE_REQUEST_TIMEOUT_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      const error = new Error("Supabase role verification timed out.");
      error.name = "TimeoutError";
      reject(error);
    }, timeoutMs);
    // Do not abort native fetch on iOS. Ignore late results after the deadline.
    operation.then(
      value => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(value);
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

async function resolveSupabaseRole(userId: string): Promise<Role> {
  // This check runs directly against Supabase. RLS enforces the signed-in
  // user's identity, active-account guard and current legal-consent guard.
  // It avoids making the app's initial access gate depend on a separate
  // Vercel-to-Supabase authentication round trip.
  const { data: legalStatus, error: legalError } = await supabase.rpc("get_legal_consent_status");
  if (legalError) {
    const status = (legalError as typeof legalError & { status?: number }).status;
    if (status === 401 || status === 403) {
      throw new RoleCheckError("Your session is no longer authorised. Sign in again.", "access", status);
    }
    throw legalError;
  }
  if (legalStatus?.requiresAcceptance === true) {
    throw new RoleCheckError("Please review and accept the latest CB Nest terms to continue.", "access", 403);
  }

  const [profileResult, roleResult, membershipResult, residentUnitResult] = await Promise.all([
    supabase.from("users")
      .select("id, is_active, is_disabled, deleted_at")
      .eq("id", userId)
      .maybeSingle(),
    supabase.from("user_roles")
      .select("role")
      .eq("user_id", userId),
    supabase.from("estate_memberships")
      .select("estate_id, membership_role, status")
      .eq("user_id", userId)
      .order("created_at", { ascending: true }),
    supabase.from("resident_units")
      .select("unit_id")
      .eq("resident_user_id", userId)
      .is("end_date", null),
  ]);

  const queryError = profileResult.error || roleResult.error || membershipResult.error || residentUnitResult.error;
  if (queryError) {
    const status = (queryError as typeof queryError & { status?: number }).status;
    if (status === 401 || status === 403) {
      throw new RoleCheckError("Your account is not authorised for mobile access. Sign in again or contact your estate administrator.", "access", status);
    }
    throw queryError;
  }

  const profile = profileResult.data;
  if (!profile) {
    throw new RoleCheckError("Your CB Nest account profile could not be found or is disabled. Contact your estate administrator.", "access", 403);
  }
  if (profile.is_disabled === true || profile.deleted_at) {
    throw new RoleCheckError("This CB Nest account is disabled. Contact support if you believe this is an error.", "access", 403);
  }
  if (profile.is_active !== true) {
    throw new RoleCheckError("Your account is awaiting administrator approval. We will email you when it becomes active.", "access", 403);
  }

  const activeMemberships = (membershipResult.data || [])
    .filter(membership => membership.status?.trim().toLowerCase() === "active");
  const roles = new Set(activeMemberships.map(membership => normalizeRole(membership.membership_role)));
  const hasResidentUnit = (residentUnitResult.data || []).length > 0;
  const role: Role | null =
    roles.has("resident") || hasResidentUnit ? "resident" :
    roles.has("security") ? "security" : null;
  if (!role) {
    throw new RoleCheckError(
      "No active Resident or Security role was found. Facility Manager and Super Admin accounts must use the web portal.",
      "access",
    );
  }
  return role;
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

  const refreshRole = useCallback((token: string, userId: string): Promise<Role> => {
    if (roleCheckInFlight.current) {
      const activeCheck = roleCheckInFlight.current;
      if (activeCheck.token === token) return activeCheck.promise;
      return activeCheck.promise.catch(() => null as unknown as Role).then(() => refreshRole(token, userId));
    }
    const run = async (): Promise<Role> => {
      setCheckingRole(true);
      setRoleError("");
      // Keep network-error state active while automatic recovery is running.
      // Callers clear the error kind only after verification succeeds.
      for (let attempt = 1; attempt <= 3; attempt += 1) {
        try {
          const startedAt = Date.now();
          console.info("[CB Nest role check] Starting Supabase role verification", { attempt });
          const role = await withRoleCheckTimeout(resolveSupabaseRole(userId));
          console.info("[CB Nest role check] Supabase role verification completed", {
            attempt,
            durationMs: Date.now() - startedAt,
            role,
          });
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
    void refreshRole(session.access_token, session.user.id).then(role => {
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
      void refreshRole(session.access_token, session.user.id).then((role) => {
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
        <Pressable disabled={checkingRole} onPress={() => void refreshRole(session.access_token, session.user.id).then(role => { setVerifiedRole(role); setRoleError(""); setRoleErrorKind(null); }).catch(e => { setRoleError(e instanceof Error ? e.message : "Role check failed."); setRoleErrorKind(e instanceof RoleCheckError ? e.kind : "verification"); })} style={styles.retry}>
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
