#!/usr/bin/env node
// ONE-OFF (17 Dec 2026): apply the approved venue changes from the booking-guide
// check (FINAL.json) to lib/venue-data.json and lib/venue-tree.json.
// Do NOT replace this with sync-venue-data.mjs: that re-imports dead emails.
//
// Usage: node scripts/apply-final-2026-12.mjs <FINAL.json> <venues-live.csv>
// Rules: skip verdict REJECT, skip rows with a "hold" key; everything else applies.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = resolve(PROJECT, "lib/venue-data.json");
const TREE = resolve(PROJECT, "lib/venue-tree.json");
const [finalPath, csvPath] = process.argv.slice(2);
if (!finalPath || !csvPath) throw new Error("usage: node apply-final-2026-12.mjs FINAL.json venues.csv");

const norm = (s) => s.toLowerCase().replace(/,/g, "").replace(/\s+/g, " ").trim();
// Wembley is the only guaranteed-BSL venue we can scope to concerts.
const CONCERT_SCOPE = new Set(["wembley"]);
const ORDERS = ["contact_first", "ticket_first", "register_then_buy", "provided_no_request", "promoter_per_event", "unknown"];

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return Object.fromEntries(body.map((r) => [r[0], Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""]))]));
}

const final = JSON.parse(readFileSync(finalPath, "utf8"));
const sheet = parseCsv(readFileSync(csvPath, "utf8"));
const data = JSON.parse(readFileSync(DATA, "utf8"));
const tree = JSON.parse(readFileSync(TREE, "utf8"));
const contacts = data.VENUE_CONTACTS;
const contactByNorm = new Map(Object.keys(contacts).map((k) => [norm(k), k]));

const claimed = new Map(); // contact key -> slug (detect two venues claiming one key)
const log = { applied: 0, skippedReject: 0, skippedHold: 0, noContactKeys: [], conflicts: [], mismatch: [], changes: {} };
const bump = (f) => (log.changes[f] = (log.changes[f] ?? 0) + 1);

for (const [slug, { rows }] of Object.entries(final)) {
  const s = sheet[slug];
  if (!s) throw new Error(`No sheet row for ${slug}`);
  const names = new Set([...s.aliases.split("|"), s.display].map(norm).filter(Boolean));
  const keys = [...names].map((n) => contactByNorm.get(n)).filter(Boolean);
  for (const k of keys) {
    if (claimed.has(k) && claimed.get(k) !== slug) log.conflicts.push(`${k}: ${claimed.get(k)} vs ${slug}`);
    else claimed.set(k, slug);
  }
  const treeLeaves = tree.flatMap((c) => c.cities.flatMap((ci) => ci.venues)).filter((v) => names.has(norm(v.key)) || names.has(norm(v.display)));

  for (const r of rows) {
    if (r.verdict === "REJECT") { log.skippedReject++; continue; }
    if ("hold" in r) { log.skippedHold++; continue; }
    const f = r.field.replace(/ \(.*\)$/, "");
    const value = r.final;
    if (f === "display") {
      for (const leaf of treeLeaves) {
        if (leaf.display === value) continue;
        // Keep the live URL: the slug was built from the old display name.
        const city = tree.flatMap((c) => c.cities).find((ci) => ci.venues.includes(leaf)).name;
        leaf.slug ??= `${leaf.display}-${city}`.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
        leaf.display = value;
        bump("display");
      }
      continue;
    }
    if (!keys.length) { log.noContactKeys.push(`${slug}:${f}`); continue; }
    for (const k of keys) {
      const c = contacts[k];
      if (f === "email_recommended") {
        if (c.email && c.email !== r.current) log.mismatch.push(`${k}: site email ${c.email} != sheet current ${r.current}`);
        c.email = value;
      } else if (f === "bsl_guaranteed") {
        if (value.toUpperCase() === "TRUE") c.bslGuaranteed = true; else delete c.bslGuaranteed;
      } else if (f === "note") c.note = value;
      else if (f === "notice_period") { if (value) c.noticePeriod = value; else delete c.noticePeriod; }
      else if (f === "access_order") {
        if (!ORDERS.includes(value)) throw new Error(`Bad order ${value} for ${slug}`);
        c.accessOrder = value;
      } else if (f === "booking_steps") c.bookingSteps = value.split(" | ").map((x) => x.trim()).filter(Boolean);
      else throw new Error(`Unhandled field ${r.field}`);
      bump(f);
    }
    log.applied++;
  }
  if (CONCERT_SCOPE.has(slug)) for (const k of keys) contacts[k].bslScope = "concerts";
}

