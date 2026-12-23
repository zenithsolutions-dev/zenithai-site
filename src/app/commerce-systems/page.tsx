import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { CALENDLY_URL, CONTACT_EMAIL, CONTACT_PHONES } from "../lib/site";
import CommerceInquiryForm from "../components/CommerceInquiryForm";

const TITLE = "Zenith Commerce Systems | POS, E-commerce and AI";
const DESCRIPTION =
  "Explore Zenith Counter POS in development, online ordering, e-commerce websites, payment options, and AI services for Ottawa retailers and restaurants.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/commerce-systems" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/commerce-systems",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const TAGLINE = "POS, payments, online ordering, e-commerce, and AI for independent businesses";

type Service = {
  name: string;
  status?: string;
  paragraphs: string[];
  action?: { label: string; interest: string };
};

const services: Service[] = [
  {
    name: "Zenith Counter POS",
    status: "In development",
    paragraphs: [
      "Zenith Counter is our point-of-sale platform in development for independent retailers and restaurants. We’re building around order entry, checkout, and sales reporting, with payment integration as part of the product plan.",
      "Speak with us about your current setup and the workflows you would need in a pilot.",
    ],
    action: { label: "Discuss Zenith Counter", interest: "POS" },
  },
  {
    name: "Payment terminals and checkout",
    paragraphs: [
      "We’re developing payment options for businesses that need a standalone terminal or a terminal connected to their POS. Our integration priorities include Canadian Interac tap and chip-and-PIN, credit cards, tipping, refunds, and reconciliation.",
      "We’re also evaluating online payment integrations for ordering websites and e-commerce stores. Device availability, processing terms, and supported functions will depend on the selected payments partner.",
    ],
  },
  {
    name: "Restaurant online ordering",
    paragraphs: [
      "Give customers a direct way to order from your restaurant. We build branded ordering websites around your menu, customer choices, and pickup or delivery arrangements.",
      "We’ll work with you on how orders reach your team and how checkout fits the service you offer.",
    ],
  },
  {
    name: "E-commerce websites",
    paragraphs: [
      "Sell products through a website built around your brand. We create product catalogues and online checkout experiences and help you plan shipping or local pickup.",
      "During discovery, we review how you manage products and orders so the website supports your fulfilment process.",
    ],
  },
  {
    name: "AI and business automation",
    paragraphs: [
      "Reduce repetitive work with AI assistants and workflow automation. Projects can include customer inquiry support, sales summaries, and follow-up workflows.",
      "We agree on the information the system can use, the tasks it should handle, and when your team should review or take over.",
    ],
  },
];

const useCases = [
  {
    title: "Retail businesses",
    text: "Discuss a storefront, product catalogue, checkout, and the reporting your team needs to review sales.",
  },
  {
    title: "Restaurants and cafés",
    text: "Discuss order entry, online menus, pickup or delivery ordering, tipping, and the way your team handles customer inquiries.",
  },
  {
    title: "Business owners upgrading their setup",
    text: "Start with the problem you need to solve. We can scope a website, automation, or a broader commerce project around your existing operations.",
  },
];

const steps = [
  {
    title: "Discovery",
    text: "We review how your customers order and pay, which tools you use, and where your team spends time on repetitive work.",
  },
  {
    title: "Scope and build",
    text: "We agree on the features, integrations, price, and delivery plan for your project. For products in development, we discuss pilot fit and readiness.",
  },
  {
    title: "Test and launch",
    text: "We check the customer journey with your team, verify the agreed integrations, and confirm the support arrangements before launch.",
  },
];

const restaurants = [
  {
    brand: "Al's Drive-In",
    name: "Al's Drive-In, Nepean",
    text: "Cashier and self-order kiosk for a burger and fries menu, with burgers and fries built step by step and phone orders arriving at the counter.",
  },
  {
    brand: "Milano Pizza",
    logo: "/logos/milano-pizza.png",
    name: "Milano Pizza, Orleans",
    text: "Cashier, kiosk, and kitchen screen for a full pizza menu with sizes, toppings, and deals, plus phone orders from its AI phone agent.",
  },
  {
    brand: "Milano Pizza",
    logo: "/logos/milano-pizza.png",
    name: "Milano Pizza, Osgoode",
    text: "One cashier for two menus: Milano Pizza and Al's Drive-In side by side, with both sent to the kitchen on a single ticket.",
  },
];

