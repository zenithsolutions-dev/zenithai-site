import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  Inbox,
  Repeat2,
  Star,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { CALENDLY_URL, SITE_URL } from "../../lib/site";

const PAGE_PATH = "/services/ai-automation-ottawa";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "AI Automation Ottawa — Lead Capture, Booking & Review Flows";
const DESCRIPTION =
  "AI automation for Ottawa small businesses. Automated lead capture, review requests, booking, and content repurposing — from $49.99/mo. Built and managed locally.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const inlineLink =
  "text-[#C9A84C] underline underline-offset-4 transition-colors hover:text-[#FFE08A]";

const whatParagraphs: string[] = [
  "AI automation connects the tools you already use (your website, email, calendar, CRM, Google Business Profile) and lets them act on their own using rules and AI. We design the workflow, wire up the integrations, and monitor it — you approve the logic, we handle the plumbing.",
  "Common building blocks: form → CRM → email sequence, trigger → AI draft → human approve, schedule → reminder → confirmation.",
  "It's the same AI-native approach behind our websites, SEO, and social — now pointed at the busywork that eats your day. Priced like everything else we do: small-business friendly, no billable-hour surprises.",
];

type Feature = {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: ReactNode;
};

const features: Feature[] = [
  {
    icon: Inbox,
    title: "Automated lead capture",
    body: "A visitor fills out your site form → the lead lands in your CRM, gets tagged by service, receives an instant personalized email, and a card is dropped into your pipeline — no manual data entry. Average Ottawa service business loses leads to slow follow-up; instant capture closes that gap.",
  },
  {
    icon: Star,
    title: "Review-request flows",
    body: (
      <>
        After a job is marked complete (or X days post-appointment), an automated
        sequence asks every customer for a Google review, and gives anyone with a
        problem a direct way to reach you. More reviews on your Ottawa listing →
        stronger local SEO (see our{" "}
        <Link href="/services/seo-ottawa" className={inlineLink}>
          Local SEO
        </Link>{" "}
        work).
      </>
    ),
  },
  {
    icon: CalendarClock,
    title: "Appointment & booking automation",
    body: "Two-way calendar sync, automatic reminders by email/SMS, automatic reschedule links, and no-show follow-ups. Built for clinics, salons, trades, and consultants across the Ottawa area.",
  },
  {
    icon: Repeat2,
    title: "Content repurposing",
    body: (
      <>
        One blog post or video becomes a social carousel, an email newsletter
        draft, and three short posts — auto-distributed to the channels we already
        manage in your{" "}
        <Link href="/services/social-media-ottawa" className={inlineLink}>
          Social media
        </Link>{" "}
        plan. Human approves before anything goes live.
      </>
    ),
  },
];

type ProcessStep = { title: string; body: string };

