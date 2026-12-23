import Link from "next/link";
import AnimateIn from "./animate-in";
import Icon from "./icon";

// Claims mirror the Deafblind section of the Accessibility page
// (content/pages/accessibility.json, id "deafblind"): keep the two in step.
const APPROACHES = [
  "Hands-on signing",
  "Close-vision signing",
  "Sighted-guide support and pre-event briefings",
];

const COPY = {
  organiser: {
    heading: "Access for Deafblind attendees",
    body: "We work with Deafblind audiences and people with Usher syndrome. Each set-up is planned around the person, so tell us early and we will arrange it with you and your venue.",
  },
  community: {
    heading: "Deafblind or have Usher syndrome?",
    body: "We work with Deafblind audiences and people with Usher syndrome. Support is planned around you, so tell us what you need before the event and we will work it out with you and the venue.",
  },
} as const;

/** Deafblind access block for organiser-facing and community-facing pages. */
export default function DeafblindAccess({ audience }: { audience: keyof typeof COPY }) {
  const copy = COPY[audience];
  return (
    <section className="section-padding section-gap" aria-labelledby="deafblind-heading">
      <AnimateIn>
        <div className="grid items-center gap-8 rounded-2xl border border-pi-ink/10 bg-white p-8 md:grid-cols-[3fr_2fr] md:gap-12 md:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
              Deafblind access
            </p>
            <h2 id="deafblind-heading" className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
              {copy.heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">{copy.body}</p>
          </div>

          <div>
            <div className="space-y-3">
              {APPROACHES.map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {audience === "community" && (
                <Link
                  href="/events/request"
                  className="inline-flex items-center gap-2 rounded-full bg-pi-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pi-accent/25 transition-all duration-200 hover:brightness-110 hover:shadow-pi-accent/40"
                >
                  Tell us what you need
                  <Icon name="arrow-right" size={16} />
                </Link>
              )}
              <Link
                href="/accessibility#deafblind"
                className="inline-flex items-center gap-2 text-sm font-semibold text-pi-accent transition-colors hover:text-pi-ink"
              >
                Deafblind access in detail
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </AnimateIn>
    </section>
  );
}
