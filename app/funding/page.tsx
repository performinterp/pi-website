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
  title: "BSL Interpreters: Funding Bids & Tenders - Performance Interpreting",
  description:
    "Name Performance Interpreting as the BSL or ISL provider in your funding bid or tender. Interpreters for live events across the UK and Ireland.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "BSL Interpreters for Funding Bids and Tenders - Performance Interpreting",
    description:
      "Name us as your BSL or ISL provider in your funding application or tender. We quote, provide the interpreters, and can be your exclusive access consultants.",
    url: PAGE_URL,
    siteName: "Performance Interpreting",
    locale: "en_GB",
    type: "website",
    images: [
      { url: "/images/interpreter-festival.jpg", width: 2400, height: 1600, alt: "BSL interpreter signing on site at a live event" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BSL Interpreters for Funding Bids and Tenders - Performance Interpreting",
    description:
      "Name us as your BSL or ISL provider in your funding application or tender. We quote, provide the interpreters, and can be your exclusive access consultants.",
    images: ["/images/interpreter-festival.jpg"],
  },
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

const FEATURES: Array<{ icon: string; title: string; text: string }> = [
  {
    icon: "award",
    title: "Named in your application",
    text: "Your bid names an established BSL and ISL provider, not a vague promise of access.",
  },
  {
    icon: "clipboard-check",
    title: "A written, itemised quote",
    text: "Interpreters, hours, preparation and travel, ready to attach to your budget.",
  },
  {
    icon: "hand-metal",
    title: "The interpreting, delivered",
    text: "When your project goes ahead, our NRCPD-registered interpreters deliver it, and we can report back to your funder afterwards.",
  },
  {
    icon: "users",
    title: "Your exclusive access consultants",
    text: "Appoint us as your project\u2019s exclusive Deaf access consultants. We plan and manage all the Deaf access, from the application to the day itself.",
  },
];

const FUNDING_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Can I include BSL interpreters in an Arts Council England application?",
    answer:
      "Yes. Arts Council England expects your application to include the extra access costs needed to deliver your project. Name Performance Interpreting as your BSL provider and include our written quote in your budget. Always check the current guidance for the fund you are applying to.",
  },
  {
    question: "Can we name you as our BSL provider in the application?",
    answer:
      "Yes. Name Performance Interpreting as your preferred supplier of BSL or ISL interpreters. We give you a written quote to include, then provide the interpreters when your project goes ahead.",
  },
  {
    question: "Can you be our exclusive access consultants?",
    answer:
      "Yes. We can act as your project's exclusive Deaf access consultants: planning the BSL and ISL access, providing the interpreter team and managing it on the day. Confirm this with us before you name us in your application.",
  },
  {
    question: "Will you quote before our funding is confirmed?",
    answer:
      "Yes. We give you an indicative quote for your application. Once your funding is confirmed, we book the interpreter team and deliver on the day.",
  },
  {
    question: "What kind of projects do you interpret?",
    answer:
      "Live events and performance: concerts, festivals, theatre, comedy, sport, film screenings, talks, conferences and awards, and arts and community projects across the UK and Ireland.",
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
      "Yes. Name Performance Interpreting as your BSL and ISL provider. We give agencies and producers pricing at tender stage, and deliver the interpreting if you win. If you are a public body buying interpreting through a tender, send it to us and we will respond.",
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
            name: "BSL and ISL interpreters for funded projects and tenders",
            alternateName: [
              "BSL interpreter provider for funded projects",
              "Preferred supplier of BSL interpreters",
              "Exclusive Deaf access consultants for funded projects",
              "BSL interpreter quote for funding application",
              "Access costs for BSL interpreters",
              "Arts Council access costs BSL",
              "BFI access support BSL interpreter",
              "Budget for a BSL interpreter",
              "BSL interpreting tender",
              "Sign language interpreting supplier for tenders",
              "ISL interpreter quote Ireland",
            ],
            serviceType: "Sign language interpreting for funded projects and tenders",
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
        title="BSL interpreters for funded projects and tenders"
        subtitle="Applying to Arts Council England, the BFI or another funder, or bidding for a contract? Name Performance Interpreting as your BSL or ISL provider. We don't just quote: we deliver the interpreting, and can be your exclusive access consultants."
        backgroundImage="/images/PI-interpreter-2.jpg"
      />

      <EasyReadSummary page={getEasyRead("/funding")} />

      {/* ─── Your BSL provider ──────────────────────────── */}
      <section className="section-padding section-gap">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Your BSL provider
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                Not just a quote: we provide the service
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Performance Interpreting is the UK and Ireland&rsquo;s largest, award-winning performance interpreting provider. We provide BSL and ISL interpreters for concerts, festivals, theatre, comedy, sport, film screenings and live events.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-pi-ink/80">
                Name us as your preferred supplier in your funding application or tender. We give you the written quote, provide the interpreters, and can act as your exclusive Deaf access consultants for the whole project.
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/pi-stand.jpg"
                alt="A Performance Interpreting team member at the British Sign Language interpreters stand at a festival"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </AnimateIn>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <AnimateIn key={f.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-pi-ink/10 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pi-gold/10">
                  <Icon name={f.icon} size={18} className="text-pi-gold" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-pi-ink">{f.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-pi-ink/70">{f.text}</p>
              </div>
            </AnimateIn>
          ))}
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
              Many funders let you include access costs in your budget. That is where our quote goes. Some examples below. Rules change, so always check your funder&rsquo;s current guidance.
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
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Tenders and procurement
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                BSL and ISL interpreting for tenders
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Bidding for an event contract? Name Performance Interpreting as your BSL and ISL provider. We give agencies and producers pricing at tender stage, and deliver the interpreting if you win. We can also act as your exclusive access consultants for the contract.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-pi-ink/80">
                Buying interpreting through a tender? Send it to us and we will respond. All our interpreters are on the NRCPD register. See how we work with{" "}
                <Link href="/organisers" className="font-semibold text-pi-accent underline decoration-2 underline-offset-2 hover:text-pi-ink">
                  event organisers
                </Link>
                .
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={150} className="md:order-first">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/interpreter-festival.jpg"
                alt="BSL interpreter signing on site at a live event"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* FAQs — visible accordion mirrored by FAQPage schema above */}
      <section className="section-padding section-gap bg-white">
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
          <h2 className="font-display text-2xl text-pi-ink md:text-3xl">Name us as your BSL provider</h2>
          <p className="mx-auto mt-4 max-w-md text-base text-pi-ink/70">
            Tell us about your project, your funder or tender, and your deadline.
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
