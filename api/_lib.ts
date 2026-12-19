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
  const subject = `【报价】${data.business || data.name} · $${data.oneOff} + $${data.monthly}/mo`;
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

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  business: string;
  message: string;
  lang: string;
  page: string;
  topics: string[];
};

/** `trap` is a hidden field real visitors never fill — bots do. */
export function parseContact(
  body: unknown,
): { ok: true; data: ContactPayload } | { ok: false; error: string } | { ok: "spam" } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;
  if (clean(b.trap, 200)) return { ok: "spam" };

  const name = clean(b.name, 80);
  const email = clean(b.email, 120).toLowerCase();
  const message = cleanText(b.message, 3000);
  if (!name) return { ok: false, error: "Name is required. · 请填写姓名。" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "A valid email is required. · 请填写有效邮箱。" };
  }
  const hasTopics = Array.isArray(b.topics) && b.topics.length > 0;
  if (message.length < 5 && !hasTopics) {
    return { ok: false, error: "Pick what you need or write a line about it. · 请选择需求类型或简单描述。" };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      message,
      phone: clean(b.phone, 40),
      business: clean(b.business, 120),
      lang: clean(b.lang, 8) === "zh" ? "zh" : "en",
      page: clean(b.page, 120),
      topics: Array.isArray(b.topics)
        ? b.topics.map((x) => clean(x, 40)).filter(Boolean).slice(0, 6)
        : [],
    },
  };
}

/** Ids the contact form sends; labels used in emails. */
const TOPICS: Record<string, { en: string; zh: string }> = {
  website: { en: "New website", zh: "新网站" },
  redesign: { en: "Redesign my site", zh: "改版现有网站" },
  seo: { en: "Google Maps & SEO", zh: "谷歌地图与 SEO" },
  ads: { en: "Google Ads", zh: "谷歌广告" },
  unsure: { en: "Not sure yet", zh: "还不确定" },
};

const topicLabels = (d: ContactPayload, lang: "en" | "zh") =>
  d.topics.map((id) => TOPICS[id]?.[lang]).filter(Boolean) as string[];

export function contactStudioEmail(d: ContactPayload): { subject: string; html: string; text: string } {
  const topics = topicLabels(d, "zh");
  const subject = `【咨询】${topics.length ? `${topics.join(" / ")} · ` : ""}${d.business || d.name}`;
  const html = `
    <h2>新咨询 · New enquiry</h2>
    <p><strong>${escapeHtml(d.name)}</strong>${d.business ? ` · ${escapeHtml(d.business)}` : ""}</p>
    <p>Email: <a href="mailto:${escapeHtml(d.email)}">${escapeHtml(d.email)}</a><br/>
       Phone / WhatsApp: ${escapeHtml(d.phone || "—")}</p>
    <p><strong>需求类型：</strong>${escapeHtml(topics.join(" / ") || "—")}</p>
    <p><strong>留言：</strong><br/>${escapeHtml(d.message || "—").replace(/\n/g, "<br/>")}</p>
    <p style="color:#888;font-size:12px">Lang: ${escapeHtml(d.lang)} · Page: ${escapeHtml(d.page || "—")}<br/>
       直接回复这封邮件即可回给客户。</p>
  `;
  const text = [
    `新咨询：${d.name}${d.business ? ` (${d.business})` : ""}`,
    `Email: ${d.email}`,
    `Phone / WhatsApp: ${d.phone || "—"}`,
    `需求类型：${topics.join(" / ") || "—"}`,
    "",
    d.message || "—",
    "",
    `Lang: ${d.lang} · Page: ${d.page || "—"}`,
  ].join("\n");
  return { subject, html, text };
}

export function contactCustomerEmail(d: ContactPayload): { subject: string; html: string; text: string } {
  const topics = topicLabels(d, d.lang === "zh" ? "zh" : "en");
  const body = [topics.join(" / "), d.message].filter(Boolean).join("\n\n");
  const quoted = escapeHtml(body).replace(/\n/g, "<br/>");
  d = { ...d, message: body };
  if (d.lang === "zh") {
    return {
      subject: "我们已收到您的留言 · L 视觉网络工作室",
      html: `<p>您好 ${escapeHtml(d.name)}，</p>
        <p>谢谢联系我们！这封是自动确认邮件：您的留言我们已经收到。</p>
        <p>我们会在 <strong>一个工作日内</strong> 通过邮件${d.phone ? "或电话" : ""}回复您。</p>
        <p style="border-left:3px solid #22d3ee;padding-left:12px;color:#555">${quoted}</p>
        <p>请把 <strong>lvisualweb.studio@gmail.com</strong> 加入通讯录，以免回复进入垃圾箱。有补充可以直接回复这封邮件，或加微信 gary0092（请备注店名）。</p>
        <p>L 视觉网络工作室<br/><a href="https://www.lvisualweb.com/zh">www.lvisualweb.com</a></p>`,
      text: `您好 ${d.name}，我们已收到您的留言，一个工作日内回复。\n\n您的留言：\n${d.message}\n\n有补充可直接回复本邮件。\nL 视觉网络工作室 · www.lvisualweb.com`,
    };
  }
  return {
    subject: "We received your message · L VisualWeb Studio",
    html: `<p>Hi ${escapeHtml(d.name)},</p>
      <p>Thanks for getting in touch — this is an automatic confirmation that your message reached us.</p>
      <p>We’ll reply by email${d.phone ? " or WhatsApp" : ""} within <strong>one business day</strong>.</p>
      <p style="border-left:3px solid #22d3ee;padding-left:12px;color:#555">${quoted}</p>
      <p>So our reply doesn’t go missing, add <strong>lvisualweb.studio@gmail.com</strong> to your contacts. Anything to add? Just reply to this email.</p>
      <p>L VisualWeb Studio<br/><a href="https://www.lvisualweb.com">www.lvisualweb.com</a></p>`,
    text: `Hi ${d.name}, we received your message and will reply within one business day.\n\nYour message:\n${d.message}\n\nAnything to add? Just reply to this email.\nL VisualWeb Studio · www.lvisualweb.com`,
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
