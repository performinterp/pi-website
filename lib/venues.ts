import data from "./venue-data.json";
import { scopedGuidance, showsGeneralLine, type AccessOrder } from "./venue-access";

export {
  bslClaim,
  bslProvidedFor,
  eventAccess,
  scopeToEvent,
  noRequestNeeded,
  showsGeneralLine,
  scopedGuidance,
  skipsRequest,
  venueRequest,
  stepText,
  stepsToShow,
  type AccessOrder,
} from "./venue-access";

export interface AccessFeatureDef {
  icon: string;
  label: string;
  desc: string;
}

export interface VenueDetails {
  address?: string;
  address2?: string;
  city?: string;
  postcode?: string;
  mapsUrl?: string;
}

export interface VenueContact {
  email?: string;
  vrs?: string;
  vrsLabel?: string;
  phone?: string;
  note?: string;
  bslGuaranteed?: boolean;
  url?: string;
  form?: string;
  // Ticket-first venues (The O2): "required" = the venue only actions BSL
  // requests from ticket holders. Mirrors the app's ticket_ref_policy.
  ticketRefPolicy?: string;
  ticketRefNote?: string;
  // How a fan gets BSL here. Unset = we have not confirmed it.
  accessOrder?: AccessOrder;
  // This venue's own steps, in order. Older entries (OVO Arena Wembley, Circus
  // Starr) use {step, text}; the venue page only shows steps once accessOrder is set.
  bookingSteps?: (string | { step: number; text: string })[];
  // e.g. "28 days"
  noticePeriod?: string;
  // Set when BSL is only promised for one kind of event (Wembley: "concerts").
  bslScope?: string;
}



const ACCESS_FEATURE_DEFS = data.ACCESS_FEATURE_DEFS as Record<string, AccessFeatureDef>;
const VENUE_ACCESS_FEATURES = data.VENUE_ACCESS_FEATURES as Record<string, string[]>;
const VENUE_DETAILS = data.VENUE_DETAILS as Record<string, VenueDetails>;
const VENUE_CONTACTS = data.VENUE_CONTACTS as Record<string, VenueContact>;

function norm(s: string): string {
  return s.toLowerCase().replace(/,/g, "").replace(/\s+/g, " ").trim();
}

function longestMatch<T>(map: Record<string, T>, query: string): T | undefined {
  const n = norm(query);
  if (map[n]) return map[n];
  let best: T | undefined;
  let bestLen = 0;
  for (const [key, value] of Object.entries(map)) {
    if (n.includes(key) || key.includes(n)) {
      if (key.length > bestLen) {
        bestLen = key.length;
        best = value;
      }
    }
  }
  return best;
}

export function getAccessFeatureDef(key: string): AccessFeatureDef | undefined {
  return ACCESS_FEATURE_DEFS[key];
}

export function listAllFeatureDefs(): Record<string, AccessFeatureDef> {
  return ACCESS_FEATURE_DEFS;
}

export function getVenueFeatures(venue: string, eventName?: string): string[] {
  if (eventName) {
    const fromEvent = longestMatch(VENUE_ACCESS_FEATURES, eventName);
    if (fromEvent) return fromEvent;
  }
  if (venue) {
    const fromVenue = longestMatch(VENUE_ACCESS_FEATURES, venue);
    if (fromVenue) return fromVenue;
  }
  if (venue) {
    const contact = longestMatch(VENUE_CONTACTS, venue);
    if (contact) {
      const altVenue = Object.entries(VENUE_CONTACTS).find(
        ([, v]) => v === contact
      )?.[0];
      if (altVenue) {
        const features = longestMatch(VENUE_ACCESS_FEATURES, altVenue);
        if (features) return features;
      }
    }
  }
  return [];
}

export function getVenueDetails(venue: string): VenueDetails | undefined {
  return longestMatch(VENUE_DETAILS, venue);
}

