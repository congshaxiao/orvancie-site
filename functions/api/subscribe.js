// POST /api/subscribe — store a signup email in KV (binding SUBSCRIBERS).
// The homepage form submits with fetch (Accept: application/json) and gets a
// JSON reply so the page does not reload; a plain form post (no JavaScript)
// still gets the HTML thank-you page below.
//
// Owner setup (Cloudflare dashboard, congshaxiao account):
//   1. Workers & Pages -> KV -> Create a namespace (e.g. "orvancie-subscribers").
//   2. orvancie-site Pages project -> Settings -> Functions -> KV namespace
//      bindings -> Add binding: variable name SUBSCRIBERS, namespace
//      orvancie-subscribers -> Save, then redeploy (or wait for the next
//      push to main, which deploys automatically).
// Until the binding exists, signups get a friendly "not set up yet" message
// instead of failing silently.

export async function onRequestPost(context) {
  const { request, env } = context;
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");

  let email = "";
  let honeypot = "";
  try {
    const form = await request.formData();
    email = (form.get("email") || "").toString().trim().toLowerCase();
    honeypot = (form.get("website") || "").toString().trim();
  } catch (e) {
    email = "";
  }

  // Honeypot filled: a bot. Pretend it worked, store nothing.
  if (honeypot) {
    return reply(wantsJson, 200, "Thank you. We'll write when our first incense arrives. One note, when there's something to say.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(wantsJson, 400, "Please enter a valid email address.");
  }

  const kv = env.SUBSCRIBERS;
  if (!kv) {
    return reply(wantsJson, 503, "Signups aren't set up yet — please email hello@orvancie.com instead.");
  }

  // Basic rate limit: at most 5 signups per IP per hour (needs KV).
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const rlKey = "rl:" + ip;
  try {
    const now = Date.now();
    const raw = await kv.get(rlKey);
    const state = raw ? JSON.parse(raw) : { count: 0, resetAt: now + 3600 * 1000 };
    if (now > state.resetAt) {
      state.count = 0;
      state.resetAt = now + 3600 * 1000;
    }
    if (state.count >= 5) {
      return reply(wantsJson, 429, "Too many signups from this address — please try again later, or email hello@orvancie.com.");
    }
    state.count += 1;
    await kv.put(rlKey, JSON.stringify(state), { expirationTtl: 3600 });
  } catch (e) {
    // Rate limiting is best-effort; a KV error here must not block signups.
  }

  try {
    await kv.put("email:" + email, JSON.stringify({ email, at: new Date().toISOString() }));
  } catch (e) {
    return reply(wantsJson, 500, "Something went wrong — please email hello@orvancie.com instead.");
  }

  return reply(wantsJson, 200, "Thank you. We'll write when our first incense arrives. One note, when there's something to say.");
}

// One reply path for both formats: JSON for the fetch form, a small HTML page
// for a plain form post (no JavaScript).
function reply(wantsJson, status, message) {
  if (wantsJson) {
    return new Response(JSON.stringify({ ok: status === 200, message }), {
      status,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }
  const title = status === 200 ? "Thank you." : "Almost there.";
  return new Response(page(title, message), {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function page(title, body) {
  return (
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>" + title + " — Orvancie</title>" +
    "<style>body{margin:0;background:#F4F0E8;color:#2B2A27;font-family:system-ui,sans-serif;line-height:1.8}" +
    "main{max-width:640px;margin:0 auto;padding:80px 24px}" +
    "h1{font-family:Georgia,serif;font-weight:normal;font-size:32px}" +
    "a{color:#3F4A44}</style></head><body><main>" +
    "<h1>" + title + "</h1><p>" + body + "</p>" +
    '<p><a href="/">← Back to Orvancie</a></p>' +
    "</main></body></html>"
  );
}

// Any other method: send the visitor back to the homepage.
export async function onRequest(context) {
  return Response.redirect(new URL("/", context.request.url), 303);
}
