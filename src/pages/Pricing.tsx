import { useMemo, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  addOnRows,
  adsCards,
  aiChatCards,
  careCards,
  categoryTabs,
  paymentTermsFresh,
  seoCards,
  websiteCards,
  type PriceCard,
} from "../data/pricingCatalog";
import { brand } from "../data/content";
import { offerBar } from "../data/home";
import { useLang } from "../i18n/lang";

/** One pricing card — VisualWeb structure: badge, price, bullets, CTA. Our look. */
function PriceCardView({ card, cta }: { card: PriceCard; cta?: { en: string; zh: string; href: string } }) {
  const { t, th, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const ctaCls = `mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
    card.highlight
      ? "bg-accent text-studio hover:brightness-110"
      : "border border-white/15 text-ink hover:border-accent/50 hover:text-accent"
  } ${zhCls}`;
  return (
    <article
      className={`relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-colors h-full ${
        card.highlight ? "border-gradient ring-1 ring-accent/35" : "border-white/10 bg-white/[0.025]"
      }`}
    >
      {card.badge && (
        <span className="absolute -top-2.5 left-5 px-2.5 py-0.5 rounded-full bg-accent text-studio text-[10px] font-semibold tracking-wide">
          {t(card.badge.en, card.badge.zh)}
        </span>
      )}
      <h3 className={`headline text-xl sm:text-2xl ${zhCls}`}>{th(card.name.en, card.name.zh)}</h3>
      <p className={`mt-2 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(card.tagline.en, card.tagline.zh)}</p>

      <div className="mt-5 flex items-baseline gap-2 flex-wrap">
        <span className={`headline text-4xl sm:text-[2.75rem] leading-none gradient-text ${zhCls}`}>
          {th(card.price.en, card.price.zh)}
        </span>
        {card.was && <span className="text-base text-ink-faint line-through">{card.was}</span>}
      </div>
      {card.note && (
        <p className={`mt-2 text-xs text-accent/90 font-mono leading-snug ${zhCls}`}>{t(card.note.en, card.note.zh)}</p>
      )}

      <ul className="mt-6 space-y-2.5 list-none m-0 p-0 flex-1">
        {card.features.map((f) => (
          <li key={f.en} className="flex items-start gap-2.5 text-sm text-ink-muted">
            <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={2.5} />
            <span className={`leading-snug ${zhCls}`}>{t(f.en, f.zh)}</span>
          </li>
        ))}
      </ul>

      {cta &&
        (cta.href.startsWith("/") ? (
          <Link to={cta.href} className={ctaCls}>
            {t(cta.en, cta.zh)}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        ) : (
          <a href={cta.href} className={ctaCls}>
            {t(cta.en, cta.zh)}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ))}
    </article>
  );
}

function SectionBlock({
  id,
  label,
  title,
  intro,
  children,
  cols = "sm:grid-cols-2 xl:grid-cols-4",
}: {
  id: string;
  label: { en: string; zh: string };
  title: { en: string; zh: string };
  intro: { en: string; zh: string };
  children: ReactNode;
  cols?: string;
}) {
  const { t, th, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  return (
    <section id={id} className="scroll-mt-28 pt-14 sm:pt-16 border-t border-white/[0.08]">
      <p className="label-mono mb-3">{t(label.en, label.zh)}</p>
      <h2 className={`text-display-md headline h2-tint-cyan max-w-3xl ${zhCls}`}>{th(title.en, title.zh)}</h2>
      <p className={`mt-4 max-w-2xl text-ink-muted leading-relaxed ${zhCls}`}>{th(intro.en, intro.zh)}</p>
      <div className={`mt-8 grid gap-4 ${cols}`}>{children}</div>
    </section>
  );
}

export function Pricing() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const offer = offerBar();
  const sites = useMemo(() => websiteCards(), []);
  const care = useMemo(() => careCards(), []);
  const seo = useMemo(() => seoCards(), []);
  const chat = useMemo(() => aiChatCards(), []);
  const ads = useMemo(() => adsCards(), []);
  const addons = useMemo(() => addOnRows(), []);
  const mail = `mailto:${brand.email}`;

  const jumpTabs = categoryTabs.map((tab) => ({
    ...tab,
    href: `#${tab.id}`,
  }));

  const addonGroups = useMemo(() => {
    const map = new Map<string, typeof addons>();
    for (const row of addons) {
      const key = row.group.en;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(row);
    }
    return [...map.entries()];
  }, [addons]);

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-24 min-h-screen">
      <div className="page-container">
        {/* Hero — same job as VisualWeb pricing hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link
            to={to("/")}
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            {t("Back to home", "返回首页")}
          </Link>

          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-ink-muted mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden />
            {t("Fixed-price packages · Month-to-month care · Prices in AUD", "一口价套餐 · 维护按月续费 · 价格单位澳元")}
          </p>

          <p className="label-mono mb-4">{t("Pricing", "价格")}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-cyan max-w-4xl ${zhCls}`}>
            {th("Website, hosting, SEO & ads pricing", "建站、托管、SEO 与广告价格")}
          </h1>
          <p className={`mt-5 max-w-2xl text-body-lg text-ink-muted leading-relaxed ${zhCls}`}>
            {t(
              "Clear fixed prices for websites, care plans, local SEO, AI search and Google Ads — so you know what you pay before we start.",
              "建站、维护、本地 SEO、AI 搜索和谷歌广告，价格写清楚，开工前就知道要付多少。",
            )}
          </p>

          {offer && (
            <div className="beam-stat rounded-xl px-4 py-3 sm:px-5 sm:py-4 mt-6 inline-flex max-w-full">
              <p className={`text-sm sm:text-base font-semibold text-ink ${zhCls}`}>{t(offer.en, offer.zh)}</p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to("/quote")} className="btn-glow group">
              {t("Get your fixed-price quote", "拿一口价报价")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
            <Link to={to("/#showcase")} className="btn-outline">
              {t("See our work", "查看案例")}
            </Link>
          </div>
          <p className={`mt-4 text-sm text-ink-faint ${zhCls}`}>
            {t("Prefer to talk? Email ", "想先聊聊？发邮件到 ")}
            <a href={mail} className="text-accent hover:underline">
              {brand.email}
            </a>
          </p>
        </motion.div>

        {/* Jump nav — anchors, NOT tab panels (VisualWeb pattern) */}
        <nav
          aria-label={t("Jump to section", "跳到分类")}
          className="sticky top-[4.5rem] z-20 -mx-1 px-1 py-3 mt-10 mb-2 backdrop-blur-md bg-studio/80 border-y border-white/[0.06]"
        >
          <ul className="flex gap-2 overflow-x-auto list-none m-0 p-0">
            {jumpTabs.map((tab) => (
              <li key={tab.id} className="shrink-0">
                <a
                  href={tab.href}
                  className={`block rounded-full border border-white/10 px-4 py-2 text-sm text-ink-muted hover:border-accent/50 hover:text-accent transition-colors ${zhCls}`}
                >
                  {t(tab.en, tab.zh)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Websites ── */}
        <SectionBlock
          id="websites"
          label={{ en: "Websites", zh: "建站" }}
          title={{ en: "Website design packages", zh: "建站一口价套餐" }}
          intro={{
            en: "Up to 5 pages in Essential; extra pages from $120 each. Sydney photography is optional under Add-ons.",
            zh: "基础焕新最多 5 页；加页 $120/页起。悉尼实拍在「加购项」里可选，不绑在套餐里。",
          }}
        >
          {sites.map((c) => (
            <PriceCardView
              key={c.id}
              card={c}
              cta={{ en: "Get started", zh: "开始合作", href: String(to(`/quote?website=${c.id}`)) }}
            />
          ))}
        </SectionBlock>

        {/* ── Care ── */}
        <SectionBlock
          id="care"
          label={{ en: "Care & hosting", zh: "托管与维护" }}
          title={{ en: "Care plans after launch", zh: "上线后的维护计划" }}
          intro={{
            en: "Hosting, SSL, backups and content changes. Month-to-month — pay yearly and get 2 months free.",
            zh: "托管、SSL、备份和内容修改。按月续费；年付相当于免 2 个月。",
          }}
        >
          {care.map((c) => {
            const careKey = c.id.replace("care-", "");
            const careQ = ["lite", "plus", "pro"].includes(careKey) ? careKey : "none";
            return (
              <PriceCardView
                key={c.id}
                card={c}
                cta={{
                  en: "Get started",
                  zh: "开始合作",
                  href: String(to(`/quote?care=${careQ}`)),
                }}
              />
            );
          })}
        </SectionBlock>

        {/* ── SEO ── */}
        <SectionBlock
          id="seo"
          label={{ en: "SEO & AI search", zh: "SEO 与 AI 搜索" }}
          title={{ en: "Get found on Google, Maps and AI search", zh: "在谷歌、地图和 AI 搜索里被找到" }}
          intro={{
            en: "Setup gets the foundations in place once. Monthly plans keep Maps, reviews and AI-facing content working.",
            zh: "设置费一次性把基础搭好；月费持续经营地图、评价和面向 AI 的内容。",
          }}
          cols="sm:grid-cols-2"
        >
          {seo.map((c) => {
            const seoMap: Record<string, string> = {
              gbp: "gbp",
              "local-seo": "local",
              "ai-seo": "ai",
              onpage: "onpage",
            };
            return (
              <PriceCardView
                key={c.id}
                card={c}
                cta={{
                  en: "Get started",
                  zh: "开始合作",
                  href: String(to(`/quote?seo=${seoMap[c.id] ?? "none"}`)),
                }}
              />
            );
          })}
        </SectionBlock>

        {/* ── Ads ── */}
        <SectionBlock
          id="ai-chat"
          label={{ en: "AI customer chat", zh: "AI 客服" }}
          title={{ en: "Answer enquiries after hours", zh: "下班也能接住询盘" }}
          intro={{
            en: "Site chat trained on your services and FAQs. Setup once, then a monthly fee to keep it sharp.",
            zh: "按您的服务与常见问题训练的网站对话。一次性搭建，再加月费持续更新。",
          }}
          cols="sm:grid-cols-2"
        >
          {chat.map((c) => (
            <PriceCardView
              key={c.id}
              card={c}
              cta={{
                en: "Get started",
                zh: "开始合作",
                href: String(to("/quote?chat=yes")),
              }}
            />
          ))}
        </SectionBlock>

        <SectionBlock
          id="ads"
          label={{ en: "Google Ads", zh: "谷歌广告" }}
          title={{ en: "Google Ads — flat fee, no % of spend", zh: "谷歌广告 — 固定管理费，不抽成" }}
          intro={{
            en: "We build and manage campaigns for a flat fee. Your ad budget goes to Google.",
            zh: "帮你搭建并管理广告，收固定管理费。广告预算付给谷歌。",
          }}
          cols="sm:grid-cols-2"
        >
          {ads.map((c) => (
            <PriceCardView
              key={c.id}
              card={c}
              cta={{
                en: "Get started",
                zh: "开始合作",
                href: String(to(`/quote?ads=${c.id === "ads-build" ? "setup" : c.id === "ads-mgmt" ? "mgmt" : "none"}`)),
              }}
            />
          ))}
        </SectionBlock>

        {/* ── Add-ons ── */}
        <section id="addons" className="scroll-mt-28 pt-14 sm:pt-16 border-t border-white/[0.08]">
          <p className="label-mono mb-3">{t("Add-ons", "加购项")}</p>
          <h2 className={`text-display-md headline h2-tint-violet max-w-3xl ${zhCls}`}>
            {th("Optional extras", "可选加购")}
          </h2>
          <p className={`mt-4 max-w-2xl text-ink-muted leading-relaxed ${zhCls}`}>
            {t(
              "Photography (Sydney only), booking systems, bilingual toggle, rush preview and more.",
              "悉尼实拍、预约系统、双语切换、加急预览等。",
            )}
          </p>

          <div className="mt-8 glass-panel p-5 sm:p-8 overflow-x-auto">
            <table className="w-full text-left min-w-[560px] text-base">
              <thead>
                <tr className="font-mono text-xs uppercase tracking-widest text-ink-faint border-b border-white/10">
                  <th className="py-3 pr-6">{t("Item", "项目")}</th>
                  <th className="py-3 pr-6">{t("Price", "价格")}</th>
                  <th className="py-3">{t("Notes", "说明")}</th>
                </tr>
              </thead>
              <tbody>
                {addonGroups.flatMap(([groupEn, rows]) => [
                  <tr key={`${groupEn}-head`} className="border-b border-white/10 bg-white/[0.02]">
                    <td colSpan={3} className="py-2.5 pr-6">
                      <span className={`font-mono text-xs uppercase tracking-widest text-accent ${zhCls}`}>
                        {t(rows[0].group.en, rows[0].group.zh)}
                      </span>
                    </td>
                  </tr>,
                  ...rows.map((a) => (
                    <tr key={`${groupEn}-${a.name.en}`} className="border-b border-white/5">
                      <td className={`py-3.5 pr-6 text-ink font-medium ${zhCls}`}>{t(a.name.en, a.name.zh)}</td>
                      <td className={`py-3.5 pr-6 font-semibold text-accent whitespace-nowrap ${zhCls}`}>
                        {t(a.price.en, a.price.zh)}
                      </td>
                      <td className={`py-3.5 text-ink-muted text-sm ${zhCls}`}>{t(a.note.en, a.note.zh)}</td>
                    </tr>
                  )),
                ])}
              </tbody>
            </table>
          </div>
        </section>

        {/* Payment */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-panel border-accent/20 p-6 sm:p-8 mt-14"
        >
          <h2 className={`headline text-2xl h2-tint-hot ${zhCls}`}>{th("Payment & boundaries", "付款与边界")}</h2>
          <ul className="mt-5 space-y-4">
            {paymentTermsFresh.map((term) => (
              <li key={term.en} className="text-base text-ink-muted border-l-2 border-accent/30 pl-4">
                <span className={`text-ink ${zhCls}`}>{t(term.en, term.zh)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to("/quote")} className="btn-glow">
              {t("Open quote form", "打开报价表")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
            <Link to={to("/")} className="btn-outline">
              {t("Back home", "返回首页")}
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
