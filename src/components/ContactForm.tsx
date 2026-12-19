import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { brand } from "../data/content";
import { useLang } from "../i18n/lang";

/** Ids must match TOPICS in api/_lib.ts. */
const TOPICS = [
  { id: "website", en: "New website", zh: "新网站" },
  { id: "redesign", en: "Redesign my site", zh: "改版现有网站" },
  { id: "seo", en: "Google Maps & SEO", zh: "谷歌地图与 SEO" },
  { id: "ads", en: "Google Ads", zh: "谷歌广告" },
  { id: "unsure", en: "Not sure yet", zh: "还不确定" },
];

const inputCls =
  "w-full rounded-2xl border border-white/12 bg-studio-card/80 px-4 py-3.5 text-base text-ink outline-none focus:border-accent/45 transition-colors placeholder:text-ink-faint";

export function ContactForm() {
  const { t, to, lang } = useLang();
  const { pathname } = useLocation();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const toggle = (id: string) => setTopics((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!topics.length && (f.message ?? "").trim().length < 5) {
      setStatus("error");
      setError(t("Pick what you need, or write a line about it.", "请选择需求类型，或简单写一句需求。"));
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, type: "contact", topics, lang, page: pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error || t(`Could not send. Please email ${brand.email}`, `发送失败，请发邮件到 ${brand.email}`));
        return;
      }
      setSentTo(f.email);
      setStatus("done");
      setTopics([]);
      form.reset();
    } catch {
      setStatus("error");
      setError(t(`Network error. Please email ${brand.email}`, `网络错误，请发邮件到 ${brand.email}`));
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 sm:p-8">
        <CheckCircle2 className="w-8 h-8 text-accent" />
        <p className={`mt-4 headline text-xl ${zhCls}`}>{t("Message sent — thank you!", "已提交，谢谢！")}</p>
        <p className={`mt-2 text-ink-muted leading-relaxed ${zhCls}`}>
          {t(
            `We’ll reply within one business day. A confirmation is on its way to ${sentTo}.`,
            `我们会在一个工作日内回复。确认邮件已发送到 ${sentTo}。`,
          )}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-5 text-sm text-accent hover:underline">
          {t("Send another message", "再发一条")}
        </button>
      </div>
    );
  }

  const label = (en: string, zh: string, optional = false) => (
    <span className={`block mb-1.5 text-sm text-ink-muted ${zhCls}`}>
      {t(en, zh)}
      {optional && <span className="text-ink-faint"> · {t("optional", "选填")}</span>}
    </span>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <p className={`sm:col-span-2 rounded-2xl border border-accent/20 bg-accent/[0.05] px-4 py-3 text-sm text-ink-muted ${zhCls}`}>
        {t("Want a price right now? ", "想马上看价格？")}
        <Link to={to("/quote")} className="font-semibold text-accent hover:underline">
          {t("Use the instant quote →", "用即时报价 →")}
        </Link>
      </p>

      <fieldset className="sm:col-span-2 m-0 p-0 border-0">
        <legend className={`mb-2 text-sm text-ink-muted ${zhCls}`}>{t("What do you need?", "想做什么？")}</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((tp) => {
            const on = topics.includes(tp.id);
            return (
              <button
                key={tp.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(tp.id)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${zhCls} ${
                  on
                    ? "border-accent/60 bg-accent/15 text-ink"
                    : "border-white/12 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-ink"
                }`}
              >
                {t(tp.en, tp.zh)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label>
        {label("Name", "姓名")}
        <input name="name" className={inputCls} required autoComplete="name" maxLength={80} />
      </label>
      <label>
        {label("Email", "邮箱")}
        <input name="email" type="email" className={inputCls} required autoComplete="email" maxLength={120} />
      </label>
      <label>
        {label("Phone / WhatsApp", "电话 / 微信", true)}
        <input name="phone" className={inputCls} autoComplete="tel" maxLength={40} />
      </label>
      <label>
        {label("Business", "店名 / 行业", true)}
        <input name="business" className={inputCls} autoComplete="organization" maxLength={120} />
      </label>
      <label className="sm:col-span-2">
        {label("Anything else we should know?", "补充说明", topics.length > 0)}
        <textarea
          name="message"
          className={`${inputCls} min-h-[110px] resize-y`}
          maxLength={3000}
          placeholder={t(
            "e.g. A new website for my cleaning business, plus Google Maps",
            "例如：给清洁公司做个新网站，顺便做谷歌地图",
          )}
        />
      </label>
      <input name="trap" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-glow group disabled:opacity-70">
          {status === "sending" ? (
            <Loader2 className="w-5 h-5 relative z-10 animate-spin" />
          ) : null}
          {status === "sending" ? t("Sending…", "提交中…") : t("Send message", "提交")}
          {status !== "sending" && (
            <ArrowUpRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </button>
        <p className={`text-sm text-ink-faint ${zhCls}`}>
          {t("Reply within one business day · copy sent to your inbox", "一个工作日内回复 · 副本同步发到您的邮箱")}
        </p>
      </div>
      {status === "error" && (
        <p role="alert" className={`sm:col-span-2 text-sm text-red-300 ${zhCls}`}>
          {error}
        </p>
      )}
    </form>
  );
}
