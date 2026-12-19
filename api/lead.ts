/**
 * One endpoint for every lead: the instant-quote configurator (type "quote")
 * and the short contact form (type "contact"). Each submit sends two emails:
 * the studio gets the lead (reply goes straight to the customer), the customer
 * gets an automatic confirmation.
 */
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import {
  clientIp,
  contactCustomerEmail,
  contactStudioEmail,
  customerEmailHtml,
  fromAddress,
  parseContact,
  parseQuote,
  studioEmailHtml,
  studioInbox,
} from "./_lib.js";

type Mail = { subject: string; html: string; text: string };

const FAIL = "Could not send. Please email lvisualweb.studio@gmail.com · 发送失败，请直接发邮件。";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end("Method Not Allowed");

  let body: unknown;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }
  const type = (body as { type?: unknown } | null)?.type === "quote" ? "quote" : "contact";

  let email: string;
  let studio: Mail;
  let customer: Mail;
  if (type === "quote") {
    const parsed = parseQuote(body);
    if (!parsed.ok) return res.status(400).json({ error: parsed.error });
    email = parsed.data.email;
    studio = studioEmailHtml(parsed.data);
    customer = customerEmailHtml(parsed.data);
  } else {
    const parsed = parseContact(body);
    if (parsed.ok === "spam") return res.status(200).json({ ok: true });
    if (!parsed.ok) return res.status(400).json({ error: parsed.error });
    email = parsed.data.email;
    studio = contactStudioEmail(parsed.data);
    customer = contactCustomerEmail(parsed.data);
  }

  const studioTo = studioInbox();
  if (!studioTo || !process.env.RESEND_API_KEY) {
    console.error("Lead: RESEND_API_KEY or STUDIO_EMAIL missing");
    return res.status(500).json({
      error: "Email is not configured yet. Please email lvisualweb.studio@gmail.com · 邮件服务未配置，请直接发邮件。",
    });
  }

  console.log(`lead type=${type} ip=${clientIp(req)} email=${email}`);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const from = fromAddress();

    const toStudio = await resend.emails.send({ from, to: studioTo, replyTo: email, ...studio });
    if (toStudio.error) {
      console.error("Resend studio email failed:", toStudio.error);
      return res.status(502).json({ error: FAIL });
    }

    const toCustomer = await resend.emails.send({ from, to: email, replyTo: studioTo, ...customer });
    // The studio already has the lead, so a failed confirmation doesn't fail the request.
    if (toCustomer.error) console.error("Resend customer email failed:", toCustomer.error);

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(`Lead (${type}) failed:`, err);
    return res.status(500).json({ error: FAIL });
  }
}
