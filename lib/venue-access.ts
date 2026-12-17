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

const isConcert = (e: { category?: string; categories?: string[] }) =>
  (e.categories?.length ? e.categories : [e.category ?? ""]).some((c) => /concert/i.test(c));

// "concerts" (Wembley) is limited by event type; "main stage" (BST) covers the whole event.
const inScope = (scope: string | undefined, e: { category?: string; categories?: string[] }) =>
  scope === "concerts" ? isConcert(e) : true;

/** The only BSL claim a scoped venue may make. */
export function bslClaim(scope: string): string {
  if (scope === "concerts") return "BSL at every concert";
  if (scope === "main stage") return "BSL on the main stage";
  return `BSL: ${scope}`;
}

/** True when BSL is promised for this event, not just somewhere at the venue. */
export function bslProvidedFor(
  contact: AccessFields | undefined,
  event: { category?: string; categories?: string[] }
): boolean {
  if (!contact?.bslGuaranteed) return false;
  if (!contact.bslScope) return true;
  return inScope(contact.bslScope, event);
}

/**
 * Hide the "ask for an interpreter" route. With no event (venue page) this
 * follows the venue's order; for an event, a scoped venue (Wembley: concerts)
 * only hides it for events inside that scope.
 */
export function skipsRequest(
  contact: AccessFields | undefined,
  event?: { category?: string; categories?: string[] }
): boolean {
  if (!noRequestNeeded(contact?.accessOrder)) return false;
  if (!event || !contact?.bslScope) return true;
  return inScope(contact.bslScope, event);
}

/** The general order line is only for venues with no order and no steps of their own. */
export function showsGeneralLine(contact?: AccessFields): boolean {
  const known = !!contact?.accessOrder && contact.accessOrder !== "unknown";
  return !known && stepsToShow(contact).length === 0;
}

type EventLike = { category?: string; categories?: string[] };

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
    showRequestRoute: !skipsRequest(scoped),
  };
}
