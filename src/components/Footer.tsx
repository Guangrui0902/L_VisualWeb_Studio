import { Link } from "react-router-dom";
import { brand } from "../data/content";
import { serviceNav } from "../data/servicesContent";
import { useLang } from "../i18n/lang";

export function Footer() {
  const { t, th, to } = useLang();
  return (
    <footer className="border-t border-white/10 py-14 glass relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden />
      <div className="page-container grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="headline text-2xl">{th(brand.name, brand.nameZh)}</p>
          <p className="mt-2 text-ink-muted text-sm leading-relaxed">{th(brand.serviceEn, brand.serviceZh)}</p>
          <p className="text-sm text-ink-faint mt-2">{th(brand.areasEn, brand.areasZh)}</p>
          <a href={`mailto:${brand.email}`} className="mt-4 inline-block text-sm text-accent hover:underline">
            {brand.email}
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-faint mb-4">{t("Services", "服务")}</p>
          <ul className="space-y-2.5 list-none m-0 p-0">
            {serviceNav.map((s) => (
              <li key={s.slug}>
                <Link to={to(`/services/${s.slug}`)} className="text-sm text-ink-muted hover:text-accent transition">
                  {t(s.label.en, s.label.zh)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-faint mb-4">{t("Explore", "浏览")}</p>
          <ul className="space-y-2.5 list-none m-0 p-0">
            <li>
              <Link to={to("/pricing")} className="text-sm text-ink-muted hover:text-accent transition">
                {t("Pricing", "价格")}
              </Link>
            </li>
            <li>
              <Link to={to("/quote")} className="text-sm text-ink-muted hover:text-accent transition">
                {t("Get a quote", "拿报价")}
              </Link>
            </li>
            <li>
              <Link to={to("/about")} className="text-sm text-ink-muted hover:text-accent transition">
                {t("About", "关于")}
              </Link>
            </li>
            <li>
              <Link to={to("/faq")} className="text-sm text-ink-muted hover:text-accent transition">
                {t("FAQ", "常见问题")}
              </Link>
            </li>
            <li>
              <Link to={to("/#showcase")} className="text-sm text-ink-muted hover:text-accent transition">
                {t("Work", "案例")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-faint mb-4">{t("Start", "开始")}</p>
          <Link to={to("/quote")} className="btn-pricing !text-sm !py-2.5 !px-5 inline-flex">
            <span className="btn-pricing-shine" aria-hidden />
            {t("Get instant pricing", "即时报价")}
          </Link>
          <p className="mt-4 text-xs text-ink-faint leading-relaxed">
            {t("Fixed price in writing · reply within one business day", "书面一口价 · 一个工作日内回复")}
          </p>
        </div>
      </div>
    </footer>
  );
}
