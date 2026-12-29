import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BUSINESS_ADDRESS, CONTACT_EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What Zenith AI collects on this website and in its Zenith channel app for YouTube, what we do with it, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const linkClass =
  "text-[#C9A84C] underline underline-offset-4 transition-colors hover:text-[#FFE08A]";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-28">
      <h2 className="text-2xl tracking-tight text-[#F0F2FF]">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-[#B0B8C6] [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <article className="relative bg-[#03040A]">
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28">
        <h1 className="text-4xl tracking-tight text-[#F0F2FF] sm:text-5xl">Privacy policy</h1>
        <p className="mt-4 text-sm text-[#8892A4]">Last updated: December 29, 2026</p>
        <p className="mt-6 text-lg leading-relaxed text-[#B0B8C6]">
          This page covers two things: the website zenithai.ca, and Zenith channel, the app we
          use to run our own YouTube channel. Both belong to Zenith AI in Ottawa, Canada. We do
          not sell personal information.
        </p>

        <Section title="This website">
          <ul>
            <li>
              <strong>Contact forms.</strong> They open your own email app with your message
              written out. The site itself stores nothing you type. If you send the email, we
              receive it and use it to answer you.
            </li>
            <li>
              <strong>Google Analytics.</strong> It sets cookies and tells us which pages are
              visited, from what kind of device and roughly where. You can block it with your
              browser&apos;s settings or{" "}
              <A href="https://tools.google.com/dlpage/gaoptout">Google&apos;s opt-out add-on</A>.
            </li>
            <li>
              <strong>Booking a call.</strong> The booking links open Calendly, which has its
              own privacy policy.
            </li>
            <li>
              <strong>Hosting.</strong> Our hosting provider handles technical data such as your
              IP address to deliver the pages.
            </li>
          </ul>
        </Section>

        <Section id="youtube" title="The Zenith channel app">
          <p>
            Zenith channel uses YouTube API Services to run one channel, our own:{" "}
            <A href="https://www.youtube.com/@whatthepaintingsaw">What the Painting Saw</A>. It
            uploads our videos, captions and covers, publishes them, edits their descriptions,
            reads the comments on them and answers some of those comments. Only the owner of the
            channel can connect a Google account to it. It is not offered to the public.
          </p>
          <h3 className="pt-2 text-lg text-[#F0F2FF]">What it reads and keeps</h3>
          <ul>
            <li>
              <strong>The owner&apos;s permission.</strong> Google gives the app a key to manage
              the channel. We store it encrypted on our server. We never see the Google password.
            </li>
            <li>
              <strong>Our videos.</strong> Their titles, descriptions and status, and their
              numbers of views, likes, comments and subscribers.
            </li>
            <li>
              <strong>Comments on our videos.</strong> The app reads their text, their
              time and the commenter&apos;s channel id. Google&apos;s answer also includes the
              commenter&apos;s public name; we do not use or store it. When we answer a
              comment, our database keeps the ids of the video, the comment, its thread and our
              reply, the time, the text of our reply, and a one-way code made from the
              commenter&apos;s channel id (to limit how often we answer one person). When a
              comment is passed to the owner instead, we note its id, the video and what was
              done.
            </li>
          </ul>
          <h3 className="pt-2 text-lg text-[#F0F2FF]">What we do with it</h3>
          <p>
            We use it only to run the channel: to publish, to answer comments and to see how the
            videos do. We do not use it for advertising, we do not build profiles of commenters,
            and we do not train AI models of our own on it.
          </p>
          <h3 className="pt-2 text-lg text-[#F0F2FF]">Who else handles it</h3>
          <p>
            An AI assistant, Claude by Anthropic, helps us run the channel. It is given the
            comments and our video numbers so that it can write replies and reports, and
            Anthropic keeps those sessions under its own terms. The providers we use for
            hosting, databases, records and notifications store what is listed above. We share
            it with no one else, unless the law requires it.
          </p>
          <p>
            Zenith channel&apos;s use of information received from Google APIs, and any transfer
            of it to another app, follows the{" "}
            <A href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </A>
            , including its Limited Use requirements. YouTube&apos;s own rules apply too: the{" "}
            <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A> and the{" "}
            <A href="https://policies.google.com/privacy">Google Privacy Policy</A>.
          </p>
          <h3 className="pt-2 text-lg text-[#F0F2FF]">Ending access and deleting data</h3>
          <p>
            The owner can end the app&apos;s access at any time in the{" "}
            <A href="https://myaccount.google.com/permissions">Google account settings</A>.
            That makes the key we stored useless, and the owner can have it and the records
            deleted. If you commented on one of our videos and want what we keep about it
            deleted, email us a link to the comment and we will delete it. Copies in backups go
            when the backups expire. Deleting the comment itself is done on YouTube.
          </p>
        </Section>

        <Section title="Your rights and how to reach us">
          <p>
            You can ask what we hold about you, have it corrected or have it deleted. We keep
            the records of comments for as long as we run the channel, so that we do not answer
            the same comment twice, unless you ask us to delete them. We keep emails for as long
            as we need them to deal with your request and for our business records.
          </p>
          <p>
            Some of our providers, such as Google and Anthropic, may process information outside
            Canada, where other laws apply. If this policy changes, we change this page and its
            date.
          </p>
          <p>
            The person responsible for privacy at Zenith AI is its owner. Send questions or
            complaints to the address below. If our answer does not satisfy you, you can
            complain to the{" "}
            <A href="https://www.priv.gc.ca">Office of the Privacy Commissioner of Canada</A>.
          </p>
          <p>
            Zenith AI, {BUSINESS_ADDRESS.streetAddress}, {BUSINESS_ADDRESS.locality},{" "}
            {BUSINESS_ADDRESS.region} {BUSINESS_ADDRESS.postalCode}, Canada
            <br />
            <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>
          </p>
        </Section>
      </div>
    </article>
  );
}
