import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { aboutHero, aboutNotOffered, aboutPoints } from "../data/aboutContent";
import { brand } from "../data/content";
import { useLang } from "../i18n/lang";

export function About() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-screen">
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="label-mono mb-4">{t(aboutHero.eyebrow.en, aboutHero.eyebrow.zh)}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-cyan ${zhCls}`}>{th(aboutHero.title.en, aboutHero.title.zh)}</h1>
          <p className={`mt-5 text-body-lg text-ink-muted leading-relaxed ${zhCls}`}>{th(aboutHero.body.en, aboutHero.body.zh)}</p>
        </motion.div>

        <ul className="mt-14 grid sm:grid-cols-2 gap-4 list-none m-0 p-0">
          {aboutPoints.map((p) => (
            <li key={p.title.en} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
              <h2 className={`headline text-xl ${zhCls}`}>{th(p.title.en, p.title.zh)}</h2>
              <p className={`mt-3 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(p.desc.en, p.desc.zh)}</p>
            </li>
          ))}
        </ul>

        <section className="mt-16 max-w-2xl">
          <h2 className={`headline text-2xl h2-tint-violet ${zhCls}`}>{th("What we don’t pretend to be", "我们不假装的事")}</h2>
          <ul className="mt-6 space-y-3 list-none m-0 p-0">
            {aboutNotOffered.map((item) => (
              <li key={item.en} className={`flex items-start gap-3 text-ink-muted ${zhCls}`}>
                <Check className="w-4 h-4 text-accent shrink-0 mt-1" strokeWidth={2.5} />
                {t(item.en, item.zh)}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 rounded-2xl border border-white/12 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className={`headline text-xl ${zhCls}`}>{th("Talk to the studio", "联系工作室")}</p>
            <p className={`mt-2 text-ink-muted ${zhCls}`}>{brand.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${brand.email}`} className="btn-outline">
              {t("Email us", "发邮件")}
            </a>
            <Link to={to("/quote")} className="btn-glow">
              {t("Get a quote", "拿报价")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
