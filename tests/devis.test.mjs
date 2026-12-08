import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";
import { NextRequest } from "next/server.js";

const require = createRequire(import.meta.url);

const source = fs.readFileSync("app/api/devis/route.ts", "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const env = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "test-key",
  RESEND_API_KEY: "test-key",
  RESEND_FROM_EMAIL: "Test <test@example.com>",
};

function route(fetch, variables = env) {
  const exports = {};
  vm.runInNewContext(compiled, { exports, require, process: { env: variables }, fetch, Buffer, crypto, console });
  return exports.POST;
}

function request(overrides = {}) {
  return new NextRequest("http://localhost/api/devis", {
    method: "POST",
    body: JSON.stringify({ name: "Test Client", email: "test@example.com", service: "Gardiennage", location: "Bourges", message: "Nous recherchons une prestation de gardiennage.", startedAt: Date.now() - 3000, ...overrides }),
  });
}

test("refuse les demandes si les services ne sont pas configurés", async () => {
  const response = await route(() => { throw new Error("unexpected fetch"); }, {})(request());
  assert.equal(response.status, 503);
  assert.equal((await response.json()).success, false);
});

test("valide les données avant tout envoi", async () => {
  const post = route(() => { throw new Error("unexpected fetch"); });
  for (const invalid of [{ email: "invalide" }, { service: "Caméras" }, { location: "" }, { website: "spam" }, { startedAt: Date.now() }]) {
    const response = await post(request(invalid));
    assert.equal(response.status, 400);
  }
});

test("enregistre la demande puis envoie une notification", async () => {
  const calls = [];
  const post = route(async (url, options) => {
    calls.push({ url, options });
    return new Response(null, { status: 201 });
  });
  const response = await post(request());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true, notificationSent: true });
  assert.match(calls[0].url, /\/rest\/v1\/quote_requests$/);
  assert.equal(calls[1].url, "https://api.resend.com/emails");
  assert.equal(JSON.parse(calls[1].options.body).to[0], "contact@warabasecurity.fr");
});

test("signale une notification échouée sans perdre la demande enregistrée", async () => {
  let count = 0;
  const post = route(async () => new Response(null, { status: ++count === 1 ? 201 : 500 }));
  const response = await post(request());
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { success: true, notificationSent: false });
});

test("ne notifie pas si l'enregistrement échoue", async () => {
  let count = 0;
  const post = route(async () => { count++; return new Response(null, { status: 500 }); });
  const response = await post(request());
  assert.equal(response.status, 502);
  assert.equal((await response.json()).success, false);
  assert.equal(count, 1);
});
