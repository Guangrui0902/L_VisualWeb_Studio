import { useCallback, useEffect, useLayoutEffect as useClientLayoutEffect, useRef, useState, type ReactNode } from "react";

const useLayoutEffect = typeof window === "undefined" ? useEffect : useClientLayoutEffect;
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Monitor, RotateCw, Smartphone, X } from "lucide-react";
import { demos } from "../data/content";
import { Bilingual } from "./ui/Bilingual";
import { useLang } from "../i18n/lang";

type Device = "desktop" | "mobile";

const DESKTOP_W = 1280;
const PHONE_W = 390;
const PHONE_H = 844;
const PHONE_RADIUS = 47;

function useBoxSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function LiveFrame({ src, title, cover, device, reloadKey }: { src: string; title: string; cover: string; device: Device; reloadKey: number }) {
  const [box, { w, h }] = useBoxSize<HTMLDivElement>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => setLoaded(false), [src, device, reloadKey]);

  const nativePhone = device === "mobile" && w > 0 && w < 520;
  let frame: ReactNode = null;

  if (w > 0 && h > 0) {
    if (device === "desktop") {
      const scale = Math.min(1, w / DESKTOP_W);
      const iw = w / scale;
      frame = (
        <iframe
          key={`${src}-d-${reloadKey}`}
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ width: iw, height: h / scale, transform: `scale(${scale})`, transformOrigin: "0 0" }}
          className="absolute left-0 top-0 border-0 bg-white"
        />
      );
    } else if (nativePhone) {
      frame = (
        <iframe
          key={`${src}-n-${reloadKey}`}
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full border-0 bg-white"
        />
      );
    } else {
      const bezel = 7;
      const scale = Math.min(1, (h - 28 - bezel * 2) / PHONE_H);
      frame = (
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence>
            <motion.img
              key={cover}
              src={cover}
              alt=""
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-[36px] brightness-110 saturate-[1.8]"
            />
          </AnimatePresence>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_95%_at_center,rgba(10,10,18,0)_35%,rgba(10,10,18,0.6))]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(ellipse_45%_60%_at_50%_0%,rgba(255,255,255,0.16),transparent)]" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_85%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-black/60 blur-2xl"
            style={{ width: PHONE_W * scale * 1.1, height: 40, bottom: (h - PHONE_H * scale - bezel * 2) / 2 - 22 }}
          />
          <div
            className="relative bg-[#0b0b12] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.12)]"
            style={{ padding: bezel, borderRadius: PHONE_RADIUS * scale + bezel }}
          >
            <div
              className="relative overflow-hidden bg-white"
              style={{ width: PHONE_W * scale, height: PHONE_H * scale, borderRadius: PHONE_RADIUS * scale }}
            >
              <iframe
                key={`${src}-m-${reloadKey}`}
                src={src}
                title={title}
                loading="lazy"
                onLoad={(e) => {
                  setLoaded(true);
                  try {
                    const win = e.currentTarget.contentWindow;
                    const doc = e.currentTarget.contentDocument;
                    if (win && doc) {
                      let queued = false;
                      const flatten = () => {
                        queued = false;
                        doc.querySelectorAll<HTMLElement>("*").forEach((el) => {
                          const cs = win.getComputedStyle(el);
                          if (!cs.backdropFilter || cs.backdropFilter === "none") return;
                          el.style.setProperty("backdrop-filter", "none", "important");
                          const [r, g, b, a = "1"] = cs.backgroundColor.match(/[\d.]+/g) ?? [];
                          if (b !== undefined && Number(a) > 0.3) el.style.setProperty("background-color", `rgb(${r},${g},${b})`, "important");
                        });
                      };
                      flatten();
                      new MutationObserver(() => {
                        if (!queued) (queued = true), win.requestAnimationFrame(flatten);
                      }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
                    }
                  } catch {
                    /* cross-origin demo */
                  }
                }}
                style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: "0 0" }}
                className="absolute left-0 top-0 border-0"
              />
            </div>
            {/* Chrome lets backdrop-blur layers inside the iframe escape rounded clipping, so the corners are painted over instead */}
            <div
              aria-hidden
              className="pointer-events-none absolute z-10"
              style={{ inset: bezel, borderRadius: PHONE_RADIUS * scale, boxShadow: `0 0 0 ${bezel}px #0b0b12` }}
            />
          </div>
        </div>
      );
    }
  }

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      {frame}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <img src={cover} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
            <span className="relative flex items-center gap-3 rounded-full border border-white/10 bg-studio/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Loading
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Toolbar({
  label,
  device,
  setDevice,
  onReload,
  onExpand,
  onClose,
}: {
  label: string;
  device: Device;
  setDevice: (d: Device) => void;
  onReload: () => void;
  onExpand?: () => void;
  onClose?: () => void;
}) {
  const { t } = useLang();
  const btn = "grid h-8 w-8 place-items-center rounded-lg text-ink-faint transition-colors hover:bg-white/[0.06] hover:text-ink";
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.07] bg-studio-soft/90 px-3 py-2.5 sm:px-4">
      <div className="hidden gap-1.5 sm:flex" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      <div className="mx-auto flex min-w-0 flex-1 items-center justify-center gap-2.5 text-xs">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        <span className="truncate font-medium text-ink">{label}</span>
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint sm:inline">{t("Interactive demo", "可交互演示")}</span>
      </div>
      <div className="flex items-center gap-0.5">
        <div className="mr-1 hidden rounded-lg bg-white/[0.04] p-0.5 sm:flex">
          {(["desktop", "mobile"] as Device[]).map((d) => {
            const Icon = d === "desktop" ? Monitor : Smartphone;
            return (
              <button
                key={d}
                type="button"
                aria-label={d === "desktop" ? t("Desktop view", "电脑视图") : t("Mobile view", "手机视图")}
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={`grid h-7 w-8 place-items-center rounded-md transition-colors ${device === d ? "bg-white/10 text-accent" : "text-ink-faint hover:text-ink"}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
        <button type="button" aria-label={t("Reload", "刷新")} onClick={onReload} className={btn}>
          <RotateCw className="h-3.5 w-3.5" />
        </button>
        {onExpand && (
          <button type="button" aria-label={t("Full screen", "全屏查看")} onClick={onExpand} className={btn}>
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
        {onClose && (
          <button type="button" aria-label={t("Close", "关闭")} onClick={onClose} className={btn}>
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export function Showcase({ page = false }: { page?: boolean }) {
  const { t, lang } = useLang();
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<Device>("desktop");
  const [expanded, setExpanded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const chips = useRef<HTMLDivElement>(null);

  const d = demos[active];
  const [brand, ...rest] = d.titleEn.split(" · ");
  const subtitle = lang === "zh" ? d.titleZh.split(" · ").slice(1).join(" · ") || d.titleZh : rest.join(" · ");

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    if (!window.matchMedia("(min-width: 1024px)").matches) setDevice("mobile");
  }, []);
  const go = useCallback((i: number) => {
    const n = (i + demos.length) % demos.length;
    setActive(n);
    const row = chips.current;
    const chip = row?.querySelector<HTMLElement>(`[data-i="${n}"]`);
    if (row && chip && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
      if (e.key === "ArrowRight") go(active + 1);
      if (e.key === "ArrowLeft") go(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded, active, go]);

  return (
    <section
      id="showcase"
      className={`relative overflow-hidden ${page ? "pb-20 pt-28 sm:pb-28 sm:pt-36" : "section-pad border-t border-white/[0.06]"}`}
    >
      <div className="page-container relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="label-mono mb-5">{t("Work · 12 industries", "作品 · 12 个行业")}</p>
            <Bilingual
              as={page ? "h1" : "h2"}
              en="Don’t take our word for it. Click around."
              zh="不用听我们说，直接上手点。"
              enClassName="text-display-lg headline tracking-tight h2-tint-cyan"
              zhClassName="zh-sub text-xl mt-4"
            />
            <div className="hero-rule mt-10 max-w-xs" />
          </div>
          <p className="max-w-xs text-sm text-ink-faint">
            {t(
              "Every site below is live. Scroll, tap, try the booking forms, switch to mobile.",
              "下面每个站都是可交互的实站：可以滚动、点按、试填预约表单，也能切到手机视图。",
            )}
          </p>
        </motion.div>

        <div data-scroll-center className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <nav aria-label={t("Industries", "行业")} className="relative -mx-5 min-w-0 sm:-mx-8 lg:mx-0">
            <div
              ref={chips}
              className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-8 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {demos.map((x, i) => {
                const on = i === active;
                return (
                  <button
                    key={x.href}
                    data-i={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-current={on}
                    className={`group relative flex shrink-0 items-center gap-3 text-left transition-colors
                      rounded-full border px-4 py-2 text-sm lg:rounded-none lg:border-0 lg:border-l lg:px-5 lg:py-3
                      ${on ? "border-accent/50 bg-accent/10 text-ink lg:border-accent lg:bg-transparent" : "border-white/10 text-ink-faint hover:text-ink lg:border-white/[0.08]"}`}
                  >
                    <span className={`hidden font-mono text-[11px] lg:inline ${on ? "text-accent" : "text-ink-faint/60"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`whitespace-nowrap ${lang === "zh" ? "font-zh" : "lg:font-headline lg:text-[15px] lg:font-semibold"}`}>{lang === "zh" ? x.tagZh : x.tag}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="min-w-0">
            <div
              data-md-skip
              className="overflow-hidden rounded-2xl border border-white/[0.1] bg-studio-card shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]"
            >
              <Toolbar
                label={brand}
                device={device}
                setDevice={setDevice}
                onReload={() => setReloadKey((k) => k + 1)}
                onExpand={() => setExpanded(true)}
              />
              <div className={`relative h-[calc(100svh-13rem)] max-h-[800px] min-h-[480px] bg-studio`}>
                <LiveFrame src={d.href} title={brand} cover={d.image} device={device} reloadKey={reloadKey} />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="min-w-0"
                >
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="headline text-xl tracking-tight sm:text-2xl">{brand}</span>
                    <span className={`text-sm text-ink-muted ${lang === "zh" ? "font-zh" : ""}`}>{subtitle}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono text-xs text-ink-faint sm:inline">
                  {String(active + 1).padStart(2, "0")} / {String(demos.length).padStart(2, "0")}
                </span>
                <button type="button" aria-label={t("Previous", "上一个")} onClick={() => go(active - 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-muted transition-colors hover:border-accent/50 hover:text-accent">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label={t("Next", "下一个")} onClick={() => go(active + 1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-muted transition-colors hover:border-accent/50 hover:text-accent">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {mounted && createPortal(
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col bg-black/85 p-0 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={brand}
          >
            <motion.div
              initial={{ scale: 0.97, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-0 flex-1 flex-col overflow-hidden border border-white/10 bg-studio-card sm:rounded-2xl"
            >
              <Toolbar
                label={brand}
                device={device}
                setDevice={setDevice}
                onReload={() => setReloadKey((k) => k + 1)}
                onClose={() => setExpanded(false)}
              />
              <div className="relative min-h-0 flex-1 bg-studio">
                <LiveFrame src={d.href} title={brand} cover={d.image} device={device} reloadKey={reloadKey} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
