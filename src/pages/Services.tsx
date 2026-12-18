import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getService, serviceNav, servicesHubIntro } from "../data/servicesContent";
import { useLang } from "../i18n/lang";

export function Services() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const intro = servicesHubIntro();

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-screen">
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="label-mono mb-4">{t("Services", "服务")}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-violet ${zhCls}`}>{th(intro.title.en, intro.title.zh)}</h1>
          <p className={`mt-5 text-body-lg text-ink-muted leading-relaxed ${zhCls}`}>{th(intro.body.en, intro.body.zh)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to("/quote")} className="btn-glow">
              {t("Get instant pricing", "即时报价")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
            <Link to={to("/pricing")} className="btn-outline">
              {t("Full pricing", "完整价格")}
            </Link>
          </div>
        </motion.div>

        <ul className="mt-14 sm:mt-16 grid md:grid-cols-2 gap-4 list-none m-0 p-0">
          {serviceNav.map((item, i) => {
            const page = getService(item.slug);
            if (!page) return null;
            return (
              <motion.li
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={to(`/services/${item.slug}`)}
                  className="group block h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 hover:border-accent/35 transition-colors"
                >
                  <p className="font-mono text-[11px] tracking-[0.18em] text-accent/80 mb-3">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className={`headline text-xl sm:text-2xl group-hover:text-accent transition-colors ${zhCls}`}>
                    {th(page.nav.en, page.nav.zh)}
                  </h2>
                  <p className={`mt-3 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(page.intro.en, page.intro.zh)}</p>
                  <p className={`mt-4 font-semibold text-accent ${zhCls}`}>{t(page.price.en, page.price.zh)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-ink-faint group-hover:text-accent transition-colors">
                    {t("Learn more", "了解更多")}
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