const processSteps: ProcessStep[] = [
  {
    title: "Map",
    body: "30-min call to map your repetitive work and pick the highest-ROI workflow.",
  },
  {
    title: "Build",
    body: "We connect your tools and train the AI on your business (same method as our AI chatbot).",
  },
  {
    title: "Run & report",
    body: "The workflow runs, and you get a simple monthly summary of what it did.",
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What can you automate for an Ottawa small business?",
    a: "Common workflows include automated lead capture from your website into a CRM with instant follow-up, review-request sequences after a job is done, appointment and booking reminders with reschedule links, and content repurposing that turns one post into social and email drafts.",
  },
  {
    q: "How much does AI automation cost in Ottawa?",
    a: "Business Automation starts at $49.99/month as an add-on to any monthly plan, or stand-alone. A bespoke one-time AI tool starts at $499.99 and is deployed in days. No billable hours or surprise fees — the same pricing model as our websites and SEO.",
  },
  {
    q: "Do I need technical skills to use the automation?",
    a: "No. We design the workflow, connect your existing tools (website, email, calendar, CRM, Google Business Profile), and monitor it. You approve the logic and review anything customer-facing before it goes live; we handle the setup and maintenance.",
  },
  {
    q: "How long does it take to set up automation?",
    a: "Most workflows are mapped in a 30-minute intro call and built within days. Stand-alone automations and custom AI tools are typically live within a week, depending on how many tools need to be connected.",
  },
  {
    q: "Are you actually based in Ottawa?",
    a: "Yes. Zenith AI is an Ottawa-based studio (our office is in Osgoode) working with small businesses across the Ottawa area.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "AI Automation",
  name: "AI Automation in Ottawa",
  description:
    "Custom automation workflows for Ottawa small businesses — lead capture, review requests, booking, and content repurposing. From $49.99/month.",
  url: PAGE_URL,
  areaServed: { "@type": "City", name: "Ottawa, Ontario" },
  provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "CAD",
    lowPrice: "49.99",
    offerCount: 2,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${SITE_URL}/services`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "AI Automation Ottawa",
      item: PAGE_URL,
    },
  ],
};

export default function AIAutomationOttawaPage() {
  return (
    <article className="relative bg-[#03040A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-[rgba(201,168,76,0.08)]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#C9A84C]/8 blur-3xl" />
          <div className="absolute -bottom-40 right-1/4 h-[420px] w-[420px] rounded-full bg-[#00D4FF]/6 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 pt-32 pb-16 text-center sm:px-8 sm:pt-40 sm:pb-24">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
            Ottawa <span className="mx-2 text-[#8892A4]">·</span> AI Automation
          </p>
          <h1 className="font-[var(--font-playfair)] text-4xl font-medium leading-[1.08] tracking-tight text-[#F0F2FF] sm:text-6xl">
            AI Automation for{" "}
            <span className="italic text-[#C9A84C]">
              Ottawa Small Businesses
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#B0B8C6]">
            Stop doing the repetitive work by hand. Zenith AI builds and runs
            custom automation workflows for Ottawa small businesses — so leads
            get captured, customers get followed up with, and your team stops
            copy-pasting.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-8 py-3.5 text-sm font-medium text-[#070910] shadow-[0_0_40px_rgba(201,168,76,0.3)] transition-all duration-300 hover:bg-[#FFE08A] hover:shadow-[0_0_60px_rgba(201,168,76,0.5)]"
            >
              Book a Free Call
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-8 py-3.5 text-sm font-medium text-[#F0F2FF] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06]"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* 2. What it is */}
      <section className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#070910]">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
            What it is
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl tracking-tight text-[#F0F2FF] sm:text-5xl">
            What is AI automation{" "}
            <span className="italic text-[#8892A4]">
              (and what do we actually build)?
            </span>
          </h2>
          <div className="mt-8 space-y-6">
            {whatParagraphs.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-[#B0B8C6]">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Use cases */}
      <section className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#03040A]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-32">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
              Use cases
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl tracking-tight text-[#F0F2FF] sm:text-6xl">
              Ottawa use cases{" "}
              <span className="italic text-[#8892A4]">we ship.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f) => (
              <article
                key={f.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#0D1017] to-[#03040A] p-8 transition-all duration-500 hover:border-[rgba(201,168,76,0.4)] hover:shadow-[0_0_60px_-10px_rgba(201,168,76,0.25)]"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center">
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-[#C9A84C]/15 blur-xl transition-all duration-500 group-hover:bg-[#C9A84C]/30 group-hover:blur-2xl"
                  />
                  <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(201,168,76,0.25)] bg-gradient-to-br from-[#C9A84C]/10 to-transparent transition-transform duration-500 group-hover:scale-110">
                    <f.icon size={24} className="text-[#C9A84C]" />
                  </div>
                </div>
                <h3 className="font-[var(--font-playfair)] text-xl text-[#F0F2FF]">
                  {f.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#8892A4]">
                  {f.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#070910]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-32">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
              How it works
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl tracking-tight text-[#F0F2FF] sm:text-6xl">
              Three steps,{" "}
              <span className="italic text-[#8892A4]">start to finish.</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <div className="relative z-10 mx-auto mb-6 w-fit">
                  <div className="relative inline-flex h-14 w-14 items-center justify-center">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-[#C9A84C]/20 blur-md"
                    />
                    <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C9A84C] bg-[#070910] font-[var(--font-playfair)] text-lg text-[#C9A84C]">
                      {i + 1}
                    </span>
                  </div>
                </div>
                <h3 className="font-[var(--font-playfair)] text-2xl text-[#F0F2FF]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8892A4]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pricing */}
      <section className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#03040A]">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:px-8 sm:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
            Pricing
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl tracking-tight text-[#F0F2FF] sm:text-5xl">
            Starting at{" "}
            <span className="text-[#FFE08A] [text-shadow:0_0_30px_rgba(201,168,76,0.4)]">
              $49.99/month
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[#B0B8C6]">
            Available as an add-on to any monthly plan, or stand-alone. Covers
            custom workflows for emails, reports, scheduling, and follow-ups.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-[#B0B8C6]">
            One-time custom AI tool from $499.99: bespoke automation built for a
            specific problem, deployed in days.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-[#B0B8C6]">
            Bundles cleanly with a{" "}
            <Link href="/services/web-design-ottawa" className={inlineLink}>
              5-page website
            </Link>{" "}
            ($49.99/month or $499.99 one-time) so the automation has a form and a
            home to live in.
          </p>
          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C9A84C] transition-colors hover:text-[#FFE08A] hover:underline"
            >
              See full pricing
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#070910]">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
            FAQ
          </p>
          <h2 className="text-center font-[var(--font-playfair)] text-3xl tracking-tight text-[#F0F2FF] sm:text-5xl">
            AI automation questions, answered
          </h2>
          <div className="mt-12 border-y border-white/10">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group border-b border-white/10 py-5 last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-[#F0F2FF]">
                  {f.q}
                  <span
                    aria-hidden
                    className="shrink-0 text-xl leading-none text-[#C9A84C] transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8892A4]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="relative overflow-hidden border-t border-[rgba(201,168,76,0.08)] bg-[#03040A]">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[400px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.18)_0%,rgba(201,168,76,0.05)_25%,transparent_70%)]"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:px-8 sm:py-32">
          <h2 className="font-[var(--font-playfair)] text-4xl tracking-tight text-[#F0F2FF] sm:text-6xl">
            Ready to stop doing it{" "}
            <span className="italic text-[#8892A4]">by hand?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[#B0B8C6]">
            Book a free 30-minute intro call. Ottawa-based, working with small
            businesses across the area.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-8 text-base font-medium text-[#070910] shadow-[0_0_40px_rgba(201,168,76,0.35)] transition-all duration-300 hover:bg-[#FFE08A] hover:shadow-[0_0_60px_rgba(201,168,76,0.55)]"
            >
              Book a Free Call
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1"
              />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#C9A84C] transition-colors hover:text-[#FFE08A]"
            >
              <Check size={16} aria-hidden />
              Or send us a message
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
