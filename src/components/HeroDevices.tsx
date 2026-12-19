import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { useLang } from "../i18n/lang";

const slides = [
  {
    desktop: "/hero/renovation-desktop.jpg",
    mobile: "/hero/photography-mobile.jpg",
    bar: { bg: "#f2f1ed", dark: true },
    site: "Timberline Co.",
    toast: { en: "Design consult booked", zh: "设计咨询已预约" },
    meta: { en: "Kitchen renovation · Thu 10:00am", zh: "厨房翻新 · 周四 10:00" },
  },
  {
    desktop: "/hero/immigration-desktop.jpg",
    mobile: "/hero/bbq-mobile.jpg",
    bar: { bg: "#0c0b09", dark: false },
    site: "Meridian Pathways",
    toast: { en: "Free consultation request", zh: "免费咨询申请" },
    meta: { en: "Student visa → PR · via website", zh: "学生签证转 PR · 来自官网" },
  },
  {
    desktop: "/hero/cleaning-desktop.jpg",
    mobile: "/hero/carpet-mobile.jpg",
    bar: { bg: "#0f1f38", dark: false },
    site: "HarbourClean",
    toast: { en: "Clean booked · $219", zh: "保洁已预约 · $219" },
    meta: { en: "2 bed, 1 bath · Tomorrow 8am–12pm", zh: "两房一卫 · 明天 8–12 点" },
  },
];

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.65, ease: "easeInOut" } } as const;

export function HeroDevices() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = slides[i];

  useEffect(() => {
    slides.forEach((x) => [x.desktop, x.mobile].forEach((src) => (new Image().src = src)));
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % slides.length), 3400);
    return () => window.clearTimeout(id);
  }, [i, paused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative ml-auto w-full max-w-[560px] select-none xl:max-w-[620px]"
      data-md-skip
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-hidden
    >
      <div className="pointer-events-none absolute -inset-[12%] -z-10">
        <div className="absolute left-[8%] top-[10%] h-[55%] w-[60%] rounded-full bg-accent/20 blur-[90px]" />
        <div className="absolute bottom-[0%] right-[0%] h-[50%] w-[50%] rounded-full bg-accent-violet/20 blur-[90px]" />
      </div>

      <div className="[perspective:1800px]">
        <div className="relative transition-transform duration-700 ease-out [transform:rotateY(-7deg)_rotateX(3deg)] hover:[transform:rotateY(-2deg)_rotateX(1deg)] [transform-style:preserve-3d]">
          {/* Browser */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0b12] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <div className="mx-auto flex items-center gap-2 text-[11px] text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                <AnimatePresence mode="wait">
                  <motion.span key={s.site} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.3 }}>
                    {s.site}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="w-[42px]" />
            </div>
            <div className="relative aspect-[16/10] bg-[#07070e]">
              <AnimatePresence initial={false}>
                <motion.img key={s.desktop} src={s.desktop} alt="" {...fade} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/[0.06]" />
            </div>
          </div>

          {/* Phone */}
          <div className="absolute -bottom-[14%] -right-[5%] w-[29%] [transform:translateZ(60px)]">
            <span className="absolute -left-[3px] top-[20%] h-[7%] w-[3px] rounded-l bg-[#1a1a24]" />
            <span className="absolute -left-[3px] top-[30%] h-[11%] w-[3px] rounded-l bg-[#1a1a24]" />
            <span className="absolute -right-[3px] top-[26%] h-[14%] w-[3px] rounded-r bg-[#1a1a24]" />
            <div className="relative rounded-[2.2rem] bg-gradient-to-b from-[#2a2a36] to-[#121219] p-[2px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.95)]">
              <div className="rounded-[2.1rem] bg-[#050507] p-[5px]">
                <div className="relative flex aspect-[390/844] flex-col overflow-hidden rounded-[1.8rem]">
                  <motion.div
                    animate={{ backgroundColor: s.bar.bg, color: s.bar.dark ? "#111" : "#fff" }}
                    transition={{ duration: 0.9 }}
                    className="relative flex h-[6.5%] shrink-0 items-center justify-between px-[9%] text-[8px] font-semibold"
                  >
                    <span>9:41</span>
                    <span className="absolute left-1/2 top-1/2 h-[62%] w-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />
                    <span className="flex items-center gap-[3px]">
                      <span className="flex items-end gap-[1px]">
                        {[3, 4, 5, 6].map((h) => (
                          <span key={h} className="w-[2px] rounded-[1px] bg-current" style={{ height: h }} />
                        ))}
                      </span>
                      <span className="ml-[2px] h-[6px] w-[12px] rounded-[2px] border border-current p-[1px]">
                        <span className="block h-full w-3/4 rounded-[1px] bg-current" />
                      </span>
                    </span>
                  </motion.div>
                  <div className="relative min-h-0 flex-1">
                    <AnimatePresence initial={false}>
                      <motion.img key={s.mobile} src={s.mobile} alt="" {...fade} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
                    </AnimatePresence>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_38%)]" />
                  <span className="pointer-events-none absolute bottom-[1.2%] left-1/2 h-[4px] w-[34%] -translate-x-1/2 rounded-full bg-white/70 mix-blend-difference" />
                </div>
              </div>
            </div>
          </div>

          {/* Notification */}
          <div className="absolute -bottom-[7%] -left-[5%] w-[52%] [transform:translateZ(90px)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.12] bg-[#0f0f18]/85 p-3 pr-4 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/90 to-accent-violet/90 text-studio">
                  <CalendarCheck className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[13px] font-semibold text-ink">{t(s.toast.en, s.toast.zh)}</span>
                    <span className="shrink-0 font-mono text-[10px] text-ink-faint">{t("now", "刚刚")}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-ink-muted">{t(s.meta.en, s.meta.zh)}</span>
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-[16%] flex items-center gap-2 pl-1">
        {slides.map((x, n) => (
          <button
            key={x.site}
            type="button"
            tabIndex={-1}
            onClick={() => setI(n)}
            className="relative h-[3px] w-8 overflow-hidden rounded-full bg-white/10"
          >
            {n === i && (
              <motion.span
                key={`${i}-${paused}`}
                className="absolute inset-y-0 left-0 rounded-full bg-accent"
                initial={{ width: paused ? "100%" : "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: paused ? 0 : 3.4, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
