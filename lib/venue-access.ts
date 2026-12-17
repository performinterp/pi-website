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
const isSport = (e: EventLike) => cats(e).some((c) => /sport|football/i.test(c));
// A club's own home match: a Sports event whose name includes the club.
const CLUBS: Record<string, RegExp> = {
  arsenal: /arsenal/i,
  chelsea: /chelsea/i,
  "west-ham": /west ham/i,
  fulham: /fulham/i,
  wolves: /wolves|wolverhampton/i,
  swansea: /swansea/i,
  villa: /aston villa|\bvilla\b/i,
};
const isHomeMatch = (club: string, e: EventLike) =>
  isSport(e) && (CLUBS[club]?.test(e.name ?? "") ?? false);
const isBst = (e: EventLike) => /\bBST\b|british summer time/i.test(e.name ?? "");

/** Does this event fall inside the venue's policy scope? Unscoped = always. */
function inScope(scope: string | undefined, e: EventLike): boolean {
  if (!scope) return true;
  if (scope === "concerts") return isConcert(e);
  if (scope.startsWith("football:")) return isHomeMatch(scope.slice(9), e);
  if (scope === "BST main stage") return isBst(e);
  return false;
}

/** The only BSL claim a scoped venue may make. */
export function bslClaim(scope: string): string {
  if (scope === "concerts") return "BSL at every concert";
  if (scope === "BST main stage") return "BSL on the BST main stage";
  if (scope.startsWith("football:")) return "BSL at home matches";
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
 * ONE rule: the request route is hidden only where BSL covers the whole event,
 * which today is Wembley Stadium concerts. Everywhere else it stays, even where
 * the venue provides some BSL.
 */
export function skipsRequest(contact: AccessFields | undefined, event?: EventLike): boolean {
  return (
    noRequestNeeded(contact?.accessOrder) &&
    contact?.bslScope === "concerts" &&
    !!event &&
    isConcert(event)
  );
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

/** Venue-page request route: always shown. Labelled "more" where some BSL is already provided. */
export function venueRequest(contact?: AccessFields): { show: true; label: string; scoped: boolean } {
  const some = noRequestNeeded(contact?.accessOrder) || !!contact?.bslScope;
  return {
    show: true,
    label: some ? "Need more than this? Ask for an interpreter" : "Request an interpreter",
    scoped: some,
  };
}

/** Heading and lead-in for a venue whose no-ask policy covers only some events. */
export function scopedGuidance(scope: string): { heading: string; intro: string } {
  const what =
    scope === "concerts"
      ? "Concerts"
      : scope.startsWith("football:")
        ? "Home matches"
        : scope === "BST main stage"
          ? "BST main stage"
          : "Some events";
  return {
    heading: scope === "concerts" ? `${what}: BSL is already provided` : `${what}: how BSL works`,
    intro:
      scope === "concerts"
        ? `${what}: you do not need to ask for an interpreter. Follow the steps below. For other events here, use the request button.`
        : `${what}: follow the steps below. For other events here, or if you need more, use the request button.`,
  };
}