/**
 * Resolve the best maps URL for an event, in priority order:
 *  1. Event row's MAPS URL column (set by AutoPublish from VENUE_MAPS lookup,
 *     or manually overridden per-row in PUBLISHED).
 *  2. Hardcoded VENUE_DETAILS match — has full address bundle.
 *  3. Auto-built Google Maps search URL from venue + city — guarantees every
 *     event card gets a usable button even for unknown venues.
 *
 * Returns null only if event has neither a venue nor a row-level URL.
 */
export function resolveEventMapsUrl(
  event: { venue?: string | null; city?: string | null; mapsUrl?: string | null },
  venueDetails?: VenueDetails | undefined
): string | null {
  const rowUrl = (event.mapsUrl ?? "").trim();
  if (rowUrl) return rowUrl;
  if (venueDetails?.mapsUrl) return venueDetails.mapsUrl;

  const venue = (event.venue ?? "").trim();
  if (!venue) return null;
  const city = (event.city ?? "").trim();
  let query = venue;
  if (city && !venue.toLowerCase().includes(city.toLowerCase())) {
    query = `${venue}, ${city}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getVenueContact(venue: string): VenueContact | undefined {
  return longestMatch(VENUE_CONTACTS, venue);
}

// Ported from pi-events-standalone-app/public/app.js — findMatchingVenues (line 4834).
// Used by the request-an-interpreter form's debounced auto-lookup.
export interface VenueMatch extends VenueContact {
  venueName: string;
}

export function findMatchingVenues(query: string): VenueMatch[] {
  if (!query || query.trim() === "") return [];
  const queryLower = norm(query);

  if (VENUE_CONTACTS[queryLower]) {
    return [{ venueName: queryLower, ...VENUE_CONTACTS[queryLower] }];
  }

  const matches: VenueMatch[] = [];
  const seenEmails = new Set<string>();
  for (const [key, contact] of Object.entries(VENUE_CONTACTS)) {
    if (
      (queryLower.includes(key) || key.includes(queryLower)) &&
      !seenEmails.has(contact.email ?? "")
    ) {
      matches.push({ venueName: key, ...contact });
      seenEmails.add(contact.email ?? "");
    }
  }

  matches.sort((a, b) => a.venueName.length - b.venueName.length);
  return matches;
}

// Venue-page wording for each access order. Venues with no confirmed order
// get the general line.
export interface AccessCopy {
  heading: string;
  intro: string;
}

export function accessCopy(contact?: VenueContact): AccessCopy {
  switch (contact?.accessOrder) {
    case "contact_first":
      return {
        heading: "Ask the access team first",
        intro:
          "Ask this venue's access team before you buy tickets. Ask about BSL or ISL, and for seats with a clear view of the interpreter.",
      };
    case "ticket_first":
      return {
        heading: "Buy your ticket first",
        intro:
          "This venue needs your ticket first. Buy a ticket, then send your request with your booking reference.",
      };
    case "register_then_buy":
      return {
        heading: "Register first, then book",
        intro: "Follow these steps in this order.",
      };
    case "provided_no_request":
      if (contact.bslScope) return scopedGuidance(contact.bslScope);
      return {
        heading: "BSL is already provided",
        intro:
          "You do not need to ask for an interpreter. Follow the steps below.",
      };
    case "promoter_per_event":
      return {
        heading: "Check each event's own page",
        intro:
          "Each event's promoter sets how access works. Check your event's own page before you buy.",
      };
    default:
      if (contact?.bslScope && !showsGeneralLine(contact)) return scopedGuidance(contact.bslScope);
      if (!showsGeneralLine(contact)) {
        return { heading: "How to book here", intro: "" };
      }
      return {
        heading: "Check how this venue works",
        intro:
          "Check how this venue works before you buy. Most venues: ask the access team first. Some need your ticket first. Some already have BSL: buy in the BSL area.",
      };
  }
}


/** The contact for a venue named inside free text (a search box), or none. */
export function venueNamedIn(text: string): VenueContact | undefined {
  const n = norm(text);
  let best: VenueContact | undefined;
  let bestLen = 0;
  for (const [key, value] of Object.entries(VENUE_CONTACTS)) {
    if (key.length >= 4 && key.length > bestLen && n.includes(key.replace(/,/g, ""))) {
      best = value;
      bestLen = key.length;
    }
  }
  return best;
}