const faqs = [
  {
    q: "Is Zenith Counter available now?",
    a: "Zenith Counter is in development. Contact us to discuss your requirements and whether a future pilot would suit your business.",
  },
  {
    q: "Can I start with a website or online ordering?",
    a: "Yes. We can discuss a website, online store, or ordering project and define the features and integrations required.",
  },
  {
    q: "Can I keep my current payment processor?",
    a: "We’ll review your provider, devices, and software to determine the available integration options.",
  },
  {
    q: "What does it cost?",
    a: "We quote based on the scope, devices, integrations, and support your project requires. Payment processing charges depend on the provider and merchant agreement.",
  },
  {
    q: "What can AI do for my business?",
    a: "We can scope tools for routine inquiries, summaries, and repetitive workflows. We agree on the task, available information, and staff review process before building.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const primaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-7 text-sm font-semibold text-[#070910] shadow-[0_8px_24px_-8px_rgba(201,168,76,0.55)] transition-colors duration-200 hover:bg-[#FFE08A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE08A]";
const secondaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[rgba(201,168,76,0.45)] px-7 text-sm font-medium text-[#E5C76B] transition-colors duration-200 hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE08A]";
const sectionHeading =
  "font-[var(--font-playfair)] text-3xl leading-tight tracking-tight text-balance text-[#F0F2FF] sm:text-5xl";

export default function CommerceSystemsPage() {
  return (
    <article className="relative bg-[#03040A] selection:bg-[#C9A84C]/30 selection:text-[#F0F2FF]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[rgba(201,168,76,0.1)]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-[15%] h-[520px] w-[520px] rounded-full bg-[#C9A84C]/[0.07] blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <h1 className="font-[var(--font-playfair)] text-[2.75rem] leading-[1.05] tracking-tight text-balance text-[#F0F2FF] sm:text-7xl">
              Zenith Commerce Systems
            </h1>
            <p className="mt-4 text-sm font-medium tracking-wide text-[#E5C76B]">
              A division of Zenith AI Solutions
            </p>
            <p className="mt-8 max-w-xl font-[var(--font-playfair)] text-xl leading-snug text-[#D5DAE3] italic sm:text-2xl">
              {TAGLINE}
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-[#B0B8C6]">
              We build software and websites that help independent retailers and restaurants take
              orders, sell online, and automate everyday work. We’re developing Zenith Counter, our
              own point-of-sale platform, alongside options for integrated payment terminals and
              online checkout.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#commerce-contact" className={primaryButton}>
                Talk to us about your business
              </a>
              <a href="#commerce-services" className={secondaryButton}>
                Explore our services
              </a>
            </div>
          </div>

          {/* Visual: the division and its five service lines, set as type */}
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#0D1017] to-[#070910] p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-9">
            <p className="font-[var(--font-playfair)] text-lg text-[#F0F2FF]">Zenith Commerce Systems</p>
            <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {services.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[15px] text-[#D5DAE3]">{s.name}</span>
                  {s.status && (
                    <span className="shrink-0 rounded-full border border-[rgba(201,168,76,0.4)] px-2.5 py-0.5 text-xs text-[#E5C76B]">
                      {s.status}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-[#8892A4]">Ottawa and Ontario · Independent businesses</p>
          </div>
        </div>
      </section>

      {/* Parent company */}
      <section className="border-b border-white/5">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className={sectionHeading}>
            Built by Zenith <span className="italic text-[#8892A4]">AI Solutions</span>
          </h2>
          <div className="max-w-2xl space-y-5 leading-relaxed text-[#B0B8C6]">
            <p>
              Zenith AI Solutions is an Ottawa-based company that develops websites, AI tools, and
              workflow automations for local businesses. Through Zenith Commerce Systems, we bring
              that work into retail and restaurant operations, including in-store checkout, online
              ordering, and customer support.
            </p>
            <p>
              Our AI work starts with a task your team handles today. We can build assistants that
              answer routine customer questions, help staff review sales information, or prepare
              follow-ups for human review. Each project is designed around your business information
              and the systems available for integration.
            </p>
          </div>
        </div>
      </section>

      {/* Products and services */}
      <section id="commerce-services" className="border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className={`${sectionHeading} max-w-3xl`}>
            Products and <span className="italic text-[#8892A4]">services</span>
          </h2>
          <div className="mt-14 border-t border-white/10">
            {services.map((s) => (
              <div
                key={s.name}
                className="grid gap-5 border-b border-white/10 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12"
              >
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl text-[#F0F2FF] sm:text-3xl">{s.name}</h3>
                  {s.status && (
                    <p className="mt-3 inline-flex rounded-full border border-[rgba(201,168,76,0.4)] px-3 py-1 text-xs text-[#E5C76B]">
                      {s.status}
                    </p>
                  )}
                </div>
                <div className="max-w-2xl space-y-4 leading-relaxed text-[#B0B8C6]">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.action && (
                    <a
                      href="#commerce-contact"
                      data-interest={s.action.interest}
                      className={`${secondaryButton} mt-2`}
                    >
                      {s.action.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-b border-white/5 bg-[#070910]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className={`${sectionHeading} max-w-3xl`}>
            Designed around <span className="italic text-[#8892A4]">how you sell</span>
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {useCases.map((u) => (
              <div key={u.title} className="border-t border-[rgba(201,168,76,0.35)] pt-6">
                <h3 className="text-lg font-medium text-[#F0F2FF]">{u.title}</h3>
                <p className="mt-3 leading-relaxed text-[#B0B8C6]">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className={`${sectionHeading} max-w-3xl`}>
            How we <span className="italic text-[#8892A4]">work</span>
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="font-[var(--font-playfair)] text-4xl text-[#C9A84C] tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-medium text-[#F0F2FF]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-[#B0B8C6]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Restaurant POS work */}
      <section className="border-b border-white/5 bg-[#070910]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className={`${sectionHeading} max-w-3xl`}>
            Restaurant systems <span className="italic text-[#8892A4]">we’ve built</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-[#B0B8C6]">
            Before Zenith Counter, we built custom point-of-sale systems for local restaurants: a
            cashier, a self-order kiosk, and a kitchen screen, each set up around the branch’s own
            menu.
          </p>
          <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/portfolio-restaurant-pos.webp"
                alt="Milano Pizza cashier screen with the Milano and Al's menus and a current order"
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-white/10 px-5 py-3 text-sm text-[#8892A4]">
                Cashier screen
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/portfolio-restaurant-kiosk.webp"
                alt="Milano Pizza self-order kiosk showing menu sections with photos"
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="border-t border-white/10 px-5 py-3 text-sm text-[#8892A4]">
                Self-order kiosk
              </figcaption>
            </figure>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {restaurants.map((r) => (
              <li key={r.name} className="border-t border-[rgba(201,168,76,0.35)] pt-6">
                <div className="flex h-14 w-40 items-center justify-center rounded-xl bg-white px-4">
                  {r.logo ? (
                    <Image src={r.logo} alt={r.brand} width={135} height={48} className="h-9 w-auto" />
                  ) : (
                    <span className="font-[var(--font-playfair)] text-lg font-semibold text-[#9E1B22]">
                      {r.brand}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-medium text-[#F0F2FF]">{r.name}</h3>
                <p className="mt-3 leading-relaxed text-[#B0B8C6]">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E-commerce work */}
      <section className="border-b border-white/5 bg-[#070910]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/portfolio-chromora.jpg"
              alt="Chromora canvas art print store preview"
              width={1280}
              height={1014}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div>
            <h2 className={sectionHeading}>
              E-commerce <span className="italic text-[#8892A4]">work</span>
            </h2>
            <h3 className="mt-8 font-[var(--font-playfair)] text-2xl text-[#F0F2FF]">Chromora</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-[#B0B8C6]">
              An online storefront for canvas art prints, featured in Zenith’s existing portfolio.
            </p>
            <a
              href="https://chromora.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryButton} mt-8`}
            >
              View Chromora <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-white/5">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className={sectionHeading}>
            Common <span className="italic text-[#8892A4]">questions</span>
          </h2>
          <div className="border-t border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg text-[#F0F2FF] transition-colors hover:text-[#E5C76B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE08A] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-2xl leading-none text-[#C9A84C] transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[#B0B8C6]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Payment partners */}
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 rounded-3xl border border-[rgba(201,168,76,0.25)] bg-gradient-to-br from-[#C9A84C]/[0.08] to-transparent p-6 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <h2 className="font-[var(--font-playfair)] text-3xl tracking-tight text-[#F0F2FF] sm:text-4xl">
                Work with us on payments
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-[#D5DAE3]">
                We’re interested in Canadian acquiring and technology partnerships that support
                independent merchants. Our priorities include certified terminals, Interac acceptance,
                online checkout, and integrations with Zenith Counter and our web products.
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-[#B0B8C6]">
                If you work in ISO, ISV, or integrated payments partnerships, contact Zenith Commerce
                Systems to discuss compatibility and a commercial relationship.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <a href="#commerce-contact" data-interest="Payments partnership" className={primaryButton}>
                Discuss a payments partnership
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="commerce-contact" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={sectionHeading}>
              Tell us about <span className="italic text-[#8892A4]">your business</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-[#B0B8C6]">
              Tell us how you sell today, which tools you use, and what you want to improve. We’ll
              review your inquiry and contact you to discuss the next step.
            </p>
            <ul className="mt-10 space-y-1 text-[#F0F2FF]">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#C9A84C]" aria-hidden />
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#E5C76B] hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </li>
              {CONTACT_PHONES.map((p) => (
                <li key={p.tel} className="flex items-center gap-3">
                  <Phone size={18} className="text-[#C9A84C]" aria-hidden />
                  <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#E5C76B] hover:underline">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryButton} mt-8`}
            >
              Book a call <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#070910] p-6 sm:p-10">
            <CommerceInquiryForm contactEmail={CONTACT_EMAIL} />
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}
