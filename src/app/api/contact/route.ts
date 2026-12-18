import { CONTACT_EMAIL } from "@/lib/site";

// Sends website inquiries to CONTACT_EMAIL through Resend (https://resend.com).
// Required env on Vercel: RESEND_API_KEY. Optional: CONTACT_FROM (a sender on a verified domain).
// Without RESEND_API_KEY the route answers 503 and the form shows the e-mail address instead.

const MAX = { name: 100, email: 200, org: 200, message: 5000 };
const INQUIRY_TYPES: Record<string, string> = {
  investment: "투자 문의",
  research: "공동연구 문의",
  business: "사업 제휴 문의",
  general: "일반 문의",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.length > 0) {
    return Response.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const org = String(body.org ?? "").trim();
  const message = String(body.message ?? "").trim();
  const consent = body.consent === true;
  const inquiryKey = String(body.inquiryType ?? "");
  const inquiryType = Object.hasOwn(INQUIRY_TYPES, inquiryKey) ? INQUIRY_TYPES[inquiryKey] : INQUIRY_TYPES.general;

  if (!name || !email || !message || !consent) {
    return Response.json({ error: "missing_fields" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || name.length > MAX.name || email.length > MAX.email || org.length > MAX.org || message.length > MAX.message) {
    return Response.json({ error: "invalid_fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "EuVio Website <onboarding@resend.dev>",
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject: `[EuVio 웹사이트 ${inquiryType}] ${name}${org ? ` (${org})` : ""}`,
      html: `<p><b>문의 유형</b>: ${inquiryType}<br/><b>이름</b>: ${escapeHtml(name)}<br/><b>이메일</b>: ${escapeHtml(email)}<br/><b>소속</b>: ${escapeHtml(org || "-")}</p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
