import { test } from "node:test";
import assert from "node:assert/strict";
import { scopedGuidance, venueRequest, bslClaim, bslProvidedFor, eventAccess, showsGeneralLine, skipsRequest, stepsToShow } from "../lib/venue-access.ts";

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

test("request is hidden only for Wembley concerts", () => {
  assert.equal(skipsRequest(wembley, { categories: ["Concert"] }), true);
  assert.equal(skipsRequest(wembley), false); // scoped, no event to check
  assert.equal(skipsRequest(wembley, { categories: ["Sport"] }), false);
  assert.equal(skipsRequest({ accessOrder: "ticket_first" }), false);
  assert.equal(skipsRequest({ accessOrder: "provided_no_request" }, { categories: ["Sport"] }), false); // unscoped never hides
  assert.equal(skipsRequest({ accessOrder: "provided_no_request" }), false);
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

const bst = { accessOrder: "provided_no_request", bslGuaranteed: true, bslScope: "BST main stage", bookingSteps: ["BSL covers the Main Stage."] };

test("BST event: main-stage guidance, request route kept", () => {
  const a = eventAccess(bst, { categories: ["Festival"], name: "BST Hyde Park: Artist" });
  assert.equal(a.showRequestRoute, true);
  assert.deepEqual(a.steps, ["BSL covers the Main Stage."]);
  assert.equal(bslProvidedFor(bst, { categories: ["Festival"], name: "BST Hyde Park: Artist" }), true);
  assert.equal(bslClaim("BST main stage"), "BSL on the BST main stage");
  assert.equal(bslClaim("concerts"), "BSL at every concert");
});

test("search naming a scoped venue (no event) keeps the request button", () => {
  assert.equal(skipsRequest(wembley), false);
  assert.equal(skipsRequest(bst), false);
  assert.equal(skipsRequest(undefined), false);
});

const emirates = {
  accessOrder: "provided_no_request",
  bslScope: "football:arsenal",
  note: "BSL at every home match.",
  bookingSteps: ["Buy your ticket as normal.", "Watch the big screens."],
};

test("football at Emirates: provided steps, request route kept", () => {
  const a = eventAccess(emirates, { categories: ["Sports"], name: "Arsenal v Brentford" });
  assert.equal(a.showRequestRoute, true);
  assert.equal(a.steps.length, 2);
});

test("concert at Emirates: general rules, request route, no football copy", () => {
  const a = eventAccess(emirates, { categories: ["Concert"] });
  assert.equal(a.showRequestRoute, true);
  assert.deepEqual(a.steps, []);
  assert.equal(a.contact.note, undefined);
  assert.equal(showsGeneralLine(a.contact), true);
});

test("Hyde Park non-BST event: no guarantee, request route", () => {
  const ev = { categories: ["Concert"], name: "Some Other Gig" };
  assert.equal(bslProvidedFor(bst, ev), false);
  const a = eventAccess(bst, ev);
  assert.equal(a.showRequestRoute, true);
  assert.deepEqual(a.steps, []);
});

test("venue page keeps a scoped request route for other events", () => {
  assert.deepEqual(venueRequest(wembley), { show: true, label: "Need more than this? Ask for an interpreter", scoped: true });
  assert.equal(venueRequest(bst).show, true);
  assert.equal(venueRequest({ accessOrder: "provided_no_request" }).show, true);
  assert.equal(venueRequest({ accessOrder: "contact_first" }).label, "Request an interpreter");
  assert.match(scopedGuidance("football:arsenal").intro, /Home matches/);
});

const molineux = { accessOrder: "provided_no_request", bslScope: "football:wolves", bookingSteps: ["Ask a steward."] };

test("Molineux/Swansea: match and concert both keep the request route", () => {
  assert.equal(eventAccess(molineux, { categories: ["Sports"], name: "Wolves v Leeds" }).showRequestRoute, true);
  const concert = eventAccess(molineux, { categories: ["Concert"] });
  assert.equal(concert.showRequestRoute, true);
  assert.deepEqual(concert.steps, []);
});

test("Wembley concert hidden, Wembley football kept", () => {
  assert.equal(eventAccess(wembleyData, { categories: ["Concert"] }).showRequestRoute, false);
  assert.equal(eventAccess(wembleyData, { categories: ["Sports"] }).showRequestRoute, true);
});

test("football scope needs the club's own match, not any Sports event", () => {
  const home = eventAccess(emirates, { categories: ["Sports"], name: "Arsenal v Brentford" });
  assert.equal(home.steps.length, 2);
  const other = eventAccess(emirates, { categories: ["Sports"], name: "Boxing Night" });
  assert.deepEqual(other.steps, []);
  assert.equal(other.contact.accessOrder, undefined);
  const wrongClub = eventAccess(emirates, { categories: ["Sports"], name: "Chelsea v Spurs" });
  assert.deepEqual(wrongClub.steps, []);
});
