import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { brand, hero } from "../data/content";
import { offerBar } from "../data/home";
import { useLang } from "../i18n/lang";
import { HeroDevices } from "./HeroDevices";
import { scrollToSection } from "./ScrollToTop";

/**
 * First viewport: brand + headline + line + CTA on the left;
 * larger device stack on the right with designed client-site screens.
 */
export function Hero() {
  const { t, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const offer = offerBar();

  return (
    <section className="relative flex flex-col justify-center overflow-hidden min-h-[100svh] pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 18% 42%, rgba(2,2,3,0.2) 0%, transparent 55%), linear-gradient(180deg, rgba(2,2,3,0.4) 0%, transparent 30%, transparent 70%, rgba(2,2,3,0.8) 100%)",
        }}
      />

      <div className="page-container relative z-10 w-full items-center grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-10 lg:gap-12 xl:gap-14">
        <div className="relative z-20 min-w-0 pr-4 lg:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={`headline text-[clamp(1.5rem,3.8vw,2.75rem)] tracking-tight leading-none ${zhCls}`}
          >
            <span className="inline-flex items-center gap-3">
              <span className="hero-live-dot" aria-hidden />
              {t(brand.name, brand.nameZh)}
            </span>
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.15, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="hero-rule mt-7 sm:mt-8 origin-left max-w-[10rem]"
          />

          <h1
            className={`mt-7 sm:mt-8 headline tracking-[-0.05em] leading-[0.95] ${
              lang === "zh"
                ? "text-[clamp(2.35rem,5.2vw,4.25rem)] max-w-[7.2em]"
                : "text-display-xl lg:text-[clamp(3rem,5vw,5.25rem)] max-w-[11ch]"
            } ${zhCls}`}
          >
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="block w-fit hero-headline hero-headline-line1 whitespace-nowrap"
            >
              {t(hero.line1, hero.line1Zh)}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="block w-fit mt-1 sm:mt-2 hero-headline hero-headline-line2 whitespace-nowrap"
            >
              {t(hero.line2, hero.line2Zh)}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className={`mt-7 max-w-md text-[17px] sm:text-lg text-ink-muted leading-relaxed ${zhCls}`}
          >
            {t(
              "Found on search, trusted at a glance, easy to contact — for any kind of business site.",
              "搜得到、信得过、联系得上 — 适用于各类商家网站。",
            )}
          </motion.p>

          {offer && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.4 }}
              className={`mt-6 inline-flex max-w-full items-start gap-2.5 rounded-xl border border-amber-400/45 bg-amber-400/[0.08] px-3.5 py-2.5 text-sm text-amber-100 ${zhCls}`}
            >
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" aria-hidden />
              <span className="font-semibold leading-snug">{t(offer.en, offer.zh)}</span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <Link to={to("/quote")} className="btn-pricing group">
              <span className="btn-pricing-shine" aria-hidden />
              {t("Get instant pricing", "即时报价")}
              <ArrowUpRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#showcase"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("showcase");
              }}
              className="text-sm font-semibold text-ink-muted hover:text-accent transition inline-flex items-center gap-1.5"
            >
              {t("See our work", "查看案例")}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        <div className="relative z-0 hidden min-w-0 lg:block pb-14 pl-2 overflow-visible">
          <HeroDevices />
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-ink-faint pointer-events-none z-10">
        <span className="label-mono text-[10px]">{t("Scroll", "向下")}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
          <ArrowDown className="w-5 h-5 text-accent/70" strokeWidth={1.5} />
        </motion.div>
      </div>
    </section>
  );
}
