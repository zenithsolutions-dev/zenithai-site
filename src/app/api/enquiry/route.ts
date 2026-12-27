import { toZen } from "../../lib/enquiry";

// ZEN_ENQUIRY_LINK is a personal link made in the Zenith app. It is a key: server only, never in the code.
// Without it the answer is 503 and the forms open the visitor's email app, as they always did.
export async function POST(request: Request) {
  const link = process.env.ZEN_ENQUIRY_LINK;
  if (!link) return new Response(null, { status: 503 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });

  const body = await request.text();
  if (body.length > 10_000) return new Response(null, { status: 413 });
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const enquiry = toZen(input);
  if (!enquiry) return new Response(null, { status: 400 });

  try {
    // The app takes at most 20 an hour from one link; above that this fails and the visitor's email app opens.
    const res = await fetch(link, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(enquiry),
      redirect: "error", // a followed redirect turns the POST into a GET that answers 200 and stores nothing
      signal: AbortSignal.timeout(6000),
    });
    if (res.ok && (await res.json()).sent === true) return new Response(null, { status: 204 });
    console.error("enquiry not taken by Zen:", res.status);
  } catch (e) {
    console.error("enquiry did not reach Zen:", (e as Error).name);
  }
  return new Response(null, { status: 502 });
}
