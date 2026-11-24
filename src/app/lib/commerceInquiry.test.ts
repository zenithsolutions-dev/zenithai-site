// Run: node --test src/app/lib/commerceInquiry.test.ts (Node 22.6+ strips the types itself)
import { test } from "node:test";
import assert from "node:assert/strict";
import { INTERESTS, buildInquiryMailto } from "./commerceInquiry.ts";

test("lists the seven interests from the brief, in order", () => {
  assert.deepEqual(INTERESTS, [
    "POS",
    "Payment terminals",
    "Online ordering",
    "E-commerce website",
    "AI automation",
    "Payments partnership",
    "Help choosing",
  ]);
});

test("puts the interest in the subject and every field in the body", () => {
  const url = buildInquiryMailto("hello@zenithai.ca", {
    name: "Sam Lee",
    email: "sam@example.com",
    business: "Lee's Café",
    phone: "613-555-0100",
    interest: "Payments partnership",
    message: "We run an ISO & would like to talk.",
  });
  assert.ok(url.startsWith("mailto:hello@zenithai.ca?subject="));
  const params = new URLSearchParams(url.slice(url.indexOf("?") + 1));
  assert.equal(params.get("subject"), "Commerce Systems inquiry: Payments partnership, from Sam Lee");
  const body = params.get("body") ?? "";
  for (const part of ["Name: Sam Lee", "Email: sam@example.com", "Business: Lee's Café", "Phone: 613-555-0100", "Interest: Payments partnership", "We run an ISO & would like to talk."]) {
    assert.ok(body.includes(part), `body is missing ${part}`);
  }
});

test("optional fields left empty read as not given, and & or # cannot break the link", () => {
  const url = buildInquiryMailto("hello@zenithai.ca", {
    name: "A&B #1",
    email: "a@b.co",
    business: "",
    phone: "  ",
    interest: "POS",
    message: "hi",
  });
  assert.ok(!url.slice(url.indexOf("?") + 1).includes("#"));
  const params = new URLSearchParams(url.slice(url.indexOf("?") + 1));
  assert.ok(params.get("subject")?.endsWith("from A&B #1"));
  assert.ok(params.get("body")?.includes("Business: not given"));
  assert.ok(params.get("body")?.includes("Phone: not given"));
});
