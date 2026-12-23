import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import EasyReadSummary from "@/components/easy-read-summary";
import { getEasyRead } from "@/lib/content";
import ContactCta from "@/components/contact-cta";
import TestimonialQuote from "@/components/testimonial-quote";
import AnimateIn from "@/components/animate-in";
import AppScreenshotCarousel from "@/components/app-screenshot-carousel";
import MobileTestimonialsCarousel from "@/components/mobile-testimonials-carousel";
import Icon from "@/components/icon";
import { jsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "For Event Organisers - Performance Interpreting",
  description:
    "Performance Interpreting provides BSL and ISL interpreting for festivals, sport, arenas and live entertainment across the UK and Ireland. Expert logistics, NRCPD-registered interpreters, end-to-end coordination.",
};

const ORGANISER_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Do we legally need BSL access at our event?",
    answer:
      "In most cases, yes. Under the Equality Act 2010 (England, Scotland and Wales), service providers must make reasonable adjustments for Deaf customers — and BSL interpreting at live events is now an established reasonable adjustment, in part because of the landmark Little Mix case PI testified in. In Northern Ireland the equivalent is the Disability Discrimination Act 1995; in Ireland, the Irish Sign Language Act 2017 applies. We can advise on your specific obligations.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "As soon as you know your event dates. For major festivals and tours, four to eight weeks ahead is typical; for one-off shows, two to four weeks is workable. We'll always tell you honestly if a request is too tight, and we'll often find a way to make it work.",
  },
  {
    question: "How many interpreters does our event need?",
    answer:
      "It depends on event duration, content complexity, audience size and the kind of access experience you want to deliver. A single show might need two interpreters rotating; a multi-day festival needs a designed team. As part of our consultancy we'll spec the right team for your event — not the other way around.",
  },
  {
    question: "What's the difference between BSL and ISL?",
    answer:
      "British Sign Language (BSL) is the language of the UK Deaf community. Irish Sign Language (ISL) is a distinct language used by the Deaf community in Ireland. They are not mutually intelligible. For events in Ireland or Northern Ireland we can advise on the appropriate language provision.",
  },
  {
    question: "What's included in a Full Access Package?",
    answer:
      "Beyond BSL or ISL interpreting, a Full Access Package can include live captions, induction loop systems, sight-line and lighting design for interpreter placement, on-site coordination on the day, and post-event reporting. Everything is tailored to your venue, audience and event type.",
  },
  {
    question: "Do you handle events outside the UK and Ireland?",
    answer:
      "Our core coverage is the UK and Ireland. We will consider international events on a case-by-case basis where it makes sense — get in touch with your specific requirements.",
  },
  {
    question: "How much does interpreter access cost?",
    answer:
      "Pricing depends on event scale, duration, the number of interpreters needed, and whether you need a full access package or just interpreting. We'll provide a tailored quote — contact us with your event details and we'll come back with specifics.",
  },
];

