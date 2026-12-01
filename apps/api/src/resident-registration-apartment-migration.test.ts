import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const migrationPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../supabase/migrations/20261201134921_allow_pending_resident_apartment_registration.sql",
);

test("pending residents can receive their apartment only through the service-role registration RPC", async () => {
  const sql = await readFile(migrationPath, "utf8");

  assert.match(sql, /membership_status = 'active'/);
  assert.match(sql, /membership_status = 'invited'/);
  assert.match(sql, /auth\.role\(\) = 'service_role'/);
  assert.match(sql, /current_setting\('cbnest\.registration_apartment_assignment', true\)/);
  assert.match(sql, /NEW\.resident_user_id::text \|\| ':' \|\| NEW\.estate_id::text/);

  const markerSet = sql.indexOf("PERFORM pg_catalog.set_config(");
  const assignmentInsert = sql.indexOf("INSERT INTO public.resident_units");
  const markerClear = sql.indexOf("set_config('cbnest.registration_apartment_assignment', '', true)");
  assert.ok(markerSet >= 0 && markerSet < assignmentInsert);
  assert.ok(assignmentInsert < markerClear);

  assert.match(sql, /em\.status IN \('invited', 'active'\)/);
  assert.match(sql, /REVOKE ALL ON FUNCTION public\.register_resident_apartment[\s\S]*FROM PUBLIC, anon, authenticated/);
  assert.match(sql, /GRANT EXECUTE ON FUNCTION public\.register_resident_apartment[\s\S]*TO service_role/);
});

test("the invited-membership exception does not weaken maintenance or visitor membership checks", async () => {
  const sql = await readFile(migrationPath, "utf8");
  const maintenance = sql.slice(sql.indexOf("ELSIF TG_TABLE_NAME = 'maintenance_requests'"), sql.indexOf("ELSIF TG_TABLE_NAME = 'visitor_passes'"));
  const visitors = sql.slice(sql.indexOf("ELSIF TG_TABLE_NAME = 'visitor_passes'"), sql.indexOf("END IF;\n  RETURN NEW;"));

  assert.match(maintenance, /m\.status = 'active'/);
  assert.match(visitors, /m\.status = 'active'/);
  assert.match(visitors, /m\.membership_role = 'resident'/);
});
