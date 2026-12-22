import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import EasyReadSummary from "@/components/easy-read-summary";
import { getEasyRead } from "@/lib/content";
import AnimateIn from "@/components/animate-in";
import Icon from "@/components/icon";
import { jsonLd } from "@/lib/json-ld";

const PAGE_URL = "https://performanceinterpreting.co.uk/funding/";
const QUOTE_HREF = "/contact/?enquiry_type=organiser";

export const metadata: Metadata = {
  title: "BSL Interpreter Quotes for Funding Bids and Tenders - Performance Interpreting",
  description:
    "Get a written BSL or ISL interpreter quote for your Arts Council, BFI or other funding application, or tender-stage pricing for your bid. UK and Ireland.",
  alternates: { canonical: PAGE_URL },
};

const FUNDERS: Array<{ name: string; text: string }> = [
  {
    name: "Arts Council England",
    text: "National Lottery Project Grants applications must include the extra access costs needed to deliver your project. Its Access Support can also pay for a BSL interpreter for Deaf people directly involved in delivering the project.",
  },
  {
    name: "BFI Doc Society funds",
    text: "Production budgets can include an Access support line, backed by supplier quotes - for example a BSL interpreter working with Deaf cast or crew. Access costs can go on top of the maximum award, but not for anything Access to Work already pays for.",
  },
  {
    name: "Creative Scotland",
    text: "Publishes guidance on including access costs in your funding application.",
  },
  {
    name: "Arts Council of Wales",
    text: "Its Access Support can cover a BSL interpreter.",
  },
];

const FUNDING_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Can I include BSL interpreters in an Arts Council England application?",
    answer:
      "Yes. Arts Council England expects your application to include the extra access costs needed to deliver your project. A written quote from us shows the figure in your budget is real. Always check the current guidance for the fund you are applying to.",
  },
  {
    question: "Will you quote before our funding is confirmed?",
    answer:
      "Yes. We give you an indicative quote for your application. Once your funding is confirmed, we confirm the dates and the interpreter team.",
  },
  {
    question: "What do you need from us for a quote?",
    answer:
      "Your dates, the venue or area, how long each session runs, and who the access is for. If it is for a funding bid, tell us the funder and your deadline.",
  },
  {
    question: "How many interpreters should we budget for?",
    answer:
      "It depends on how long each session runs and how complex the content is. Longer sessions need interpreters working as a team so they can swap. We set out the right number in your quote.",
  },
  {
    question: "Does Access to Work pay for this instead?",
    answer:
      "Access to Work supports Deaf people in their own jobs. It does not pay for audience access at your event. Some funders will not pay for anything Access to Work already covers, so tell us if it applies to anyone on your team.",
  },
  {
    question: "Can you be named as the BSL provider in our tender?",
    answer:
      "Yes. We give agencies and producers indicative pricing at tender stage and can be named as your BSL or ISL access partner. If you are a public body buying interpreting through a tender, send it to us and we will respond.",
  },
  {
    question: "Do you cover Ireland and Northern Ireland?",
    answer:
      "Yes. We provide BSL across the UK and Irish Sign Language (ISL) across Ireland and Northern Ireland.",
  },
];

