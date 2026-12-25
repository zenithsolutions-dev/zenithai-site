import { CONTACT_PHONES } from "../lib/site";

/** Shown once a form has handed the message to the visitor's own email app. */
export default function EmailOpenedNote({ contactEmail }: { contactEmail: string }) {
  const [phone] = CONTACT_PHONES;
  return (
    <p className="text-[#D5DAE3]">
      Your email app should now show the inquiry, addressed to {contactEmail}. Press send there and
      we&apos;ll contact you using the details you provided. Nothing opened?{" "}
      <a href={`mailto:${contactEmail}`} className="text-[#E5C76B] underline underline-offset-4">
        Email {contactEmail}
      </a>{" "}
      or call{" "}
      <a href={`tel:${phone.tel}`} className="text-[#E5C76B] underline underline-offset-4">
        {phone.display}
      </a>
      .
    </p>
  );
}
