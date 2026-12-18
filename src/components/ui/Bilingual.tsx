import { ReactNode } from "react";
import { useLang } from "../../i18n/lang";
import { zhBreakSafe } from "../../i18n/zhBreak";

type Props = {
  en: ReactNode;
  zh?: ReactNode;
  enClassName?: string;
  /** Kept for existing call sites; only one language is shown now. */
  zhClassName?: string;
  as?: "div" | "h1" | "h2" | "h3" | "p";
};

function isTitleClass(className: string) {
  return /headline|text-display/.test(className);
}

/** Shows the current language only (Chinese falls back to English if missing). */
export function Bilingual({ en, zh, enClassName = "", as: Tag = "div" }: Props) {
  const { lang } = useLang();
  const showZh = lang === "zh" && zh;
  let content: ReactNode = showZh ? zh : en;
  if (showZh && typeof zh === "string" && isTitleClass(enClassName)) {
    content = zhBreakSafe(zh);
  }
  return (
    <Tag>
      <span className={`block ${enClassName} ${showZh ? "font-zh" : ""}`}>{content}</span>
    </Tag>
  );
}
