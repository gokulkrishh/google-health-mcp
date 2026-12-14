import assert from "node:assert/strict";
import test from "node:test";
import { expiryWarning, refreshExpiryFrom } from "./auth.js";

const NOW = Date.UTC(2026, 11, 14);

test("a Testing-mode token response is read as a sign-in that expires", () => {
  assert.equal(refreshExpiryFrom({ refresh_token_expires_in: 604799 }, NOW), NOW + 604799_000);
  assert.equal(refreshExpiryFrom({ refresh_token_expires_in: "604799" }, NOW), NOW + 604799_000);
});

test("a token response without refresh_token_expires_in is a sign-in that does not expire", () => {
  assert.equal(refreshExpiryFrom({}, NOW), undefined);
  assert.equal(refreshExpiryFrom({ refresh_token_expires_in: 0 }, NOW), undefined);
  assert.equal(refreshExpiryFrom({ refresh_token_expires_in: "soon" }, NOW), undefined);
});

test("the expiry warning names the date and tells the owner to publish the app", () => {
  assert.equal(expiryWarning(undefined, NOW), "");
  const warning = expiryWarning(NOW + 604799_000, NOW);
  assert.match(warning, /2026-12-20/);
  assert.match(warning, /about 7 days/);
  assert.match(warning, /Publish app/);
});
