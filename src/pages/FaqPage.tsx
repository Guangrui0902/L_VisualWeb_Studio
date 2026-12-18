import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { faqs } from "../data/home";
import { useLang } from "../i18n/lang";

export function FaqPage() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-screen">
      <div className="page-container max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <p className="label-mono mb-4">{t("FAQ", "常见问题")}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-violet ${zhCls}`}>
            {th("Questions businesses ask before they start", "开工前客户常问的问题")}
          </h1>
          <p className={`mt-5 text-body-lg text-ink-muted ${zhCls}`}>
            {t(
              "Straight answers on price, timing, ownership and what happens after launch.",
              "关于价格、周期、授权和上线后怎么做的直接回答。",
            )}
          </p>
        </motion.div>

        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <div key={f.q.en} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
              <h2 className={`headline text-lg ${zhCls}`}>{th(f.q.en, f.q.zh)}</h2>
              <p className={`mt-3 text-sm sm:text-base text-ink-muted leading-relaxed ${zhCls}`}>{th(f.a.en, f.a.zh)}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to={to("/quote")} className="btn-glow">
            {t("Get a fixed price", "拿一口价")}
            <ArrowUpRight className="w-5 h-5 relative z-10" />
          </Link>
          <Link to={to("/pricing")} className="btn-outline">
            {t("View pricing", "查看价格")}
          </Link>
        </div>
      </div>
    </div>
  );
}