export default function FundingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${PAGE_URL}#funding-service`,
            name: "BSL and ISL interpreter quotes for funding applications and tenders",
            alternateName: [
              "BSL interpreter quote for funding application",
              "Access costs for BSL interpreters",
              "Arts Council access costs BSL",
              "BFI access support BSL interpreter",
              "Budget for a BSL interpreter",
              "BSL interpreting tender",
              "Sign language interpreting supplier for tenders",
              "ISL interpreter quote Ireland",
            ],
            serviceType: "Sign language interpreting quotes for access budgets and tenders",
            provider: { "@id": "https://performanceinterpreting.co.uk/#organization" },
            areaServed: [
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "Country", name: "Ireland" },
            ],
            audience: {
              "@type": "Audience",
              audienceType:
                "Arts organisations, festivals, film productions and community projects applying for funding; agencies and producers bidding for contracts; public bodies buying interpreting",
            },
            availableLanguage: [
              { "@type": "Language", name: "British Sign Language", alternateName: "BSL" },
              { "@type": "Language", name: "Irish Sign Language", alternateName: "ISL" },
            ],
            url: PAGE_URL,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FUNDING_FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://performanceinterpreting.co.uk/" },
              { "@type": "ListItem", position: 2, name: "Organisers", item: "https://performanceinterpreting.co.uk/organisers/" },
              { "@type": "ListItem", position: 3, name: "Funding bids and tenders", item: PAGE_URL },
            ],
          }),
        }}
      />

      <PageHero
        title="BSL quotes for funding bids and tenders"
        subtitle="Applying to Arts Council England, the BFI or another funder, or bidding for a contract? We'll give you a written BSL or ISL quote for your access budget."
        backgroundImage="/images/theatre-interpreting.jpg"
      />

      <EasyReadSummary page={getEasyRead("/funding")} />

      {/* ─── What you get ─────────────────────────────────── */}
      <section className="section-padding section-gap">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/interpreter-closeup.jpg"
                alt="BSL interpreter signing during a performance"
                fill
                className="object-cover"
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Access in your budget
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                Put BSL interpreters in your funding application
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Funders ask how your project will be accessible, and many let you include the cost. A written quote turns &ldquo;we will provide BSL&rdquo; into a real line in your budget.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="clipboard-check" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">A written, itemised quote</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">Interpreters, hours, preparation and travel, ready to attach to your application.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="users" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">The right team for the activity</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">An honest steer on how many interpreters you need, so you don&rsquo;t under-budget.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="book-open" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">Reporting for your funder</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">After the event we can report on the access delivered, for your funder or stakeholders.</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ─── Funders ──────────────────────────────────────── */}
      <section className="section-padding section-gap bg-pi-canvas-soft">
        <AnimateIn>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
              Funders and access costs
            </p>
            <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
              Access costs in funding applications
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
              Some examples. Rules change, so always check your funder&rsquo;s current guidance.
            </p>
          </div>
        </AnimateIn>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FUNDERS.map((f, i) => (
            <AnimateIn key={f.name} delay={i * 80}>
              <div className="h-full rounded-2xl border border-pi-ink/10 bg-white p-6">
                <h3 className="text-base font-semibold text-pi-ink">{f.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-pi-ink/70">{f.text}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ─── Tenders ──────────────────────────────────────── */}
      <section className="section-padding section-gap">
        <AnimateIn>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
              Tenders and procurement
            </p>
            <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
              BSL and ISL interpreting for tenders
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
              Bidding for an event contract? We give agencies and producers indicative BSL and ISL pricing at tender stage, and can be named as your access partner. Buying interpreting through a tender? Send it to us and we will respond.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-pi-ink/80">
              All our interpreters are on the NRCPD register. See how we work with{" "}
              <Link href="/organisers" className="font-semibold text-pi-accent underline decoration-2 underline-offset-2 hover:text-pi-ink">
                event organisers
              </Link>
              .
            </p>
          </div>
        </AnimateIn>
      </section>

      {/* FAQs — visible accordion mirrored by FAQPage schema above */}
      <section className="section-padding pb-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <h2 className="font-display text-2xl font-bold text-center mb-8 text-pi-ink md:text-3xl">
              Funding and tender FAQs
            </h2>
          </AnimateIn>
          <div className="space-y-3">
            {FUNDING_FAQS.map((faq, i) => (
              <AnimateIn key={i}>
                <details className="group rounded-2xl border border-pi-ink/15 bg-white overflow-hidden">
                  <summary className="px-6 py-5 cursor-pointer font-medium text-pi-ink/80 hover:text-pi-ink flex items-center justify-between transition-colors">
                    {faq.question}
                    <svg className="w-5 h-5 text-pi-ink/40 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-5 text-sm text-pi-ink/65 leading-relaxed">{faq.answer}</div>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-gap">
        <div className="rounded-2xl border border-pi-accent/25 bg-gradient-to-br from-pi-accent/12 to-pi-accent/5 p-10 text-center md:p-16">
          <h2 className="font-display text-2xl text-pi-ink md:text-3xl">Need a quote for your bid?</h2>
          <p className="mx-auto mt-4 max-w-md text-base text-pi-ink/70">
            Tell us your dates, the activity and your funder or tender deadline.
          </p>
          <div className="mt-8">
            <Link
              href={QUOTE_HREF}
              className="inline-flex items-center gap-2 rounded-full bg-pi-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pi-accent/25 transition-all duration-200 hover:brightness-110 hover:shadow-pi-accent/40"
            >
              Ask for a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
