import Link from "next/link";
import AnimateIn from "./animate-in";
import Icon from "./icon";

const CHECKS = [
  "Arts Council England, the BFI and other funders",
  "Event contracts and public tenders",
  "A written, itemised quote for your budget",
];

/** Card that signposts /funding/ from organiser-facing pages. */
export default function FundingSignpost({
  heading = "Applying for funding or bidding for a contract?",
}: {
  heading?: string;
}) {
  return (
    <section className="section-padding section-gap" aria-labelledby="funding-heading">
      <AnimateIn>
        <div className="grid items-center gap-8 rounded-2xl border border-pi-ink/10 bg-white p-8 md:grid-cols-[3fr_2fr] md:gap-12 md:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
              Funding bids and tenders
            </p>
            <h2 id="funding-heading" className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
              {heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
              Name Performance Interpreting as your BSL or ISL provider. We give you a written quote for your application, provide the interpreters, and can be your exclusive access consultants for the whole project.
            </p>
          </div>

          <div>
            <div className="space-y-3">
              {CHECKS.map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">{text}</p>
                </div>
              ))}
            </div>
            <Link
              href="/funding"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-pi-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pi-accent/25 transition-all duration-200 hover:brightness-110 hover:shadow-pi-accent/40"
            >
              BSL for funding bids and tenders
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </AnimateIn>
    </section>
  );
}
