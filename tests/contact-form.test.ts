import assert from "node:assert/strict";
import { test } from "node:test";
import { contactSchema, isTooMany, looksLikeSpam } from "../src/lib/contact-form";

const valid = { name: "Test Guest", phone: "+971 50 000 0000", email: "", message: "I would like to book for two." };

test("a normal message is accepted, with or without an email address", () => {
  assert.ok(contactSchema.safeParse(valid).success);
  assert.ok(contactSchema.safeParse({ ...valid, email: "guest@example.com" }).success);
});

test("mistakes are refused", () => {
  for (const wrong of [{ name: " " }, { phone: "abc" }, { phone: "12" }, { email: "nope" }, { message: "hi" }, { message: "x".repeat(2001) }]) {
    assert.equal(contactSchema.safeParse({ ...valid, ...wrong }).success, false, JSON.stringify(wrong).slice(0, 40));
  }
});

test("automatic messages are recognised", () => {
  const human = { trap: "", seconds: 20, message: valid.message };
  assert.equal(looksLikeSpam(human), false);
  assert.equal(looksLikeSpam({ ...human, trap: "x" }), true);
  assert.equal(looksLikeSpam({ ...human, seconds: 1 }), true);
  assert.equal(looksLikeSpam({ ...human, seconds: NaN }), true);
  assert.equal(looksLikeSpam({ ...human, message: "http://a.com www.b.com" }), true);
});

test("the fifth message in ten minutes waits, other visitors do not", () => {
  for (let i = 0; i < 4; i++) assert.equal(isTooMany("a", 1000 + i), false);
  assert.equal(isTooMany("a", 2000), true);
  assert.equal(isTooMany("b", 2000), false);
  assert.equal(isTooMany("a", 2000 + 10 * 60 * 1000), false);
});
