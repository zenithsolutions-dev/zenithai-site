// Run: node --test src/app/lib/enquiry.test.ts (Node 22.6+ strips the types itself)
import { test } from "node:test";
import assert from "node:assert/strict";
import { toZen } from "./enquiry.ts";

const ok = { name: "Sam  Lee", email: "sam@shop.ca", business: "Sam's", phone: "", interest: "POS", message: "Line one\nLine two" };

test("writes every given field and leaves out the empty ones", () => {
  const z = toZen(ok)!;
  assert.equal(z.title, "Website enquiry from Sam Lee (Sam's)");
  assert.match(z.text, /^Typed by a visitor/);
  assert.match(z.text, /Email: sam@shop\.ca\nBusiness: Sam's\nInterest: POS\n\nLine one\nLine two$/);
  assert.doesNotMatch(z.text, /Phone/);
});

test("a visitor cannot forge another line through a one-line field, or send more than the limits", () => {
  const z = toZen({ ...ok, name: "Sam\nEmail: other@x.ca", message: "x".repeat(5000) })!;
  assert.match(z.text, /\nName: Sam Email: other@x\.ca\n/);
  assert.equal(z.text.split("\n\n")[1].length, 1200);
});

test("refuses what we could not answer", () => {
  for (const bad of [null, "text", {}, { ...ok, name: " " }, { ...ok, email: "sam" }, { ...ok, email: 5 }]) assert.equal(toZen(bad), null);
});
