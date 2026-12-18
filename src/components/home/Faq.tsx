import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { faqs } from "../../data/home";
import { Bilingual } from "../ui/Bilingual";
import { useLang } from "../../i18n/lang";

export function Faq() {
  const { t, to, lang } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  const zhCls = lang === "zh" ? "font-zh" : "";
  const preview = faqs.slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: t(f.q.en, f.q.zh),
      acceptedAnswer: { "@type": "Answer", text: t(f.a.en, f.a.zh) },
    })),
  };

  return (
    <section id="faq" className="section-pad border-t border-white/10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-container grid lg:grid-cols-[1fr_1.6fr] gap-6 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="label-mono mb-4">FAQ</p>
          <Bilingual
            as="h2"
            en="Common questions"
            zh="客户常问的问题"
            enClassName="text-display-md headline h2-tint-violet"
          />
        </motion.div>
        <div>
          <ul className="space-y-3 list-none m-0 p-0">
            {preview.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q.en} className="beam-stat rounded-xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <span className={`font-semibold text-ink ${zhCls}`}>{t(f.q.en, f.q.zh)}</span>
                    <Plus className={`w-5 h-5 text-accent shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                  </button>
                  {isOpen && (
                    <p className={`px-5 pb-5 sm:px-6 sm:pb-6 text-ink-muted leading-relaxed ${zhCls}`}>{t(f.a.en, f.a.zh)}</p>
                  )}
                </li>
              );
            })}
          </ul>
          <Link to={to("/faq")} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            {t("See all FAQs", "查看全部问答")}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
