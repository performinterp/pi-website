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

/** True when BSL is promised for this event, not just somewhere at the venue. */
export function bslProvidedFor(
  contact: AccessFields | undefined,
  event: { category?: string; categories?: string[] }
): boolean {
  if (!contact?.bslGuaranteed) return false;
  if (!contact.bslScope) return true;
  return isConcert(event);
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
  return isConcert(event);
}

/** The general order line is only for venues with no order and no steps of their own. */
export function showsGeneralLine(contact?: AccessFields): boolean {
  const known = !!contact?.accessOrder && contact.accessOrder !== "unknown";
  return !known && stepsToShow(contact).length === 0;
}
