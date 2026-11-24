"use client";

import { useEffect, useState, type FormEvent } from "react";
import { INTERESTS, buildInquiryMailto } from "../lib/commerceInquiry";

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#F0F2FF] placeholder:text-[#8892A4] transition-colors duration-200 focus:border-[rgba(201,168,76,0.6)] focus:outline-none focus:ring-1 focus:ring-[rgba(201,168,76,0.4)]";
const labelClass = "mb-1.5 block text-sm text-[#D5DAE3]";

type Status = "idle" | "opening" | "opened" | "failed";

/**
 * Links anywhere on the page with data-interest="<one of INTERESTS>" pick that
 * interest here, then the browser scrolls to the form as usual.
 */
export default function CommerceInquiryForm({ contactEmail }: { contactEmail: string }) {
  const [interest, setInterest] = useState<string>("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("[data-interest]");
      const picked = link?.getAttribute("data-interest");
      if (picked && (INTERESTS as readonly string[]).includes(picked)) setInterest(picked);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "opening") return;
    const data = new FormData(e.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "");
    setStatus("opening");
    try {
      // The fields stay filled: nothing is cleared, so a visitor whose email app does not open loses nothing.
      window.location.href = buildInquiryMailto(contactEmail, {
        name: read("name"),
        email: read("email"),
        business: read("business"),
        phone: read("phone"),
        interest: read("interest"),
        message: read("message"),
      });
      window.setTimeout(() => setStatus("opened"), 600);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ci-name" className={labelClass}>
            Name
          </label>
          <input id="ci-name" name="name" type="text" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="ci-email" className={labelClass}>
            Email
          </label>
          <input id="ci-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="ci-business" className={labelClass}>
            Business name <span className="text-[#8892A4]">(optional)</span>
          </label>
          <input id="ci-business" name="business" type="text" autoComplete="organization" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="ci-phone" className={labelClass}>
            Phone <span className="text-[#8892A4]">(optional)</span>
          </label>
          <input id="ci-phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="ci-interest" className={labelClass}>
          What are you interested in?
        </label>
        <select
          id="ci-interest"
          name="interest"
          required
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={`${fieldClass} bg-[#0A0D15]`}
        >
          <option value="" disabled>
            Choose one
          </option>
          {INTERESTS.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="ci-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="ci-message"
          name="message"
          rows={5}
          required
          maxLength={1200}
          placeholder="How you sell today, the tools you use, and what you want to improve."
          className={fieldClass}
        />
      </div>

      <p className="text-xs leading-relaxed text-[#8892A4]">
        We use your details only to reply to this inquiry.
      </p>

      <button
        type="submit"
        disabled={status === "opening"}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#C9A84C] px-8 text-sm font-semibold text-[#070910] shadow-[0_8px_24px_-8px_rgba(201,168,76,0.55)] transition-colors duration-200 hover:bg-[#FFE08A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE08A] disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:self-start"
      >
        {status === "opening" ? "Opening your email…" : "Send my inquiry"}
      </button>

      <div aria-live="polite" className="text-sm leading-relaxed">
        {status === "opened" && (
          <p className="text-[#D5DAE3]">
            Your email app should now show the inquiry, addressed to {contactEmail}. Press send there and
            we&apos;ll contact you using the details you provided. Nothing opened?{" "}
            <a href={`mailto:${contactEmail}`} className="text-[#E5C76B] underline underline-offset-4">
              Email {contactEmail}
            </a>{" "}
            or call{" "}
            <a href="tel:+16136686851" className="text-[#E5C76B] underline underline-offset-4">
              613-668-6851
            </a>
            .
          </p>
        )}
        {status === "failed" && (
          <p className="text-[#F3A6A6]">
            Your inquiry could not be sent. Please try again or email{" "}
            <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
              {contactEmail}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
