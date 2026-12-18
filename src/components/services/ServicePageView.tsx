import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { ServicePage } from "../../data/servicesContent";
import { serviceNav } from "../../data/servicesContent";
import { useLang } from "../../i18n/lang";

export function ServicePageView({ page }: { page: ServicePage }) {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const quoteTo = page.quoteHint ? `/quote?${page.quoteHint}` : "/quote";

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-screen">
      <div className="page-container">
        <Link to={to("/services")} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition mb-10">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          {t("All services", "全部服务")}
        </Link>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="label-mono mb-4">{t(page.eyebrow.en, page.eyebrow.zh)}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-cyan ${zhCls}`}>{th(page.title.en, page.title.zh)}</h1>
          <p className={`mt-5 text-body-lg text-ink-muted leading-relaxed ${zhCls}`}>{th(page.intro.en, page.intro.zh)}</p>
          <div className="mt-6 flex items-baseline gap-3 flex-wrap">
            <span className={`headline text-2xl sm:text-3xl gradient-text ${zhCls}`}>{th(page.price.en, page.price.zh)}</span>
            {page.was && <span className="text-sm text-ink-faint line-through">{page.was}</span>}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to(quoteTo)} className="btn-glow group">
              {t("Get a fixed price", "拿一口价")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
            <Link to={to("/pricing")} className="btn-outline">
              {t("See full pricing", "查看完整价格")}
            </Link>
          </div>
        </motion.div>

        <nav className="mt-12 flex flex-wrap gap-2" aria-label={t("Services", "服务")}>
          {serviceNav.map((s) => {
            const active = s.slug === page.slug;
            return (
              <Link
                key={s.slug}
                to={to(`/services/${s.slug}`)}
                className={`text-sm px-3.5 py-2 rounded-full border transition ${
                  active ? "border-accent/50 bg-accent/10 text-accent" : "border-white/10 text-ink-muted hover:border-white/25"
                }`}
              >
                {t(s.label.en, s.label.zh)}
              </Link>
            );
          })}
        </nav>

        <section className="mt-16 sm:mt-20 border-t border-white/[0.08] pt-12">
          <h2 className={`headline text-2xl sm:text-3xl tracking-tight h2-tint-violet max-w-2xl ${zhCls}`}>
            {th("What this does for your business", "这对您的生意有什么用")}
          </h2>
          <ul className="mt-8 grid sm:grid-cols-2 gap-4 list-none m-0 p-0">
            {page.outcomes.map((o) => (
              <li key={o.title.en} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className={`headline text-lg ${zhCls}`}>{th(o.title.en, o.title.zh)}</h3>
                <p className={`mt-2 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(o.desc.en, o.desc.zh)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 sm:mt-20 border-t border-white/[0.08] pt-12">
          <h2 className={`headline text-2xl sm:text-3xl tracking-tight h2-tint-cyan ${zhCls}`}>{th("How it works", "怎么做")}</h2>
          <ol className="mt-8 grid sm:grid-cols-2 gap-4 list-none m-0 p-0">
            {page.process.map((step) => (
              <li key={step.title.en} className="rounded-2xl border border-white/10 p-6">
                <h3 className={`headline text-lg text-accent ${zhCls}`}>{th(step.title.en, step.title.zh)}</h3>
                <p className={`mt-2 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(step.desc.en, step.desc.zh)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 sm:mt-20 border-t border-white/[0.08] pt-12">
          <h2 className={`headline text-2xl sm:text-3xl tracking-tight h2-tint-hot ${zhCls}`}>{th("What’s included", "包含什么")}</h2>
          <ul className="mt-8 space-y-3 list-none m-0 p-0 max-w-2xl">
            {page.includes.map((item) => (
              <li key={item.en} className={`flex items-start gap-3 text-ink-muted ${zhCls}`}>
                <Check className="w-4 h-4 text-accent shrink-0 mt-1" strokeWidth={2.5} />
                <span className="leading-snug">{t(item.en, item.zh)}</span>
              </li>
            ))}
          </ul>
        </section>

        {page.faqs.length > 0 && (
          <section className="mt-16 sm:mt-20 border-t border-white/[0.08] pt-12 max-w-3xl">
            <h2 className={`headline text-2xl sm:text-3xl tracking-tight h2-tint-pink ${zhCls}`}>{th("FAQ", "常见问题")}</h2>
            <div className="mt-8 space-y-4">
              {page.faqs.map((f) => (
                <div key={f.q.en} className="rounded-2xl border border-white/10 p-5 sm:p-6">
                  <h3 className={`headline text-base sm:text-lg ${zhCls}`}>{th(f.q.en, f.q.zh)}</h3>
                  <p className={`mt-2 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(f.a.en, f.a.zh)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-16 rounded-2xl border border-white/12 bg-white/[0.03] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className={`headline text-xl sm:text-2xl ${zhCls}`}>{th("Ready for a fixed price?", "准备拿一口价？")}</h2>
            <p className={`mt-2 text-ink-muted ${zhCls}`}>
              {th("No obligation. We’ll reply within one business day.", "不强制签约。一个工作日内回复。")}
            </p>
          </div>
          <Link to={to(quoteTo)} className="btn-glow shrink-0">
            {t("Configure quote", "配置报价")}
            <ArrowUpRight className="w-5 h-5 relative z-10" />
          </Link>
        </div>
      </div>
    </div>
  );
}
