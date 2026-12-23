export interface HeroContent {
  tagline: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  posterImage: string;
  videoSrc?: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Milestone {
  icon: string;
  title: string;
  /** Year or era label, e.g. "2019", "Since 2021", "2023+". Optional. */
  year?: string;
  description: string;
  accentColor: "gold" | "accent";
}

export interface Client {
  name: string;
  logo: string;
  url?: string;
}

export interface Sector {
  name: string;
  photo: string;
  clients: string[];
  description: string;
  size: "large" | "small";
}

export interface AudienceCard {
  icon: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
}

export interface AboutTeaser {
  label: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  photo: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  /** Optional submenu items. When present, the parent link's `href` is
   *  used as the group's landing destination (clicking the label still
   *  navigates), and the children render as a dropdown on desktop /
   *  expandable group on mobile. */
  children?: NavItem[];
}

export interface NavigationContent {
  mainNav: NavItem[];
  ctaButton: { label: string; href: string };
  footerNav: NavItem[];
  networkLinks: NavItem[];
  socialLinks: { platform: string; url: string; label: string }[];
}

export interface ConsultancyContent {
  label: string;
  heading: string;
  body: string;
  services: { icon: string; title: string; description: string }[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ContactCta {
  heading: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export type InterpreterStatus = "booked" | "on-request";

export interface Event {
  name: string;
  rawDate: string;
  isoDate: string;
  venue: string;
  city: string;
  time: string;
  interpreters: string;
  interpretation: string;
  language: "BSL" | "ISL" | "BSL_AND_ISL" | "OTHER";
  // Primary category — first value when CATEGORY is comma-separated.
  // Kept as a single string for backwards compatibility with card placeholders,
  // event detail pages, and city pages that just want one label to display.
  category: string;
  // Full set of categories from the sheet (single-value CATEGORY parses to a
  // one-element array; "Concert,Festival" parses to ["Concert", "Festival"]).
  // Filters and counts read this. An event with multiple categories
  // contributes to each category's count.
  categories: string[];
  imageUrl: string;
  // Shown if imageUrl fails to load ("" = the plain category card).
  imageFallback: string;
  eventUrl: string;
  mapsUrl: string;
  status: string;
  source: string;
  description: string;
  format: string;
  soldOut: boolean;
  addedDate: string | null;
  interpreterStatus: InterpreterStatus;
  interpreterStatusLabel: string;
  // set on /events for Sports home matches; see lib/clubs.ts
  clubKey?: string;
}

export interface PageContent {
  title: string;
  subtitle: string;
  heroImage: string;
  metaDescription: string;
  sections: {
    id?: string;
    heading?: string;
    label?: string;
    body: string[];
    items?: { title: string; description: string; url?: string }[];
    stats?: { number: string; label: string }[];
    image?: string;
    imageAlt?: string;
    variant?: "achievements" | "press" | "stats";
    ctaLabel?: string;
    ctaHref?: string;
    ctaExternal?: boolean;
  }[];
}

// ─── Easy Read summaries (content/easy-read.json + lib/easy-read-auto.ts)
export interface EasyReadPoint {
  /** An emoji, or a path under /public (e.g. /icons/easy-read/bsl-interpreter.png).
   *  Image paths containing "-white" are drawn on a dark circle. */
  icon: string;
  text: string;
}
export interface EasyReadAction {
  label: string;
  href: string;
  style?: "primary" | "secondary";
}
export interface EasyReadSigned {
  label: string;
  /** A clip from the existing catalogue in lib/sign-videos.ts. */
  videoKey?: import("./sign-videos").VideoKey;
  /** Or our own signed intro for this page, once it's filmed. */
  bslUrl?: string;
  islUrl?: string;
}
export interface EasyReadPage {
  title: string;
  points: EasyReadPoint[];
  actions?: EasyReadAction[];
  signed?: EasyReadSigned;
}
