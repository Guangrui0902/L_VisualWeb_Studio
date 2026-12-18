import { motion } from "framer-motion";
import { industryChips, whyUs } from "../../data/home";
import { Bilingual } from "../ui/Bilingual";
import { useLang } from "../../i18n/lang";

export function Industries() {
  const { t, th, lang } = useLang();
  return (
    <section className="section-pad-compact border-t border-white/10">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <p className="label-mono mb-4">{t("Who we build for", "服务行业")}</p>
          <Bilingual
            as="h2"
            en="Industries we work with."
            zh="我们服务的行业"
            enClassName="text-display-md headline h2-tint-cyan"
          />
          <p className={`mt-4 text-ink-muted ${lang === "zh" ? "font-zh" : ""}`}>
            {th(
              "Not on the list? Ask us, we can probably help.",
              "没有列出来的行业，也可以直接问我们。",
            )}
          </p>
        </motion.div>
        <ul className="flex flex-wrap gap-3 list-none m-0 p-0">
          {industryChips.map((c, i) => (
            <motion.li
              key={c.en}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              className={`beam-stat rounded-full px-4 py-2 text-sm text-ink ${lang === "zh" ? "font-zh" : ""}`}
            >
              {t(c.en, c.zh)}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyUs() {
  const { t, th, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  return (
    <section className="section-pad border-t border-white/10">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 sm:mb-12"
        >
          <p className="label-mono mb-4">{t("Why choose us", "选择我们的理由")}</p>
          <Bilingual
            as="h2"
            en="What you can expect."
            zh="合作中您可以期待的"
            enClassName="text-display-md headline h2-tint-pink"
          />
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-5">
          {whyUs.map((w, i) => (
            <motion.div
              key={w.title.en}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="beam-stat rounded-2xl p-6 sm:p-8 hover:border-accent/25 transition-colors"
            >
              <p className="font-mono text-xs text-accent mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h3 className={`headline text-xl sm:text-2xl ${zhCls}`}>{th(w.title.en, w.title.zh)}</h3>
              <p className={`mt-3 text-ink-muted leading-relaxed ${zhCls}`}>{th(w.desc.en, w.desc.zh)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
