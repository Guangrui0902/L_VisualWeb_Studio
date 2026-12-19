import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import { clientIp, contactCustomerEmail, contactStudioEmail, fromAddress, parseContact, studioInbox } from "./_lib.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end("Method Not Allowed");

  let body: unknown;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }

  const parsed = parseContact(body);
  if (parsed.ok === "spam") return res.status(200).json({ ok: true });
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });

  const studioTo = studioInbox();
  if (!studioTo || !process.env.RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY or STUDIO_EMAIL missing");
    return res.status(500).json({ error: "Email is not configured yet. Please email lvisualweb.studio@gmail.com · 邮件服务未配置，请直接发邮件。" });
  }

  const d = parsed.data;
  console.log(`contact submit ip=${clientIp(req)} email=${d.email}`);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const from = fromAddress();

    const studioMsg = contactStudioEmail(d);
    const studio = await resend.emails.send({ from, to: studioTo, replyTo: d.email, ...studioMsg });
    if (studio.error) {
      console.error("Resend studio email failed:", studio.error);
      return res.status(502).json({ error: "Could not send. Please email lvisualweb.studio@gmail.com · 发送失败，请直接发邮件。" });
    }

    const customer = await resend.emails.send({ from, to: d.email, replyTo: studioTo, ...contactCustomerEmail(d) });
    // The studio already has the lead, so a failed confirmation doesn't fail the request.
    if (customer.error) console.error("Resend customer email failed:", customer.error);

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact failed:", err);
    return res.status(500).json({ error: "Could not send. Please email lvisualweb.studio@gmail.com · 发送失败，请直接发邮件。" });
  }
}
