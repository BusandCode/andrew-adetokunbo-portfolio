import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";

export const runtime = "nodejs";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const { name, email, message, projectType, company } = parsed.data;

  // Honeypot filled in: pretend it worked, send nothing.
  if (company) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — add it to .env.local and to your Vercel env vars.");
    return NextResponse.json({ error: "Email isn't set up on the server yet." }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "adetokunboandrew2@gmail.com";
  // onboarding@resend.dev works without a verified domain, but only delivers to
  // the email address that owns the Resend account. Verify a domain in Resend
  // and set CONTACT_FROM_EMAIL (e.g. "Portfolio <hello@yourdomain.com>") to lift that.
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const resend = new Resend(apiKey);
  const topic = projectType ? ` · ${projectType}` : "";

  // Resend's SDK does not throw on API errors — it returns { error }.
  const { error } = await resend.emails.send({
    from,
    to,
    reply_to: email,
    subject: `Portfolio: new message from ${name}${topic}`,
    text: `From: ${name} <${email}>\nProject type: ${projectType ?? "—"}\n\n${message}`,
    html: `
      <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#15120E">
        <p style="margin:0 0 4px"><strong>${escape(name)}</strong> &lt;${escape(email)}&gt;</p>
        <p style="margin:0 0 16px;color:#5A544A">Project type: ${escape(projectType ?? "—")}</p>
        <p style="white-space:pre-wrap;margin:0">${escape(message)}</p>
      </div>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "The email service rejected the message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
