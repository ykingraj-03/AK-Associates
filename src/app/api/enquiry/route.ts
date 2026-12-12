import { Resend } from "resend";
import { enquirySchema, escapeHtml } from "@/lib/enquiry";
import { getSite } from "@/lib/content";

// Enquiry endpoint. Order of defence: size limit, JSON parse, schema validation,
// honeypot, rate limit, Turnstile (when configured), then email.
// NOTE: the in-memory rate limit is per-instance and best-effort only. Add a
// Cloudflare WAF rate-limiting rule on /api/enquiry for real protection.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured (local dev); production check is in CLAUDE.md
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 10_000) return json(413, { ok: false, error: "Request too large." });

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return json(400, { ok: false, error: "Please check the details and try again." });
  }
  const data = parsed.data;

  // Honeypot filled: pretend success so bots learn nothing.
  if (data.website) return json(200, { ok: true });

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "Too many requests. Please try again later." });

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return json(400, { ok: false, error: "Verification failed. Please try again." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;

  const lines = [
    `Name: ${data.name}`,
    `Phone: ${data.phone || "-"}`,
    `Email: ${data.email || "-"}`,
    `Looking for: ${data.need}`,
    `Location: ${data.location}`,
    `Budget: ${data.budget}`,
    `Message: ${data.message || "-"}`,
    `Received: ${new Date().toISOString()}`,
  ];

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry:dev] email not configured, enquiry would be:\n" + lines.join("\n"));
      return json(200, { ok: true, dev: true });
    }
    console.error("[enquiry] email environment variables are missing");
    return json(503, { ok: false, error: `We could not send your enquiry. Please call ${(await getSite()).phone}.` });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: data.email || undefined,
      subject: `New website enquiry: ${data.need} (${data.name})`,
      text: lines.join("\n"),
      html: `<p>${lines.map((l) => escapeHtml(l)).join("<br>")}</p>`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return json(502, { ok: false, error: `We could not send your enquiry. Please call ${(await getSite()).phone}.` });
  }

  return json(200, { ok: true });
}