export default function OrganisersPage() {
  return (
    <>
      {/* ─── Service schema - Deaf Access Consultancy for organisers ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://performanceinterpreting.co.uk/organisers/#organisers-service",
            name: "Deaf Access Consultancy and BSL/ISL Interpretation for Event Organisers",
            alternateName: [
              "Event Access Consultancy",
              "BSL for Event Organisers",
              "Hire BSL Interpreters UK",
              "Hire ISL Interpreters Ireland",
              "Deaf Access Consultancy UK",
              "Sign Language Interpreter Hire for Events",
              "Event Accessibility Consultancy",
            ],
            serviceType: "Deaf Access Consultancy and Sign Language Interpretation",
            category: "Accessibility consultancy for event organisers, venues, festivals and broadcasters",
            provider: { "@id": "https://performanceinterpreting.co.uk/#organization" },
            areaServed: [
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "Country", name: "Ireland" },
              { "@type": "AdministrativeArea", name: "England" },
              { "@type": "AdministrativeArea", name: "Scotland" },
              { "@type": "AdministrativeArea", name: "Wales" },
              { "@type": "AdministrativeArea", name: "Northern Ireland" },
            ],
            audience: {
              "@type": "Audience",
              audienceType:
                "Event organisers, festival production teams, venue operators, arena and stadium operators, broadcasters, theatres, tour promoters",
            },
            availableLanguage: [
              { "@type": "Language", name: "British Sign Language", alternateName: "BSL" },
              { "@type": "Language", name: "Irish Sign Language", alternateName: "ISL" },
              { "@type": "Language", name: "English" },
            ],
            description:
              "End-to-end Deaf access consultancy for event organisers: BSL and ISL interpretation, access plans grounded in the Equality Act 2010, NRCPD-registered interpreter teams, on-site coordination and post-event reporting. Trusted by Wembley, The O2, Live Nation and the Premier League.",
            url: "https://performanceinterpreting.co.uk/organisers/",
            image: "https://performanceinterpreting.co.uk/images/organisers-silverstone.jpg",
            award: [
              "Established the UK legal precedent for BSL access at live music events (Little Mix case)",
              "Signature Hall of Fame inductee (2022)",
              "Appointed Deaf Access provider for the 2023 King's Coronation",
            ],
            offers: {
              "@type": "Offer",
              url: "https://performanceinterpreting.co.uk/contact/",
              availability: "https://schema.org/InStock",
              priceCurrency: "GBP",
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "GBP",
                description: "Designed access pricing - tailored per event.",
              },
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Deaf access consultancy offerings",
              itemListElement: [
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Equality Act 2010 access advisory for event organisers" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "BSL and ISL interpretation team for live events" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full Access Package (BSL/ISL + captions + induction loops)" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sight-line and lighting design for interpreter placement" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "On-site coordination by a PI access lead" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Post-event reporting for funders and stakeholders" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "PI Events App integration for Deaf audiences" } },
              ],
            },
            mentions: [
              { "@type": "Legislation", name: "Equality Act 2010", sameAs: "https://www.legislation.gov.uk/ukpga/2010/15" },
              { "@type": "Legislation", name: "Disability Discrimination Act 1995", sameAs: "https://www.legislation.gov.uk/ukpga/1995/50" },
              { "@type": "Legislation", name: "Irish Sign Language Act 2017", sameAs: "https://www.irishstatutebook.ie/eli/2017/act/40/enacted/en/html" },
              { "@type": "Language", name: "British Sign Language", sameAs: "https://en.wikipedia.org/wiki/British_Sign_Language" },
              { "@type": "Language", name: "Irish Sign Language", sameAs: "https://en.wikipedia.org/wiki/Irish_Sign_Language" },
              { "@type": "Organization", name: "NRCPD", url: "https://www.nrcpd.org.uk/" },
              { "@type": "Place", name: "Wembley Stadium", sameAs: "https://en.wikipedia.org/wiki/Wembley_Stadium" },
              { "@type": "Place", name: "The O2 Arena", sameAs: "https://en.wikipedia.org/wiki/The_O2_Arena" },
              { "@type": "Organization", name: "Live Nation", sameAs: "https://en.wikipedia.org/wiki/Live_Nation_Entertainment" },
              { "@type": "SportsOrganization", name: "Premier League", sameAs: "https://en.wikipedia.org/wiki/Premier_League" },
            ],
            mainEntityOfPage: { "@id": "https://performanceinterpreting.co.uk/organisers/#webpage" },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "33",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />

      {/* ─── FAQPage schema ─────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: ORGANISER_FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      {/* ─── BreadcrumbList ─────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://performanceinterpreting.co.uk/" },
              { "@type": "ListItem", position: 2, name: "Organisers", item: "https://performanceinterpreting.co.uk/organisers/" },
            ],
          }),
        }}
      />

      {/* ─── WebPage + Speakable ────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://performanceinterpreting.co.uk/organisers/#webpage",
            url: "https://performanceinterpreting.co.uk/organisers/",
            name: "For Event Organisers - Performance Interpreting",
            description:
              "Deaf access consultancy and BSL/ISL interpretation for event organisers, festivals, sport, arenas and broadcasters across the UK and Ireland.",
            inLanguage: "en-GB",
            datePublished: "2026-06-02",
            dateModified: "2026-06-02",
            isPartOf: { "@id": "https://performanceinterpreting.co.uk/#website" },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://performanceinterpreting.co.uk/images/organisers-silverstone.jpg",
            },
            about: { "@id": "https://performanceinterpreting.co.uk/organisers/#organisers-service" },
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["#service-intro", "#faq-heading"],
            },
          }),
        }}
      />

      <PageHero
        title="For Event Organisers"
        subtitle="Deaf access consultancy and sign language interpreting that fits your event - not the other way around."
        backgroundImage="/images/organisers-silverstone.jpg"
      />

      <EasyReadSummary page={getEasyRead("/organisers")} />

      {/* ─── What We Offer - image + text ────────────────── */}
      <section className="section-padding section-gap">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/festival-signing.jpg"
                alt="BSL interpreter signing at a festival with stage behind"
                fill
                className="object-cover"
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                What we offer
              </p>
              <h2 id="service-intro" className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                Deaf access consultancy and full-service interpreting
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                We don&rsquo;t just supply interpreters - we consult, plan and deliver. From advising on your legal obligations under the Equality Act 2010, through to designing your access plan and managing the interpreter team on the day. Running a festival? Our dedicated <Link href="/festivals" className="font-semibold text-pi-accent underline decoration-2 underline-offset-2 hover:text-pi-ink">festival sign language access</Link> page covers the multi-stage playbook in detail. Applying for funding or bidding for a contract? <Link href="/funding" className="font-semibold text-pi-accent underline decoration-2 underline-offset-2 hover:text-pi-ink">Name us as your BSL provider</Link> in your bid.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="hand-metal" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">BSL &amp; ISL Interpreting</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">British and Irish Sign Language for concerts, festivals, sport, theatre, comedy and more.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="settings" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">Full access packages</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">BSL, ISL, live captions, induction loops - tailored to your venue and audience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pi-gold/10">
                    <Icon name="users" size={18} className="text-pi-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-pi-ink">On-site coordination</h3>
                    <p className="mt-0.5 text-base text-pi-ink/65">A PI coordinator manages the interpreter team, liaises with production and adapts in real time.</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ─── Organiser quote — desktop only; mobile gets it via the
            testimonials carousel below ─────────────────── */}
      <section className="section-padding py-12 md:py-16 hidden md:block">
        <TestimonialQuote
          wide
          quote="We couldn't be more grateful to Performance Interpreting for their incredible work. Their amazing team of BSL interpreters brought energy, passion, and accessibility to every performance."
          name="Adam"
          context="Event Organiser, Croydon PrideFest"
        />
      </section>

      {/* ─── How It Works - text + image with steps ──────── */}
      <section className="section-padding section-gap bg-pi-canvas-soft">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                How it works
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                From enquiry to curtain up
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                We&rsquo;ve refined the process over hundreds of events. We remove the barriers for your team, nothing missed on the day.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  { step: "1", title: "Tell us about your event", desc: "Share the basics - event type, venue, date, expected audience size. We'll come back with questions and a plan." },
                  { step: "2", title: "We build your access plan", desc: "Interpreter numbers, team composition, rotation schedules and venue logistics - all confirmed." },
                  { step: "3", title: "Pre-event briefing", desc: "Interpreters are briefed on your programme - setlist, speakers, running order, specialist vocabulary." },
                  { step: "4", title: "On-the-day delivery", desc: "Our team arrives early, coordinates with your crew and manages everything throughout." },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pi-accent text-base font-bold text-white shadow-md shadow-pi-accent/25">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-pi-ink">{item.title}</h3>
                      <p className="mt-1 text-base text-pi-ink/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={150} className="order-first md:order-none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/festival-energy.jpg"
                alt="PI interpreter celebrating at a festival"
                fill
                className="object-cover"
              />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ─── The App - unique selling point ──────────────── */}
      <section className="section-padding section-gap">
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <AnimateIn>
            <AppScreenshotCarousel compact />
          </AnimateIn>

          <AnimateIn delay={150}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Only with PI
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                Your BSL &amp; ISL audiences now have their own dedicated app
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Your Deaf audiences want to attend. This app helps them discover what&rsquo;s on and accessible, demonstrates how to ask for access, and gives them confidence and know-how. The PI Events App removes the barriers for the customers. Free to download, no sign-up required, nothing for your team to manage.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-pi-ink/80">
                For organisers, it means better engagement, measurable access impact and evidence you can use in your reporting. Your event appears in the app automatically when you book with PI.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">Your event listed with interpreting status and interpreter names</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">On-site tools your Deaf audience can use on the day</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">Post-event feedback direct from attendees</p>
                </div>
              </div>

              <Link
                href="/app-guide"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-pi-accent transition-colors hover:text-pi-ink"
              >
                Watch the full app tour
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>


