import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, CONTACT_PHONES } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Zenith AI collects on this website and in the chat with Maya, our AI assistant, who handles it, and how to have it corrected or erased.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy at Zenith AI",
    description:
      "What we collect on this website and in the chat, who handles it, and how to have it erased.",
    url: "/privacy",
    type: "website",
    images: ["/opengraph-image"],
  },
};

const link = "text-[#C9A84C] underline underline-offset-4 hover:text-[#FFE08A]";
const phone = CONTACT_PHONES[0];

// Every line describes what the site and the chat really do. Change it here when that changes.
const SECTIONS: { title: string; body: ReactNode }[] = [
  {
    title: "The chat with Maya",
    body: (
      <>
        <p>
          Maya is an AI assistant, not a person. She answers questions, collects
          what we need for your project, and passes it to our team.
        </p>
        <p>
          We keep the messages you write, the pictures you add, and the details
          you give us, such as your name, email, phone number and what your
          business needs. We use them to answer you and to prepare, build and
          support your project. We also keep a scrambled code made from your
          internet address, to stop abuse of the chat.
        </p>
        <p>
          Your messages are sent to an AI service that writes Maya&apos;s
          answers: Google&apos;s Gemini or Anthropic&apos;s Claude. If we build
          a website for you, Claude may also process your project details and
          pictures.
        </p>
        <p>
          Please do not write passwords, card numbers, ID numbers or health
          details in the chat.
        </p>
      </>
    ),
  },
  {
    title: "Your private chat link",
    body: (
      <p>
        The chat needs no account. Your browser keeps a key that opens your
        conversation when you come back. Anyone who has your private link can
        read that conversation, so keep it to yourself. Clearing this
        site&apos;s data in your browser removes the key from it, but not the
        conversation from our side.
      </p>
    ),
  },
  {
    title: "Forms, email and booking",
    body: (
      <p>
        The forms on this site open your own email app with your text filled in;
        we receive it only when you send that email. Booking a call takes you to
        Calendly, which has its own privacy policy.
      </p>
    ),
  },
  {
    title: "Visitor statistics",
    body: (
      <p>
        We use Google Analytics to see which pages are visited. It sets cookies
        and receives technical details such as your browser and approximate
        location. You can block cookies in your browser; the site works without
        them.
      </p>
    ),
  },
  {
    title: "Who else handles it",
    body: (
      <>
        <p>
          We do not sell your information. Besides our own team, it is handled
          by companies that run technology for us, such as Google (chat answers
          and statistics), Anthropic (chat answers and building websites),
          Supabase (database and file storage), Vercel and Hostinger (hosting),
          and Calendly (booking).
        </p>
        <p>
          Some of these companies process information outside Canada, including
          in the United States, and members of our team may open it from outside
          Canada. The law of those countries can then apply to it.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep it, and your choices",
    body: (
      <p>
        Conversations are not erased automatically. You can ask us at any time
        what we hold about you, have it corrected, or have your conversation,
        pictures and project files erased.
        If you are not satisfied with our answer, you can contact the{" "}
        <a
          href="https://www.priv.gc.ca/"
          target="_blank"
          rel="noopener noreferrer"
          className={link}
        >
          Office of the Privacy Commissioner of Canada
        </a>
        .
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        The owner of Zenith AI is responsible for how we handle personal
        information. For questions, requests or complaints, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
          {CONTACT_EMAIL}
        </a>
        , call{" "}
        <a href={`tel:${phone.tel}`} className={link}>
          {phone.display}
        </a>
        , or write to Zenith AI, {BUSINESS_ADDRESS.streetAddress},{" "}
        {BUSINESS_ADDRESS.locality}, {BUSINESS_ADDRESS.region}{" "}
        {BUSINESS_ADDRESS.postalCode}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <article className="relative mx-auto max-w-3xl px-6 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#C9A84C]">
        Privacy
      </p>
      <h1 className="font-[var(--font-playfair)] text-4xl tracking-tight text-[#F0F2FF] sm:text-5xl">
        What we collect, and why.
      </h1>
      <p className="mt-6 text-sm text-[#8892A4]">
        Last updated December 28, 2026
      </p>
      {SECTIONS.map((s) => (
        <section key={s.title} className="mt-12">
          <h2 className="font-[var(--font-playfair)] text-2xl text-[#F0F2FF]">
            {s.title}
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-[#B0B8C6]">
            {s.body}
          </div>
        </section>
      ))}
    </article>
  );
}
