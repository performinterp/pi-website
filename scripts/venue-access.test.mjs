import { test } from "node:test";
import assert from "node:assert/strict";
import { bslClaim, bslProvidedFor, eventAccess, showsGeneralLine, skipsRequest, stepsToShow } from "../lib/venue-access.ts";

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

const wembleyData = {
  ...wembley,
  note: "BSL at every Wembley concert. Register first.",
  bookingSteps: ["Register for a free Digital Access Pass.", "Book a seat in the BSL area."],
};

test("booked contact_first venue with steps still shows its steps", () => {
  const a = eventAccess({ accessOrder: "contact_first", bookingSteps: ["Email first."] }, { categories: ["Concert"] });
  assert.deepEqual(a.steps, ["Email first."]);
  assert.equal(a.showRequestRoute, true);
});

test("Wembley concert: registration steps, no request route", () => {
  const a = eventAccess(wembleyData, { categories: ["Festival", "Concert"] });
  assert.equal(a.steps.length, 2);
  assert.equal(a.showRequestRoute, false);
  assert.equal(a.contact.bslGuaranteed, true);
});

test("Wembley football: request route, no concert copy or steps", () => {
  const a = eventAccess(wembleyData, { categories: ["Sport"] });
  assert.deepEqual(a.steps, []);
  assert.equal(a.showRequestRoute, true);
  assert.equal(a.contact.note, undefined);
  assert.equal(a.contact.accessOrder, undefined);
  assert.equal(showsGeneralLine(a.contact), true);
});

test("The O2 ticket_first is intact", () => {
  const o2 = { accessOrder: "ticket_first", bookingSteps: ["Buy any ticket."], note: "Buy first." };
  const a = eventAccess(o2, { categories: ["Sport"] });
  assert.equal(a.contact.accessOrder, "ticket_first");
  assert.deepEqual(a.steps, ["Buy any ticket."]);
  assert.equal(a.showRequestRoute, true);
});

const bst = { accessOrder: "provided_no_request", bslGuaranteed: true, bslScope: "main stage", bookingSteps: ["BSL covers the Main Stage."] };

test("BST: whole event in scope, no request route, main-stage claim", () => {
  const a = eventAccess(bst, { categories: ["Festival"] });
  assert.equal(a.showRequestRoute, false);
  assert.deepEqual(a.steps, ["BSL covers the Main Stage."]);
  assert.equal(bslProvidedFor(bst, { categories: ["Festival"] }), true);
  assert.equal(bslClaim("main stage"), "BSL on the main stage");
  assert.equal(bslClaim("concerts"), "BSL at every concert");
});

test("search naming a no-request venue skips the request button", () => {
  assert.equal(skipsRequest(bst), true);
  assert.equal(skipsRequest(undefined), false);
});
