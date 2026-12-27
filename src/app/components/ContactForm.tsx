"use client";

import { useState, type FormEvent } from "react";
import { sendEnquiry } from "../lib/enquiry";
import EmailOpenedNote from "./EmailOpenedNote";
import EnquiryReceivedNote from "./EnquiryReceivedNote";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#F0F2FF] placeholder:text-[#8892A4] transition-all duration-200 focus:border-[rgba(201,168,76,0.4)] focus:outline-none focus:ring-1 focus:ring-[rgba(201,168,76,0.25)]";

/**
 * Contact form that sends the message to us. If our server cannot take it, it
 * composes a mailto: link from the field values instead.
 * We deliberately do NOT use action="mailto:" — a form whose action is a
 * mailto endpoint is reported as an insecure form (Mixed Content) on HTTPS.
 * Building the link in JS keeps the page secure while preserving the
 * "opens your email client, pre-filled" behaviour.
 *
 * `short` is the home page version: no business field, smaller message box.
 */
export default function ContactForm({
  contactEmail,
  short = false,
}: {
  contactEmail: string;
  short?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "received" | "opened">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    if (await sendEnquiry(data)) {
      setStatus("received");
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `New enquiry from ${name || "the Zenith AI website"}`;
    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      (short ? "\n" : `Business: ${business}\n\n`) +
      `${message}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    // Nothing is cleared, so a visitor whose email app does not open loses nothing.
    window.setTimeout(() => setStatus("opened"), 600);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
      <input
        type="text"
        name="name"
        placeholder="Your name"
        aria-label="Your name"
        autoComplete="name"
        maxLength={80}
        required
        className={inputClass}
      />
      <input
        type="email"
        name="email"
        placeholder="Email address"
        aria-label="Email address"
        autoComplete="email"
        maxLength={200}
        required
        className={inputClass}
      />
      {!short && (
        <input
          type="text"
          name="business"
          placeholder="Business name (optional)"
          aria-label="Business name (optional)"
          autoComplete="organization"
          maxLength={120}
          className={inputClass}
        />
      )}
      <textarea
        name="message"
        rows={short ? 3 : 5}
        placeholder={
          short
            ? "Tell us about your business..."
            : "What are you trying to do? (e.g. new website, more leads, social posts)"
        }
        aria-label="Message"
        maxLength={1200}
        className={inputClass}
      />
      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={`aria-disabled:cursor-wait aria-disabled:opacity-70 inline-flex h-12 items-center justify-center rounded-full border border-[rgba(201,168,76,0.4)] bg-[#C9A84C]/5 px-7 text-sm font-medium text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#070910] ${
          short ? "mx-auto" : ""
        }`}
      >
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>
      <div aria-live="polite" className="text-sm leading-relaxed">
        {status === "received" && <EnquiryReceivedNote />}
        {status === "opened" && <EmailOpenedNote contactEmail={contactEmail} />}
      </div>
    </form>
  );
}
