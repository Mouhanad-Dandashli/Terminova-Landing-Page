import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { escapeHtml, sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { name, email, message, companyWebsite } = parsed.data;

  // Honeypot tripped — pretend success, drop silently.
  if (companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  await sendTelegramMessage(
    [
      "<b>New Terminova inquiry</b>",
      `<b>Name:</b> ${escapeHtml(name)}`,
      `<b>Email:</b> ${escapeHtml(email)}`,
      `<b>Message:</b>\n${escapeHtml(message)}`,
    ].join("\n"),
  );

  // Always succeed for the visitor; delivery problems are logged server-side.
  return NextResponse.json({ ok: true });
}
