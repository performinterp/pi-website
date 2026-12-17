import { test } from "node:test";
import assert from "node:assert/strict";
import { bslProvidedFor, showsGeneralLine, skipsRequest, stepsToShow } from "../lib/venue-access.ts";

const wembley = { bslGuaranteed: true, bslScope: "concerts", accessOrder: "register_then_buy" };

test("a Festival,Concert event qualifies via any category", () => {
  assert.equal(bslProvidedFor(wembley, { category: "Festival", categories: ["Festival", "Concert"] }), true);
});

test("a non-concert with 'concert' in its name does not qualify", () => {
  assert.equal(bslProvidedFor(wembley, { category: "Sport", categories: ["Sport"], name: "Concert Hall Cup" }), false);
});

test("an unscoped guaranteed venue qualifies for any event", () => {
  assert.equal(bslProvidedFor({ bslGuaranteed: true }, { category: "Sport" }), true);
});

test("steps show whenever present, with or without an access order", () => {
  assert.deepEqual(stepsToShow({ bookingSteps: ["a", { step: 2, text: "b" }] }), ["a", "b"]);
  assert.deepEqual(stepsToShow({ accessOrder: "contact_first" }), []);
  assert.deepEqual(stepsToShow(undefined), []);
});

test("request is skipped only for no-request orders, and only in scope for events", () => {
  assert.equal(skipsRequest(wembley), true);
  assert.equal(skipsRequest(wembley, { categories: ["Concert"] }), true);
  assert.equal(skipsRequest(wembley, { categories: ["Sport"] }), false);
  assert.equal(skipsRequest({ accessOrder: "ticket_first" }), false);
  assert.equal(skipsRequest({ accessOrder: "provided_no_request" }, { categories: ["Sport"] }), true);
});

test("general line only when there is no known order and no steps", () => {
  assert.equal(showsGeneralLine(undefined), true);
  assert.equal(showsGeneralLine({ accessOrder: "unknown" }), true);
  assert.equal(showsGeneralLine({ bookingSteps: ["a"] }), false);
  assert.equal(showsGeneralLine({ accessOrder: "contact_first" }), false);
});