// OVO Arena Wembley has no row in FINAL.json. Replace its dangling note ("see
// booking steps below") with the official wording.
// Football clubs (Chris confirmed 17 Dec): BSL at every home match, no request needed.
const LIVE = "BSL at every home match, before kick-off and at half-time. A live interpreter stands by the pitch and is also shown on the big screens. No need to ask.";
const SCREENS = "BSL on the big screens at every home match, before kick-off and at half-time. No need to ask.";
const CLUBS = [
  [/^(emirates stadium|emirates staduim|arsenal)( london)?$/, LIVE, "pitch", "arsenal"],
  [/^(stamford bridge|chelsea)( london)?$/, LIVE, "pitch", "chelsea"],
  [/^(london stadium|london staduim|west ham stadium)( london)?$/, SCREENS, "screens", "west-ham"],
  [/^(craven cottage|fulham fc)( london)?$/, SCREENS, "screens", "fulham"],
];
for (const [k, c] of Object.entries(contacts)) {
  for (const [re, note, kind, club] of CLUBS) {
    if (!re.test(norm(k))) continue;
    c.accessOrder = "provided_no_request";
    c.note = note;
    c.bookingSteps = ["Buy your ticket as normal.", kind === "pitch" ? "Before kick-off and at half-time, watch the interpreter by the pitch or on the big screens." : "Watch the big screens before kick-off and at half-time."];
    c.bslScope = `football:${club}`;
    delete c.bslGuaranteed;
  }
}

// Match-day-only football grounds: guidance is scoped to football (Sports) events.
for (const [k, c] of Object.entries(contacts)) {
  const club = /^(molineux|wolves)/.test(norm(k)) ? "wolves" : /^swansea/.test(norm(k)) ? "swansea" : /^(villa park|aston villa)/.test(norm(k)) ? "villa" : "";
  if (club) c.bslScope = `football:${club}`;
}

// BST Hyde Park: BSL covers the BST main stage only (events named BST). The sheet has no guarantee flag, so set the scope here.
for (const [k, c] of Object.entries(contacts)) {
  if (norm(k) === "hyde park" || norm(k) === "hyde park london") {
    c.bslGuaranteed = true;
    c.bslScope = "BST main stage";
  }
}
for (const [k, c] of Object.entries(contacts)) {
  if (!/ovo (wembley )?arena|ovo arena/.test(norm(k)) || !/wembley/.test(norm(k))) continue;
  c.note = "Email access@ovoarena.co.uk at least 28 days before the event. Subject to availability.";
  c.noticePeriod = "28 days";
  delete c.bookingSteps;
}

writeFileSync(DATA, JSON.stringify(data, null, 2) + "\n");
writeFileSync(TREE, JSON.stringify(tree, null, 2) + "\n");

console.log(`rows applied: ${log.applied}, skipped REJECT: ${log.skippedReject}, skipped hold: ${log.skippedHold}`);
console.log("field writes (per contact key):", log.changes);
if (log.noContactKeys.length) console.log("no site contact entry for:", log.noContactKeys.join(", "));
if (log.conflicts.length) console.log("key conflicts:", log.conflicts);
if (log.mismatch.length) console.log("email mismatches (overwritten):", log.mismatch);
