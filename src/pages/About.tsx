import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { aboutFacts, aboutHero, aboutNotOffered, aboutPoints } from "../data/aboutContent";
import { brand } from "../data/content";
import { ContactForm } from "../components/ContactForm";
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

        <section aria-labelledby="facts" className="mt-12 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 id="facts" className={`label-mono ${zhCls}`}>{t("At a glance", "一览")}</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
            {aboutFacts().map((f) => (
              <div key={f.label.en} className="contents">
                <dt className={`text-sm text-ink-faint ${zhCls}`}>{t(f.label.en, f.label.zh)}</dt>
                <dd className={`m-0 -mt-3 sm:mt-0 text-ink ${zhCls}`}>{t(f.value.en, f.value.zh)}</dd>
              </div>
            ))}
          </dl>
        </section>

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

        <section className="mt-16 rounded-2xl border border-white/12 p-6 sm:p-10 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <div>
            <h2 className={`headline text-2xl ${zhCls}`}>{th("Talk to the studio", "联系工作室")}</h2>
            <p className={`mt-3 text-ink-muted leading-relaxed ${zhCls}`}>
              {t(
                "Send a message and we’ll reply within one business day. Want a price straight away? Use the instant quote.",
                "留言后我们一个工作日内回复。想马上看价格？用即时报价。",
              )}
            </p>
            <p className="mt-4 text-sm text-ink-faint select-all">{brand.email}</p>
            <Link to={to("/quote")} className="btn-outline mt-6">
              {t("Get an instant quote", "即时报价")}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
