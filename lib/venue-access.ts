// Pure access-order rules shared by the venue page, event page and easy-read
// summaries. No data imports, so node --test can load it directly.

export type AccessOrder =
  | "contact_first"
  | "ticket_first"
  | "register_then_buy"
  | "provided_no_request"
  | "promoter_per_event"
  | "unknown";

export type VenueStep = string | { step: number; text: string };

export interface AccessFields {
  accessOrder?: AccessOrder;
  bookingSteps?: VenueStep[];
  bslGuaranteed?: boolean;
  bslScope?: string;
}

export function stepText(step: VenueStep): string {
  return typeof step === "string" ? step : step.text;
}

/** The venue's own steps, whenever it has them. */
export function stepsToShow(contact?: AccessFields): string[] {
  return (contact?.bookingSteps ?? []).map(stepText);
}

/** Venues where fans do not ask for an interpreter. */
export function noRequestNeeded(order?: AccessOrder): boolean {
  return order === "register_then_buy" || order === "provided_no_request";
}

type EventLike = { category?: string; categories?: string[]; name?: string };

const cats = (e: EventLike) => (e.categories?.length ? e.categories : [e.category ?? ""]);
const isConcert = (e: EventLike) => cats(e).some((c) => /concert/i.test(c));
// The feed files football under "Sports".
const isFootball = (e: EventLike) => cats(e).some((c) => /sport|football/i.test(c));
const isBst = (e: EventLike) => /\bBST\b|british summer time/i.test(e.name ?? "");

/** Does this event fall inside the venue's policy scope? Unscoped = always. */
function inScope(scope: string | undefined, e: EventLike): boolean {
  if (!scope) return true;
  if (scope === "concerts") return isConcert(e);
  if (scope === "football") return isFootball(e);
  if (scope === "BST main stage") return isBst(e);
  return false;
}

/** The only BSL claim a scoped venue may make. */
export function bslClaim(scope: string): string {
  if (scope === "concerts") return "BSL at every concert";
  if (scope === "BST main stage") return "BSL on the BST main stage";
  if (scope === "football") return "BSL at every home match";
  return `BSL: ${scope}`;
}

/** True when BSL is promised for this event, not just somewhere at the venue. */
export function bslProvidedFor(
  contact: AccessFields | undefined,
  event: EventLike
): boolean {
  if (!contact?.bslGuaranteed) return false;
  return inScope(contact.bslScope, event);
}

/**
 * Hide the "ask for an interpreter" route for one event, or (no event) for an
 * unscoped venue. A scoped policy (Wembley concerts, football, BST) never
 * applies without an event to check.
 */
export function skipsRequest(contact: AccessFields | undefined, event?: EventLike): boolean {
  if (!noRequestNeeded(contact?.accessOrder)) return false;
  if (!contact?.bslScope) return true;
  return !!event && inScope(contact.bslScope, event);
}

/** The general order line is only for venues with no order and no steps of their own. */
export function showsGeneralLine(contact?: AccessFields): boolean {
  const known = !!contact?.accessOrder && contact.accessOrder !== "unknown";
  return !known && stepsToShow(contact).length === 0;
}


/**
 * A venue's order, steps and note can be scoped (Wembley: concerts only). For an
 * event outside that scope, drop them so the page gives general guidance.
 */
export function scopeToEvent<T extends AccessFields & { note?: string }>(
  contact: T | undefined,
  event: EventLike
): T | undefined {
  if (!contact?.bslScope || inScope(contact.bslScope, event)) return contact;
  return {
    ...contact,
    accessOrder: undefined,
    bookingSteps: undefined,
    note: undefined,
    bslGuaranteed: false,
    bslScope: undefined,
  };
}

/** What an event page shows: the venue's steps always, the request route unless BSL is provided. */
export function eventAccess<T extends AccessFields & { note?: string }>(
  contact: T | undefined,
  event: EventLike
) {
  const scoped = scopeToEvent(contact, event);
  return {
    contact: scoped,
    steps: stepsToShow(scoped),
    showRequestRoute: !skipsRequest(scoped, event),
  };
}

/** Venue-page request route. Scoped venues keep it, for the events outside their scope. */
export function venueRequest(contact?: AccessFields): { show: boolean; label: string; scoped: boolean } {
  if (!noRequestNeeded(contact?.accessOrder)) return { show: true, label: "Request an interpreter", scoped: false };
  if (contact?.bslScope) return { show: true, label: "For other events here, ask for an interpreter", scoped: true };
  return { show: false, label: "", scoped: false };
}

/** Heading and lead-in for a venue whose no-ask policy covers only some events. */
export function scopedGuidance(scope: string): { heading: string; intro: string } {
  const what =
    scope === "concerts"
      ? "Concerts"
      : scope === "football"
        ? "Home matches"
        : scope === "BST main stage"
          ? "BST main stage"
          : "Some events";
  return {
    heading: `${what}: BSL is already provided`,
    intro: `${what}: you do not need to ask for an interpreter. Follow the steps below. For other events here, use the request button.`,
  };
}
