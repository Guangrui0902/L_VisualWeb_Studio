import { ReactNode, createElement } from "react";

/**
 * Stop a single CJK character sitting alone on the last line.
 * Keeps the final 2 characters (or whole short titles) unbreakable.
 */
export function zhBreakSafe(text: string): ReactNode {
  const chars = Array.from(text);
  if (chars.length === 0) return text;
  if (chars.length <= 4) {
    return createElement("span", { className: "zh-nowrap" }, text);
  }
  const head = chars.slice(0, -2).join("");
  const tail = chars.slice(-2).join("");
  return createElement(
    "span",
    { className: "zh-break-safe" },
    head,
    createElement("span", { className: "zh-nowrap" }, tail),
  );
}
