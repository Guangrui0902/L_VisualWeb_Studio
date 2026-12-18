/**
 * One language at a time. English lives at "/", Chinese at "/zh/…".
 * First visit: browser language decides (zh* → Chinese). The EN / 中文 switch
 * saves the choice and wins from then on.
 */
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocation, useNavigate, type To } from "react-router-dom";
import { zhBreakSafe } from "./zhBreak";

export type Lang = "en" | "zh";

const STORE_KEY = "lvs-lang";

export const SITE_TITLE: Record<Lang, string> = {
  en: "L VisualWeb Studio · Websites & Growth for Australian Small Business",
  zh: "L 视觉网络工作室 · 服务全澳洲小企业的网站与增长",
};

export const SITE_DESCRIPTION: Record<Lang, string> = {
  en: "Websites, hosting, local SEO and Google Business Profile for Australian small businesses. Fixed packages, monthly care plans, first preview in 3 business days. English and Chinese.",
  zh: "为全澳洲小企业提供网站、托管、本地 SEO 与 Google 商家资料。一口价套餐，月度维护，3 个工作日出预览，中英双语服务。",
};

export function langFromPath(pathname: string): Lang {
  return /^\/zh(\/|$)/.test(pathname) ? "zh" : "en";
}

export function stripLang(pathname: string): string {
  return pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
}

export function withLang(lang: Lang, path: string): string {
  if (lang === "en") return path || "/";
  return path === "/" || path === "" ? "/zh" : `/zh${path}`;
}

type Ctx = {
  lang: Lang;
  /** Pick the text for the current language (falls back to English). */
  t: (en: string, zh?: string) => string;
  /** Title / headline helper — Chinese keeps last 2 chars from orphaning on their own line. */
  th: (en: string, zh?: string) => ReactNode;
  /** Prefix an internal path or link target with the current language. */
  to: (target: To) => To;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<Ctx | null>(null);

function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    /* storage blocked — fall through */
  }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? "en").toLowerCase();
  return nav.startsWith("zh") ? "zh" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(pathname);

  // First arrival on an English URL by someone who prefers Chinese → go to /zh.
  useEffect(() => {
    if (langFromPath(window.location.pathname) === "en" && preferredLang() === "zh") {
      navigate(
        { pathname: withLang("zh", window.location.pathname), search: window.location.search, hash: window.location.hash },
        { replace: true }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en-AU";
    document.title = SITE_TITLE[lang];
    document.querySelector('meta[name="description"]')?.setAttribute("content", SITE_DESCRIPTION[lang]);
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      t: (en, zh) => (lang === "zh" && zh ? zh : en),
      th: (en, zh) => (lang === "zh" && zh ? zhBreakSafe(zh) : en),
      to: (target) => {
        if (typeof target === "string") {
          const [path, rest = ""] = target.split(/(?=[?#])/);
          return withLang(lang, path) + rest;
        }
        return { ...target, pathname: withLang(lang, target.pathname ?? "/") };
      },
      setLang: (next) => {
        try {
          localStorage.setItem(STORE_KEY, next);
        } catch {
          /* ignore */
        }
        if (next !== lang) {
          navigate({ pathname: withLang(next, stripLang(pathname)), search, hash });
        }
      },
    }),
    [lang, pathname, search, hash, navigate]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
