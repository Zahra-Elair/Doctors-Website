/**
 * Delivery of form submissions to the clinic.
 *
 * Configure in .env.local (see .env.example):
 *   RESEND_API_KEY   — API key from https://resend.com (no SDK needed, plain fetch)
 *   CLINIC_INBOX     — address that receives the requests
 *   MAIL_FROM        — verified sender, e.g. "Site du cabinet <rdv@votre-domaine.tn>"
 *
 * Privacy: submissions are never logged, stored on disk, or sent to analytics.
 * Without configuration, development mode simulates a successful delivery;
 * production returns an error so that requests are never silently lost.
 */

export type DeliveryResult = "sent" | "simulated" | "unconfigured" | "failed";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function deliverToClinic(subject: string, rows: [string, string][], replyTo?: string): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CLINIC_INBOX;
  const from = process.env.MAIL_FROM;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      // Dev only — logs that a request arrived, never its content.
      console.info("[forms] Submission received (delivery not configured — simulated in development).");
      return "simulated";
    }
    console.error("[forms] Delivery is not configured (RESEND_API_KEY / CLINIC_INBOX / MAIL_FROM).");
    return "unconfigured";
  }

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#625b55;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[forms] Delivery failed with status ${res.status}.`);
      return "failed";
    }
    return "sent";
  } catch {
    console.error("[forms] Delivery failed (network error).");
    return "failed";
  }
}

/* --------------------------- Basic rate limiting --------------------------- */
// In-memory, per server instance. Good enough to slow down abuse on a small site;
// use a shared store (e.g. Upstash) if deployed on many instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

export function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

export function str(v: unknown, max = 2000) {
  return typeof v === "string" ? v.slice(0, max) : "";
}