{/* ─── Why PI - image + text ───────────────────────── */}
      <section className="section-padding section-gap bg-pi-canvas-soft">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <AnimateIn>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Why PI
              </p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                The difference between a supplier and a consultancy
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Most agencies provide a name and a DBS check. They let you figure out positioning, lighting, rotation schedules and legal compliance on your own. We&rsquo;ve seen the results - interpreters placed where nobody can see them, no rotation plan for a twelve-hour festival and organisers exposed to legal risk they didn&rsquo;t know existed.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-pi-ink/80">
                Performance Interpreting operates as a consultancy. That&rsquo;s why Wembley, The O2, Live Nation and the Premier League choose PI &mdash; a service that integrates seamlessly with theirs.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Icon name="star" size={16} className="mt-0.5 shrink-0 text-pi-gold" />
                  <p className="text-base text-pi-ink/75">Event-specialist interpreters - not generalists</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-pi-gold" />
                  <p className="text-base text-pi-ink/75">NRCPD-registered, every time - no exceptions</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="zap" size={16} className="mt-0.5 shrink-0 text-pi-gold" />
                  <p className="text-base text-pi-ink/75">600+ events including six Premier League clubs and national arenas</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-pi-gold" />
                  <p className="text-base text-pi-ink/75">Legal compliance confidence - our testimony set the precedent</p>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={150} className="order-first md:order-none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/arsenal-pitchside.jpg"
                alt="PI team pitchside at Arsenal's Emirates Stadium"
                fill
                className="object-cover"
              />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ─── Funding bids and tenders - signpost to /funding ── */}
      <section className="section-padding section-gap" aria-labelledby="funding-heading">
        <AnimateIn>
          <div className="grid items-center gap-8 rounded-2xl border border-pi-ink/10 bg-white p-8 md:grid-cols-[3fr_2fr] md:gap-12 md:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
                Funding bids and tenders
              </p>
              <h2 id="funding-heading" className="mt-3 font-display text-2xl leading-snug text-pi-ink md:text-3xl">
                Applying for funding or bidding for a contract?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pi-ink/80">
                Name Performance Interpreting as your BSL or ISL provider. We give you a written quote for your application, provide the interpreters, and can be your exclusive access consultants for the whole project.
              </p>
            </div>

            <div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">Arts Council England, the BFI and other funders</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">Event contracts and public tenders</p>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-pi-accent" />
                  <p className="text-base text-pi-ink/75">A written, itemised quote for your budget</p>
                </div>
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

      {/* ─── Voices — mix of organiser + attendee feedback ── */}
      <section className="section-padding section-gap bg-pi-canvas-soft">
        <AnimateIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-pi-gold-dark">
              What people say
            </p>
            <h2 className="mt-3 font-display text-2xl text-pi-ink md:text-3xl">
              Trusted by organisers and audiences alike
            </h2>
          </div>
        </AnimateIn>

        {(() => {
          const reviews = [
            {
              quote: "We couldn't be more grateful to Performance Interpreting for their incredible work. Their amazing team of BSL interpreters brought energy, passion, and accessibility to every performance.",
              name: "Adam",
              context: "Event Organiser, Croydon PrideFest",
              rating: 5,
            },
            {
              quote: "Great communication, great help, great organisation. Booked again for Coldplay at Wembley. More people using this service more awareness this will be!",
              name: "Karen Rutter",
              context: "Concert attendee, Liverpool M&S Arena",
              rating: 5,
            },
            {
              quote: "Interpreters are nearer the main stage this year. I was pleased so I can stand watch the interpreters AND the performances.",
              name: "Sarah Jones",
              context: "BST Hyde Park attendee",
              rating: 5,
            },
          ];
          return (
            <>
              {/* Desktop: 3-col grid */}
              <div className="mx-auto mt-12 hidden max-w-5xl gap-6 md:grid md:grid-cols-3">
                {reviews.map((t, i) => (
                  <AnimateIn key={t.name} delay={i * 80}>
                    <div className="flex h-full flex-col rounded-2xl border border-pi-ink/10 bg-white p-6 shadow-sm md:p-8">
                      <div className="mb-4 flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <svg key={j} className="h-4 w-4 fill-pi-gold" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="flex-1 text-base italic leading-relaxed text-pi-ink/85">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-5 border-t border-pi-ink/10 pt-5">
                        <p className="text-sm font-semibold text-pi-ink">{t.name}</p>
                        <p className="text-xs text-pi-ink/70">{t.context}</p>
                      </div>
                    </div>
                  </AnimateIn>
                ))}
              </div>

              {/* Mobile: snap-scroll, same as home page */}
              <div className="mt-10">
                <MobileTestimonialsCarousel testimonials={reviews} />
              </div>
            </>
          );
        })()}
      </section>

      {/* FAQs — visible accordion mirrored by FAQPage schema above */}
      <section className="section-padding section-gap bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <h2 id="faq-heading" className="font-display text-2xl font-bold text-center mb-2 text-pi-ink md:text-3xl">
              Organisers FAQs
            </h2>
            <p className="text-sm text-pi-ink/55 text-center mb-8">
              Common questions from event organisers, festivals, venues and broadcasters.
            </p>
          </AnimateIn>
          <div className="space-y-3">
            {ORGANISER_FAQS.map((faq, i) => (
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

      <ContactCta />
    </>
  );
}
