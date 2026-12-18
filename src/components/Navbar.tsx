import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { brand } from "../data/content";
import { useLang, stripLang } from "../i18n/lang";
import { LangSwitch } from "./LangSwitch";

const links = [
  { to: "/#showcase", label: "Work", labelZh: "案例", hash: "showcase" },
  { to: "/services", label: "Services", labelZh: "服务" },
  { to: "/pricing", label: "Pricing", labelZh: "价格" },
  { to: "/about", label: "About", labelZh: "关于" },
  { to: "/faq", label: "FAQ", labelZh: "问答" },
];

function pathActive(pathname: string, target: string) {
  const p = stripLang(pathname);
  if (target.startsWith("/#")) return p === "/";
  if (target === "/services") return p === "/services" || p.startsWith("/services/");
  return p === target;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t, to } = useLang();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-white/10 py-3" : "py-5 bg-transparent"
      }`}
    >
      <nav className="page-container flex items-center justify-between gap-4">
        <Link to={to("/")} className="headline text-lg sm:text-xl shrink-0 leading-tight flex items-center gap-2 group">
          <span className="hero-live-dot opacity-80 group-hover:opacity-100" aria-hidden />
          {t(brand.name, brand.nameZh)}
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to.startsWith("/#") ? to({ pathname: "/", hash: l.hash }) : to(l.to)}
              className={`nav-link-studio ${pathActive(pathname, l.to) ? "is-active" : ""}`}
            >
              {t(l.label, l.labelZh)}
            </Link>
          ))}
          <LangSwitch />
          <Link to={to("/quote")} className="btn-pricing !text-sm !py-3 !px-7">
            <span className="btn-pricing-shine" aria-hidden />
            {t("Get instant pricing", "即时报价")}
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <LangSwitch />
          <button type="button" className="p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="page-container py-6 flex flex-col gap-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to.startsWith("/#") ? to({ pathname: "/", hash: l.hash }) : to(l.to)}
                  onClick={() => setOpen(false)}
                  className="text-xl headline"
                >
                  {t(l.label, l.labelZh)}
                </Link>
              ))}
              <Link to={to("/quote")} onClick={() => setOpen(false)} className="btn-pricing w-full mt-2 justify-center">
                {t("Get instant pricing", "即时报价")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
