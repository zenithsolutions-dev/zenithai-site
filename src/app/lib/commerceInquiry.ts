// Commerce Systems inquiry, the way back: when our server cannot take the message (see enquiry.ts), the form
// opens the visitor's email app with the inquiry written out (same approach as ContactForm, kept in one tested place).

export const INTERESTS = [
  "POS",
  "Payment terminals",
  "Online ordering",
  "E-commerce website",
  "AI automation",
  "Payments partnership",
  "Help choosing",
] as const;

export type Interest = (typeof INTERESTS)[number];

export type Inquiry = {
  name: string;
  email: string;
  business: string;
  phone: string;
  interest: string;
  message: string;
};

const orNotGiven = (value: string) => value.trim() || "not given";

export function buildInquiryMailto(to: string, inquiry: Inquiry): string {
  const name = inquiry.name.trim();
  const subject = `Commerce Systems inquiry: ${inquiry.interest}, from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${inquiry.email.trim()}`,
    `Business: ${orNotGiven(inquiry.business)}`,
    `Phone: ${orNotGiven(inquiry.phone)}`,
    `Interest: ${inquiry.interest}`,
    "",
    inquiry.message.trim(),
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
