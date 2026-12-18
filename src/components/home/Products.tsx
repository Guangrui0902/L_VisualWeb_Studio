import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Bot, CalendarCheck, Globe, MapPin, Megaphone, ShieldCheck, Sparkles } from "lucide-react";
import { products } from "../../data/home";
import { Bilingual } from "../ui/Bilingual";
import { useLang } from "../../i18n/lang";

const icons = {
  web: Globe,
  care: ShieldCheck,
  map: MapPin,
  ai: Sparkles,
  chat: Bot,
  ads: Megaphone,
  booking: CalendarCheck,
} as const;

const productToService: Record<string, string> = {
  web: "websites",
  care: "care",
  map: "seo",
  ai: "ai-seo",
  chat: "ai-chat",
  ads: "ads",
  booking: "websites",
};

export function Products() {
  const { t, th, to, lang } = useLang();
  const list = products();
  const zhCls = lang === "zh" ? "font-zh" : "";
  return (
    <section id="services" className="section-pad border-t border-white/10">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <p className="label-mono mb-4">{t("What we do", "我们做什么")}</p>
          <Bilingual
            as="h2"
            en={
              <>
                Everything your business needs online.
              </>
            }
            zh={
              <>
                线上需要的服务，
                <br />
                这里都有。
              </>
            }
            enClassName="text-display-lg headline h2-tint-violet"
          />
          <p className={`mt-5 text-body-lg text-ink-muted ${zhCls}`}>
            {th(
              "Website, hosting, search and ads, all from one studio.",
              "网站、托管、搜索优化和广告，都可以在这里一次做完。",
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((p, i) => {
            const Icon = icons[p.icon];
            const href = `/services/${productToService[p.id] ?? "websites"}`;
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className="group border-gradient rounded-2xl p-6 sm:p-8 relative overflow-hidden hover:border-white/20 transition-all duration-500 flex flex-col"
              >
                <Link to={to(href)} className="absolute inset-0 z-20" aria-label={t(p.title.en, p.title.zh)} />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent-violet/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Icon className="w-9 h-9 text-accent relative z-10" strokeWidth={1.5} />
                <span className="absolute top-5 right-6 font-mono text-5xl font-bold text-white/[0.04] group-hover:text-accent/20 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={`headline text-xl sm:text-2xl mt-6 relative z-10 ${zhCls}`}>{th(p.title.en, p.title.zh)}</h3>
                <p className={`mt-3 text-sm sm:text-base text-ink-muted leading-relaxed relative z-10 ${zhCls}`}>{th(p.desc.en, p.desc.zh)}</p>
                <ul className="mt-5 flex flex-wrap gap-2 list-none m-0 p-0 relative z-10">
                  {p.tags.map((tag) => (
                    <li key={tag.en} className={`text-xs px-2.5 py-1 rounded-full border border-white/10 text-ink-muted ${zhCls}`}>
                      {t(tag.en, tag.zh)}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 relative z-10 flex items-baseline justify-between gap-2 flex-wrap">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className={`font-semibold text-accent ${zhCls}`}>{t(p.price.en, p.price.zh)}</span>
                    {p.was && <span className="text-sm text-ink-faint line-through">{p.was}</span>}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-faint group-hover:text-accent transition-colors" />
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to={to("/services")} className="btn-outline group">
            {t("All services", "全部服务")}
            <ArrowUpRight className="w-5 h-5" />
          </Link>
          <Link to={to("/pricing")} className="btn-pricing group">
            <span className="btn-pricing-shine" aria-hidden />
            {t("See all pricing", "查看全部价格")}
            <ArrowUpRight className="w-5 h-5 relative z-10" />
          </Link>
        </div>
      </div>
    </section>
  );
}
