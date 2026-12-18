import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, SearchCheck } from "lucide-react";
import { useLang } from "../../i18n/lang";

/** Free website & Google check — lead magnet, no fake stats. */
export function HealthCheck() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";

  return (
    <section className="section-pad border-t border-white/10">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/12 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/12 via-transparent to-accent-violet/10 pointer-events-none" />
          <div className="relative p-8 sm:p-12 lg:p-14 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <SearchCheck className="w-8 h-8 text-accent" strokeWidth={1.5} />
                <p className="label-mono mb-0">{t("Free for quote leads", "报价线索免费")}</p>
              </div>
              <h2 className={`text-display-md headline tracking-tight h2-tint-hot ${zhCls}`}>
                {th("Free website & Google check", "免费网站与谷歌检查")}
              </h2>
              <p className={`mt-4 text-body-lg text-ink-muted leading-relaxed ${zhCls}`}>
                {t(
                  "Send your current site (or Maps listing). We’ll tell you what’s blocking calls — structure, mobile, Business Profile, or indexing — before you spend on a rebuild.",
                  "把现有网站或地图链接发来。我们会告诉您卡在结构、手机端、商家档案还是收录，再决定要不要改版。",
                )}
              </p>
            </div>
            <Link to={to("/quote?website=none")} className="btn-glow shrink-0 justify-center">
              {t("Request the check", "申请检查")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
