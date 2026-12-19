import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { headFor } from "../seo/seo";

/** Keeps <title>, meta, canonical, hreflang and JSON-LD in sync on client-side navigation. */
export function Seo() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const head = headFor(pathname);
    document.documentElement.lang = head.lang === "zh" ? "zh-CN" : "en-AU";
    document.title = head.title;
    // Prerendered pages already carry the right tags on first load.
    if (first.current && document.head.querySelector("[data-seo]")) {
      first.current = false;
      return;
    }
    first.current = false;
    document.head.querySelectorAll("[data-seo]").forEach((n) => n.remove());
    document.head.querySelector('meta[name="description"]')?.remove();
    document.head.insertAdjacentHTML("beforeend", head.html);
  }, [pathname]);

  return null;
}
