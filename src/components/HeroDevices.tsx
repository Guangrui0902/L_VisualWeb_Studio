import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/lang";
import { zhBreakSafe } from "../i18n/zhBreak";

/**
 * Upright device stack — thin bezels.
 * Screens: dense studio preview (about this studio, not 1:1 home).
 */
export function HeroDevices() {
  const { t, lang } = useLang();
  const zh = lang === "zh";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[560px] xl:max-w-[620px] ml-auto select-none"
      aria-hidden
    >
      {/* Keep all device overflow inside this column — never into the headline */}
      <div className="relative z-[1] rounded-[11px] border border-white/[0.12] bg-[#08080f] p-[2px] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
        <div className="flex items-center gap-1 px-2.5 py-[6px]">
          <span className="w-[5px] h-[5px] rounded-full bg-white/22" />
          <span className="w-[5px] h-[5px] rounded-full bg-white/14" />
          <span className="w-[5px] h-[5px] rounded-full bg-white/10" />
          <span className="ml-1.5 h-2.5 flex-1 rounded-[3px] bg-white/[0.04]" />
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-[7px] bg-[#07070e]">
          <div className="h-full w-full overflow-hidden">
            <div className="origin-top-left scale-[0.42] w-[238%] h-[238%]">
              <DesktopScreen t={t} zh={zh} />
            </div>
          </div>
        </div>
      </div>

      {/* Tablet — inset from left edge so it cannot cover the headline */}
      <div className="absolute z-[2] left-[6%] bottom-[-4%] w-[36%] rounded-[13px] border border-white/[0.14] bg-[#08080f] p-[2px] shadow-[0_20px_48px_rgba(0,0,0,0.5)]">
        <div className="aspect-[3/4] overflow-hidden rounded-[10px] bg-[#07070e]">
          <div className="h-full w-full overflow-hidden">
            <div className="origin-top-left scale-[0.38] w-[263%] h-[263%]">
              <MobileScreen t={t} zh={zh} />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute z-[3] right-[2%] bottom-[-7%] w-[21%] rounded-[15px] border border-white/[0.16] bg-[#08080f] p-[1.5px] shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
        <div className="mx-auto mt-[3px] mb-[2px] h-[2px] w-5 rounded-full bg-white/18" />
        <div className="aspect-[9/19.5] overflow-hidden rounded-[12px] bg-[#07070e]">
          <div className="h-full w-full overflow-hidden">
            <div className="origin-top-left scale-[0.34] w-[294%] h-[294%]">
              <MobileScreen t={t} zh={zh} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function tx(zh: boolean, en: string, zhs: string): ReactNode {
  return zh ? zhBreakSafe(zhs) : en;
}

function DesktopScreen({ t, zh }: { t: (en: string, zh: string) => string; zh: boolean }) {
  const nav = [
    { en: "Work", zh: "案例" },
    { en: "Services", zh: "服务" },
    { en: "Pricing", zh: "价格" },
    { en: "About", zh: "关于" },
    { en: "FAQ", zh: "问答" },
  ];
  const services = [
    { en: "Websites", zh: "建站", d: { en: "4 fixed packages", zh: "四档一口价" }, p: "$980+" },
    { en: "Care & hosting", zh: "托管维护", d: { en: "Month to month", zh: "按月续费" }, p: "$59/mo" },
    { en: "Local SEO", zh: "本地 SEO", d: { en: "Maps + pages", zh: "地图 + 页面" }, p: "$250+" },
    { en: "AI search", zh: "AI 搜索", d: { en: "llms.txt + Q&A", zh: "llms.txt + 问答" }, p: "$790+" },
    { en: "AI chat", zh: "AI 客服", d: { en: "Setup + monthly", zh: "搭建 + 月费" }, p: "$390+" },
    { en: "Google Ads", zh: "谷歌广告", d: { en: "Flat management", zh: "固定管理费" }, p: "$590+" },
  ];
  const packs = [
    { en: "Essential Refresh", zh: "基础焕新", p: "$980", note: { en: "was $1,280 · 5 pages", zh: "原价 $1,280 · 5 页" } },
    { en: "Standard Launch", zh: "标准上线", p: "$1,280", note: { en: "was $1,580 · GSC", zh: "原价 $1,580 · 收录" } },
    { en: "Visual Launch", zh: "实拍标准", p: "$1,580", note: { en: "was $1,880 · 12 shots", zh: "原价 $1,880 · 12 张" } },
    { en: "Flagship Visual", zh: "旗舰视觉", p: "$1,980", note: { en: "was $2,280 · bilingual", zh: "原价 $2,280 · 双语" } },
  ];
  const steps = [
    { n: "01", en: "Brief", zh: "沟通" },
    { n: "02", en: "Shoot", zh: "实拍" },
    { n: "03", en: "Build", zh: "搭建" },
    { n: "04", en: "Revise", zh: "修改" },
    { n: "05", en: "Launch", zh: "上线" },
  ];

  return (
    <div className={`w-full text-white bg-[#07070e] ${zh ? "font-zh" : ""}`} style={{ minHeight: 920 }}>
      {/* Nav */}
      <div className="sticky top-0 z-10 flex items-center gap-4 px-5 py-3 border-b border-white/[0.07] bg-[#07070e]/95 backdrop-blur">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-300" />
          <span className="text-[13px] font-semibold tracking-tight">
            {t("L VisualWeb Studio", "L 视觉网络工作室")}
          </span>
        </span>
        <div className="ml-auto flex items-center gap-3.5 text-[11px] text-white/45">
          {nav.map((l) => (
            <span key={l.en}>{t(l.en, l.zh)}</span>
          ))}
          <span className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 px-3 py-1 text-[11px] font-semibold text-[#07070e]">
            {t("Get pricing", "即时报价")}
          </span>
        </div>
      </div>

      {/* Hero */}
      <div
        className="px-5 pt-8 pb-7 border-b border-white/[0.05]"
        style={{
          background:
            "radial-gradient(ellipse 45% 60% at 88% 20%, rgba(34,211,238,0.12), transparent 55%), radial-gradient(ellipse 35% 40% at 8% 90%, rgba(167,139,250,0.08), transparent 50%)",
        }}
      >
        <p className="text-[10px] tracking-[0.16em] uppercase text-white/35 mb-2">
          {t("Australia-wide · Based in Sydney", "服务全澳洲 · 总部悉尼")}
        </p>
        <h3 className={`headline text-[34px] leading-[1.05] tracking-tight ${zh ? "font-zh" : ""}`}>
          <span className="zh-nowrap">{tx(zh, "Digital presence", "线上门面")}</span>
          <span className="block zh-nowrap bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text text-transparent">
            {tx(zh, "that books", "直接带来预约")}
          </span>
        </h3>
        <p className="mt-3 max-w-[34em] text-[12px] text-white/45 leading-relaxed">
          {t(
            "Fixed-price websites and growth for Australian small business — web, care, search and ads from one studio.",
            "面向全澳洲小企业的一口价建站与增长：建站、维护、搜索与广告，一个工作室搞定。",
          )}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#07070e] px-3.5 py-1.5 text-[11px] font-semibold">
            {t("Instant pricing", "即时报价")}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] text-white/40">{t("Live demos →", "真实案例 →")}</span>
          <span className="ml-auto text-[10px] text-amber-200/80 border border-amber-400/30 rounded-lg px-2.5 py-1">
            {t("$300 off builds · to 24 Jan 2027", "建站立减 $300 · 至 2027/1/24")}
          </span>
        </div>
      </div>

      {/* Trust strip */}
      <div className="grid grid-cols-4 gap-px bg-white/[0.05] border-b border-white/[0.05]">
        {[
          { en: "Fixed price", zh: "书面一口价" },
          { en: "Same contact", zh: "一人对接" },
          { en: "Preview first", zh: "先预览后尾款" },
          { en: "No lock-in care", zh: "维护可随时停" },
        ].map((x) => (
          <div key={x.en} className="bg-[#07070e] px-3 py-2.5 text-center text-[10px] text-white/50">
            {t(x.en, x.zh)}
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="px-5 py-5 border-b border-white/[0.05]">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[9px] tracking-[0.14em] uppercase text-cyan-300/50 mb-1">{t("Services", "服务")}</p>
            <h4 className={`headline text-[18px] tracking-tight ${zh ? "font-zh" : ""}`}>
              {tx(zh, "Everything in one studio", "这里都能一次做完")}
            </h4>
          </div>
          <span className="text-[10px] text-white/35">{t("See all →", "全部服务 →")}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {services.map((s) => (
            <div key={s.en} className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2.5">
              <div className="flex items-start justify-between gap-1">
                <p className="text-[11px] font-semibold text-white/85">{t(s.en, s.zh)}</p>
                <p className="text-[10px] text-cyan-200/80 shrink-0">{s.p}</p>
              </div>
              <p className="mt-1 text-[9px] text-white/35">{t(s.d.en, s.d.zh)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Packages */}
      <div className="px-5 py-5 border-b border-white/[0.05]">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[9px] tracking-[0.14em] uppercase text-violet-300/45 mb-1">{t("Pricing", "价格")}</p>
            <h4 className={`headline text-[18px] tracking-tight ${zh ? "font-zh" : ""}`}>
              {tx(zh, "Website packages", "建站套餐")}
            </h4>
          </div>
          <span className="text-[10px] text-white/35">{t("AUD · GST if applicable", "澳元计价")}</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {packs.map((p) => (
            <div key={p.en} className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
              <p className="text-[10px] text-white/55 leading-snug">{t(p.en, p.zh)}</p>
              <p className="mt-1.5 text-[15px] font-semibold text-white tracking-tight">{p.p}</p>
              <p className="mt-1 text-[9px] text-white/30">{t(p.note.en, p.note.zh)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="px-5 py-4 border-b border-white/[0.05]">
        <p className="text-[9px] tracking-[0.14em] uppercase text-white/30 mb-2">{t("Process", "流程")}</p>
        <div className="flex gap-2">
          {steps.map((s) => (
            <div key={s.n} className="flex-1 rounded-md border border-white/[0.06] px-2 py-2">
              <p className="text-[9px] text-cyan-300/60 font-mono">{s.n}</p>
              <p className="text-[11px] text-white/70 mt-0.5">{t(s.en, s.zh)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ + footer strip */}
      <div className="px-5 py-4 grid grid-cols-2 gap-3 border-b border-white/[0.05]">
        <div>
          <p className="text-[11px] font-semibold text-white/70 mb-1.5">{t("How much for a site?", "做一个网站多少钱？")}</p>
          <p className="text-[10px] text-white/35 leading-relaxed">
            {t(
              "Packages from $980. Scope written before we start. 40% deposit, balance after preview.",
              "套餐 $980 起，开工前书面确认范围。40% 定金，预览验收后付尾款。",
            )}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-white/70 mb-1.5">{t("Only Sydney?", "只服务悉尼吗？")}</p>
          <p className="text-[10px] text-white/35 leading-relaxed">
            {t(
              "Australia-wide online. On-site photography is Sydney only.",
              "全澳洲线上合作；上门实拍仅限悉尼。",
            )}
          </p>
        </div>
      </div>

      <div className="px-5 py-3 flex items-center justify-between text-[10px] text-white/30">
        <span>{t("L VisualWeb Studio", "L 视觉网络工作室")}</span>
        <span>lvisualweb.studio@gmail.com</span>
        <span>{t("Written price · reply in 1 business day", "书面一口价 · 一个工作日回复")}</span>
      </div>
    </div>
  );
}

function MobileScreen({ t, zh }: { t: (en: string, zh: string) => string; zh: boolean }) {
  const services = [
    { en: "Websites", zh: "建站", p: "$980+" },
    { en: "Care", zh: "维护", p: "$59/mo" },
    { en: "Local SEO", zh: "本地 SEO", p: "$250+" },
    { en: "AI search", zh: "AI 搜索", p: "$790+" },
    { en: "AI chat", zh: "AI 客服", p: "$390+" },
    { en: "Ads", zh: "谷歌广告", p: "$590+" },
  ];
  const packs = [
    { en: "Essential", zh: "基础焕新", p: "$980" },
    { en: "Standard", zh: "标准上线", p: "$1,280" },
    { en: "Visual", zh: "实拍标准", p: "$1,580" },
    { en: "Flagship", zh: "旗舰视觉", p: "$1,980" },
  ];

  return (
    <div className={`w-full text-white bg-[#07070e] ${zh ? "font-zh" : ""}`} style={{ minHeight: 1100 }}>
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.07]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
          <span className="text-[11px] font-semibold">{t("L VisualWeb Studio", "L 视觉网络工作室")}</span>
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/55">{t("Menu", "菜单")}</span>
      </div>

      <div
        className="px-3.5 pt-5 pb-4 border-b border-white/[0.05]"
        style={{
          background: "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(34,211,238,0.12), transparent 60%)",
        }}
      >
        <p className="text-[8px] tracking-[0.14em] uppercase text-white/35">
          {t("Sydney · Australia-wide", "悉尼 · 服务全澳洲")}
        </p>
        <h3 className={`headline mt-1.5 text-[22px] leading-[1.08] tracking-tight ${zh ? "font-zh" : ""}`}>
          <span className="zh-nowrap">{tx(zh, "Digital presence", "线上门面")}</span>
          <span className="block zh-nowrap bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text text-transparent">
            {tx(zh, "that books", "直接带来预约")}
          </span>
        </h3>
        <p className="mt-2 text-[10px] text-white/40 leading-relaxed">
          {t(
            "Fixed packages — web, care, search and ads.",
            "一口价：建站、维护、搜索与广告。",
          )}
        </p>
        <div className="mt-3 flex items-center justify-center gap-1 rounded-full bg-white text-[#07070e] py-2 text-[11px] font-semibold">
          {t("Get instant pricing", "即时报价")}
          <ArrowUpRight className="w-3 h-3" />
        </div>
        <p className="mt-2 text-center text-[8px] text-amber-200/75">
          {t("$300 off · to 24 Jan 2027", "建站立减 $300 · 至 1/24")}
        </p>
      </div>

      <div className="px-3.5 py-3 grid grid-cols-2 gap-1.5 border-b border-white/[0.05]">
        {[
          { en: "Fixed price", zh: "书面一口价" },
          { en: "Same contact", zh: "一人对接" },
          { en: "Preview first", zh: "先预览后付" },
          { en: "Month-to-month", zh: "维护可停" },
        ].map((x) => (
          <div key={x.en} className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 text-[9px] text-white/45 text-center">
            {t(x.en, x.zh)}
          </div>
        ))}
      </div>

      <div className="px-3.5 py-3 border-b border-white/[0.05]">
        <p className="text-[8px] tracking-[0.12em] uppercase text-white/30 mb-2">{t("Services", "服务")}</p>
        <div className="space-y-1.5">
          {services.map((s) => (
            <div key={s.en} className="flex items-center justify-between rounded-md border border-white/[0.06] px-2 py-1.5">
              <span className="text-[10px] text-white/70">{t(s.en, s.zh)}</span>
              <span className="text-[9px] text-cyan-200/80">{s.p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-3.5 py-3 border-b border-white/[0.05]">
        <p className="text-[8px] tracking-[0.12em] uppercase text-white/30 mb-2">{t("Packages", "建站套餐")}</p>
        <div className="grid grid-cols-2 gap-1.5">
          {packs.map((p) => (
            <div key={p.en} className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-2">
              <p className="text-[9px] text-white/50">{t(p.en, p.zh)}</p>
              <p className="mt-0.5 text-[13px] font-semibold">{p.p}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-3.5 py-3 border-b border-white/[0.05]">
        <p className="text-[10px] font-semibold text-white/65 mb-1">{t("How long?", "多久能做好？")}</p>
        <p className="text-[9px] text-white/35 leading-relaxed">
          {t(
            "First preview in ~3 business days once assets are ready.",
            "资料齐全后约 3 个工作日出首版预览。",
          )}
        </p>
      </div>

      <div className="px-3.5 py-3 flex items-center justify-between text-[8px] text-white/28">
        <span>{t("Get pricing", "即时报价")}</span>
        <span>lvisualweb.studio@gmail.com</span>
      </div>
    </div>
  );
}
