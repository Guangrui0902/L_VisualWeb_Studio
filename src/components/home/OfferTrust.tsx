import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { offerBar, trust } from "../../data/home";
import { PROMO } from "../../data/promo";
import { useLang } from "../../i18n/lang";

/** Deal strip + trust numbers, sits right under the hero. */
export function OfferTrust() {
  const { t, th, to, lang } = useLang();
  const offer = offerBar();
  const zhCls = lang === "zh" ? "font-zh" : "";
  return (
    <section className="py-6 sm:py-10 border-t border-white/[0.06]">
      <div className="page-container">
        {offer && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-2xl border border-amber-400/50 bg-gradient-to-br from-amber-400/[0.14] via-studio-card/80 to-accent/[0.08] px-5 py-5 sm:px-8 sm:py-6 mb-6 shadow-[0_0_40px_rgba(251,191,36,0.12)]"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" aria-hidden />
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 label-mono text-amber-200/90 mb-2">
                  <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
                  {t(PROMO.nameEn, PROMO.nameZh)}
                </p>
                <p className={`headline text-xl sm:text-2xl text-ink leading-snug ${zhCls}`}>
                  {th(
                    `$${PROMO.off} off every website package`,
                    `每个建站套餐立减 $${PROMO.off}`,
                  )}
                </p>
                <p className={`mt-1.5 text-sm text-amber-100/80 ${zhCls}`}>
                  {t(`Until ${PROMO.endsLabelEn} · then list price returns`, `截止 ${PROMO.endsLabelZh} · 之后恢复标准价`)}
                </p>
              </div>
              <Link to={to("/quote")} className="btn-pricing !py-3 !px-6 shrink-0 justify-center">
                <span className="btn-pricing-shine" aria-hidden />
                {t("Claim on quote", "去报价页立减")}
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </Link>
            </div>
          </motion.div>
        )}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 list-none m-0 p-0">
          {trust.map((s, i) => (
            <motion.li
              key={s.value.en}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="beam-stat rounded-xl px-3 py-3.5 sm:px-4 sm:py-5 text-center"
            >
              <p className={`headline text-2xl sm:text-3xl gradient-text ${zhCls}`}>{th(s.value.en, s.value.zh)}</p>
              <p className={`text-xs sm:text-sm text-ink-muted mt-2 leading-snug ${zhCls}`}>{th(s.label.en, s.label.zh)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
