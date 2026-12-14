import test from "node:test";
import assert from "node:assert/strict";
import { publicAuthConfig } from "./authConfig";

test("browser identity rejects secret keys and credential-bearing origins", () => {
  assert.equal(
    publicAuthConfig("https://identity.test", "sb_publishable_test"),
    true,
  );
  assert.equal(
    publicAuthConfig("https://identity.test", "sb_secret_test"),
    false,
  );
  assert.equal(
    publicAuthConfig(
      "https://user:secret@identity.test",
      "sb_publishable_test",
    ),
    false,
  );
  const token = (role) =>
    "header." + btoa(JSON.stringify({ role })) + ".signature";
  assert.equal(publicAuthConfig("https://identity.test", token("anon")), true);
  assert.equal(
    publicAuthConfig("https://identity.test", token("service_role")),
    false,
  );
});
