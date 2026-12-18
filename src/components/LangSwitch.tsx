import { useLang } from "../i18n/lang";

/** EN | 中文 toggle. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const base = "px-2.5 py-1 text-xs font-mono tracking-wider rounded-md transition-colors";
  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg border border-white/15 p-0.5 ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${lang === "en" ? "bg-accent text-studio font-semibold" : "text-ink-muted hover:text-ink"}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("zh")}
        aria-pressed={lang === "zh"}
        className={`${base} font-zh ${lang === "zh" ? "bg-accent text-studio font-semibold" : "text-ink-muted hover:text-ink"}`}
      >
        中文
      </button>
    </div>
  );
}
