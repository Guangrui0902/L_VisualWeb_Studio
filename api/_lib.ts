import type { VercelRequest } from "@vercel/node";

export type QuotePayload = {
  name: string;
  business: string;
  email: string;
  phone: string;
  notes: string;
  website: string;
  care: string;
  seo: string;
  ads: string;
  photo: string;
  booking: string;
  bilingual: string;
  rush: string;
  chat: string;
  oneOff: number;
  monthly: number;
  lines: string[];
  lang: string;
};

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);
}

function num(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
}

export function parseQuote(body: unknown): { ok: true; data: QuotePayload } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;

  const name = clean(b.name, 80);
  const email = clean(b.email, 120).toLowerCase();
  const phone = clean(b.phone, 40);
  if (!name) return { ok: false, error: "Name is required. · 请填写姓名。" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "A valid email is required. · 请填写有效邮箱。" };
  }
  if (!phone) return { ok: false, error: "Phone is required. · 请填写电话。" };

  const lines = Array.isArray(b.lines)
    ? b.lines.filter((x): x is string => typeof x === "string").map((x) => clean(x, 200)).slice(0, 20)
    : [];

  return {
    ok: true,
    data: {
      name,
      business: clean(b.business, 120),
      email,
      phone,
      notes: cleanText(b.notes, 2000),
      website: clean(b.website, 40),
      care: clean(b.care, 40),
      seo: clean(b.seo, 40),
      ads: clean(b.ads, 40),
      photo: clean(b.photo, 40),
      booking: clean(b.booking, 40),
      bilingual: clean(b.bilingual, 40),
      rush: clean(b.rush, 40),
      chat: clean(b.chat, 40),
      oneOff: num(b.oneOff),
      monthly: num(b.monthly),
      lines,
      lang: clean(b.lang, 8) || "en",
    },
  };
}

export function studioInbox(): string | undefined {
  return process.env.STUDIO_EMAIL?.trim() || process.env.RESTAURANT_EMAIL?.trim() || undefined;
}

export function fromAddress(): string {
  const configured = process.env.FROM_EMAIL ?? "";
  const address =
    (/<([^<>]+)>/.exec(configured)?.[1] ?? configured).trim() || "onboarding@resend.dev";
  return `L VisualWeb Studio <${address}>`;
}

export function clientIp(req: VercelRequest): string {
  return String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() || "unknown";
}

export function studioEmailHtml(data: QuotePayload): { subject: string; html: string; text: string } {
  const subject = `New quote · ${data.business || data.name} · $${data.oneOff} + $${data.monthly}/mo`;
  const lines = data.lines.length
    ? data.lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")
    : "<li>(no packages selected)</li>";
  const html = `
    <h2>New quote request</h2>
    <p><strong>${escapeHtml(data.name)}</strong>${data.business ? ` · ${escapeHtml(data.business)}` : ""}</p>
    <p>Email: <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a><br/>
       Phone / WhatsApp: ${escapeHtml(data.phone)}</p>
    <p><strong>Estimate:</strong> $${data.oneOff.toLocaleString("en-AU")} one-off
       · $${data.monthly.toLocaleString("en-AU")}/mo</p>
    <ul>${lines}</ul>
    <p><strong>Notes:</strong><br/>${escapeHtml(data.notes || "—").replace(/\n/g, "<br/>")}</p>
    <p style="color:#888;font-size:12px">Lang: ${escapeHtml(data.lang)} ·
      website=${escapeHtml(data.website)} care=${escapeHtml(data.care)} seo=${escapeHtml(data.seo)}
      ads=${escapeHtml(data.ads)} photo=${escapeHtml(data.photo)} booking=${escapeHtml(data.booking)}
      bilingual=${escapeHtml(data.bilingual)} rush=${escapeHtml(data.rush)} chat=${escapeHtml(data.chat)}</p>
  `;
  const text = [
    `New quote from ${data.name}${data.business ? ` (${data.business})` : ""}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Estimate: $${data.oneOff} one-off · $${data.monthly}/mo`,
    "",
    ...data.lines.map((l) => `- ${l}`),
    "",
    `Notes: ${data.notes || "—"}`,
  ].join("\n");
  return { subject, html, text };
}

export function customerEmailHtml(data: QuotePayload): { subject: string; html: string; text: string } {
  const zh = data.lang === "zh";
  const subject = zh
    ? "我们已收到您的报价需求 · L 视觉网络工作室"
    : "We received your quote request · L VisualWeb Studio";
  const estimate = `$${data.oneOff.toLocaleString("en-AU")}`;
  const monthly = `$${data.monthly.toLocaleString("en-AU")}`;
  const lineItems = data.lines.length
    ? `<ul>${data.lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`
    : "";
  const html = zh
    ? `<p>您好 ${escapeHtml(data.name)}，</p>
       <p>谢谢您提交报价需求。这封邮件是自动确认：我们已经收到您的信息。</p>
       <p>我们会在 <strong>一个工作日</strong> 内用邮件或电话回复，并给出书面一口价。</p>
       <p>您勾选的内容预估：一次性 <strong>${estimate}</strong>
          · 月费 <strong>${monthly}/月</strong>（最终以书面确认为准）。</p>
       ${lineItems}
       <p>请把 <strong>lvisualweb.studio@gmail.com</strong> 加到通讯录，以免回复进垃圾箱。</p>
       <p>有急事可直接回此邮件，或加微信 gary0092（请备注店名）。</p>
       <p>L 视觉网络工作室</p>`
    : `<p>Hi ${escapeHtml(data.name)},</p>
       <p>Thanks for your enquiry — this is an automatic confirmation that we’ve received it.</p>
       <p>Someone from the studio will reply by email or WhatsApp within
          <strong>one business day</strong> with a fixed price in writing.</p>
       <p>Your selections estimate: <strong>${estimate}</strong> one-off
          · <strong>${monthly}/mo</strong> (confirmed in writing).</p>
       ${lineItems}
       <p>So our reply doesn’t go missing, add <strong>lvisualweb.studio@gmail.com</strong> to your contacts.</p>
       <p>Prefer WhatsApp? Message us on the number you left and we’ll reply there — or just reply to this email.</p>
       <p>L VisualWeb Studio</p>`;
  const text = zh
    ? `您好 ${data.name}，我们已收到您的报价需求，一个工作日内回复。预估 ${estimate} + ${monthly}/月。请把 lvisualweb.studio@gmail.com 加到通讯录。`
    : `Hi ${data.name}, we received your quote. We’ll reply within one business day. Estimate ${estimate} + ${monthly}/mo. Add lvisualweb.studio@gmail.com to your contacts.`;
  return { subject, html, text };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
