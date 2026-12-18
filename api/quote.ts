import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import {
  parseQuote,
  studioInbox,
  fromAddress,
  clientIp,
  studioEmailHtml,
  customerEmailHtml,
} from "./_lib.js";

const MAX_PER_HOUR = 8;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const progress = { stage: "start" };
  try {
    return await handle(req, res, progress);
  } catch (err) {
    console.error(`Quote failed at "${progress.stage}":`, err);
    return res.status(500).json({
      error: "Could not submit. Please email lvisualweb.studio@gmail.com · 提交失败，请发邮件联系。",
      stage: progress.stage,
      detail: err instanceof Error ? err.message : String(err),
    });
  }
}

async function handle(req: VercelRequest, res: VercelResponse, progress: { stage: string }) {
  if (req.method !== "POST") return res.status(405).end("Method Not Allowed");

  let body: unknown;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }

  const parsed = parseQuote(body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });

  const studioTo = studioInbox();
  if (!studioTo) {
    return res.status(500).json({ error: "STUDIO_EMAIL is not configured" });
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ error: "RESEND_API_KEY is not configured" });
  }

  /* Simple in-memory rate limit is not durable on serverless — use Resend alone.
   * Soft check via header fingerprint logged only. */
  const ip = clientIp(req);
  console.log(`quote submit ip=${ip} email=${parsed.data.email}`);

  progress.stage = "send studio email";
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = fromAddress();
  const studioMsg = studioEmailHtml(parsed.data);

  const studioResult = await resend.emails.send({
    from,
    to: studioTo,
    replyTo: parsed.data.email,
    subject: studioMsg.subject,
    html: studioMsg.html,
    text: studioMsg.text,
  });
  if (studioResult.error) {
    console.error("Resend studio email failed:", studioResult.error);
    return res.status(502).json({
      error: "Failed to notify studio",
      detail: studioResult.error.message,
    });
  }

  progress.stage = "send customer email";
  const customerMsg = customerEmailHtml(parsed.data);
  const customerResult = await resend.emails.send({
    from,
    to: parsed.data.email,
    replyTo: studioTo,
    subject: customerMsg.subject,
    html: customerMsg.html,
    text: customerMsg.text,
  });
  if (customerResult.error) {
    // Studio already got the lead — don't fail the request.
    console.error("Resend customer email failed:", customerResult.error);
  }

  void MAX_PER_HOUR; // reserved for Upstash limiter later
  return res.status(200).json({ ok: true });
}
