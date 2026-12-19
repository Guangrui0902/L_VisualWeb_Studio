import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Loader2 } from "lucide-react";
import { ads, aiChat, care, extras, search, usd, websiteList } from "../data/catalog";
import { priceNow, promoActive, PROMO } from "../data/promo";
import { brand } from "../data/content";
import { useLang } from "../i18n/lang";

type ExtraKey =
  | "gbp"
  | "local"
  | "ai"
  | "aiChat"
  | "onpage"
  | "adsSetup"
  | "adsMgmt"
  | "photo12"
  | "photo25"
  | "bookingBasic"
  | "bookingDb"
  | "bilingual"
  | "rush";

type Extras = Record<ExtraKey, boolean>;

const emptyExtras = (): Extras => ({
  gbp: false,
  local: false,
  ai: false,
  aiChat: false,
  onpage: false,
  adsSetup: false,
  adsMgmt: false,
  photo12: false,
  photo25: false,
  bookingBasic: false,
  bookingDb: false,
  bilingual: false,
  rush: false,
});

type Feature = { en: string; zh: string };

type CardOpt = {
  value: string;
  nameEn: string;
  nameZh: string;
  taglineEn: string;
  taglineZh: string;
  priceEn: string;
  priceZh: string;
  was?: string;
  noteEn?: string;
  noteZh?: string;
  features: Feature[];
  oneOff?: number;
  monthly?: number;
  highlight?: boolean;
  badgeEn?: string;
  badgeZh?: string;
};

function websiteCards(): CardOpt[] {
  const deal = promoActive();
  const mk = (
    value: string,
    list: number | undefined,
    nameEn: string,
    nameZh: string,
    taglineEn: string,
    taglineZh: string,
    features: Feature[],
    extra?: Partial<CardOpt>,
  ): CardOpt => {
    const now = list != null ? priceNow(list) : undefined;
    return {
      value,
      nameEn,
      nameZh,
      taglineEn,
      taglineZh,
      priceEn: now != null ? usd(now) : "—",
      priceZh: now != null ? usd(now) : "—",
      was: deal && list != null && now !== list ? usd(list) : undefined,
      noteEn: deal && list != null ? `${PROMO.nameEn} −$${PROMO.off} · until ${PROMO.endsLabelEn}` : undefined,
      noteZh: deal && list != null ? `${PROMO.nameZh} 立减 $${PROMO.off} · 至 ${PROMO.endsLabelZh}` : undefined,
      features,
      oneOff: now,
      ...extra,
    };
  };

  return [
    mk(
      "essential",
      websiteList.essential,
      "Essential Refresh",
      "基础焕新",
      "You already have photos and need a clean, professional site that converts on mobile.",
      "您已有图片，需要手机端也好看、能转化的专业网站。",
      [
        { en: "Up to 5 pages: home, services, pricing, about, contact", zh: "最多 5 页：首页、服务、价格、关于、联系" },
        { en: "Mobile-first layout with tap-to-call above the fold", zh: "手机优先布局，首屏可一键拨号" },
        { en: "Contact form emailed to you · Maps embed · hours & address", zh: "联系表单发到您邮箱 · 地图嵌入 · 展示营业时间与地址" },
        { en: "Page titles, meta, H1 order, sitemap & robots", zh: "每页 Title / Meta / H1、sitemap 与 robots" },
        { en: "3 revision rounds · preview in 3 business days", zh: "3 轮修改 · 资料齐全后 3 个工作日出预览" },
      ],
    ),
    mk(
      "standard",
      websiteList.standard,
      "Standard Launch",
      "标准上线",
      "Everything in Essential, plus indexing tools and a local SEO starter so Google can find you.",
      "含基础焕新全部，再加上收录工具和本地 SEO 起步，让谷歌能找到您。",
      [
        { en: "Everything included in Essential Refresh", zh: "含「基础焕新」全部内容" },
        { en: "Google Search Console verify + sitemap submit + index requests", zh: "Search Console 验证、提交站点地图、核心页收录请求" },
        { en: "LocalBusiness schema on the contact page", zh: "联系页 LocalBusiness 结构化数据" },
        { en: "GBP photo upload (up to 12) + NAP match + 1 local keyword set", zh: "GBP 上图（最多 12 张）+ NAP 一致 + 1 套本地词" },
        { en: "FAQ accordion + simple quote / estimate entry", zh: "FAQ 手风琴 + 即时报价入口" },
        { en: "3 revision rounds · 15-min post-launch walkthrough", zh: "3 轮修改 · 上线后 15 分钟交付指引" },
      ],
    ),
    mk(
      "visual",
      websiteList.visual,
      "Growth Site",
      "成长版网站",
      "Standard Launch plus brand polish and bilingual key pages — our most chosen build.",
      "标准上线 + 视觉打磨 + 主要页面中英切换，目前选得最多的一档。",
      [
        { en: "Everything included in Standard Launch", zh: "含「标准上线」全部内容" },
        { en: "Refined layout, custom palette and type scale", zh: "更精致的版式、定制配色与字体层级" },
        { en: "EN / 中文 UI toggle on key pages", zh: "主要页面中英切换" },
        { en: "Testimonial strip and restrained scroll motion", zh: "客户评价展示 + 克制滚动动效" },
        { en: "4 revision rounds · 15-min post-launch walkthrough", zh: "4 轮修改 · 上线后 15 分钟交付指引" },
        { en: "Sydney photography is optional (add under Extras)", zh: "悉尼实拍为可选加购（在加购项里勾选）" },
      ],
      { highlight: true, badgeEn: "Most popular", badgeZh: "最受欢迎" },
    ),
    mk(
      "flagship",
      websiteList.flagship,
      "Flagship",
      "品牌尊享",
      "Growth Site plus advanced local SEO and a complimentary first month of Care Lite.",
      "成长版 + 进阶本地 SEO，并赠送首月 Lite 维护。",
      [
        { en: "Everything included in Growth Site", zh: "含「成长版网站」全部内容" },
        { en: "GBP deep audit, bilingual description, Q&A (up to 5)", zh: "GBP 深度体检、双语简介、问答（最多 5 条）" },
        { en: "2nd local keyword page + advanced schema (FAQ / Service)", zh: "第 2 套本地词子页 + 进阶结构化数据" },
        { en: "30-day Search Console coverage review after launch", zh: "上线后 30 天收录复查与修正（一次性）" },
        { en: "Bing Places & Apple Business Connect setup guide", zh: "Bing / Apple 商家资料创建指引" },
        { en: "First month Care Lite complimentary, then optional $59/mo", zh: "赠送首月 Lite 维护，到期后可选 $59/月" },
      ],
    ),
    {
      value: "none",
      nameEn: "Not sure yet",
      nameZh: "还不确定",
      taglineEn: "Skip for now — describe what you need in the notes and we’ll recommend a package.",
      taglineZh: "先跳过，在备注里说明需求，我们帮您建议合适套餐。",
      priceEn: "Discuss",
      priceZh: "稍后聊",
      features: [
        { en: "No commitment on package until we reply", zh: "回复前不绑定套餐" },
        { en: "We map scope and price in writing", zh: "范围与价格书面确认" },
      ],
    },
  ];
}

function careCards(): CardOpt[] {
  return [
    {
      value: "none",
      nameEn: "No care plan",
      nameZh: "暂时不需要维护",
      taglineEn: "You only need the website build for now.",
      taglineZh: "目前只要建站，维护以后再说。",
      priceEn: "$0",
      priceZh: "$0",
      features: [
        { en: "No monthly fee", zh: "无月费" },
        { en: "You can add Care later anytime", zh: "以后随时可加购维护" },
      ],
    },
    {
      value: "lite",
      nameEn: "Care Lite",
      nameZh: "维护 Lite",
      taglineEn: "Hosting and peace of mind — we keep the site online and backed up.",
      taglineZh: "托管 + 安心：网站在线、有备份，不用自己操心。",
      priceEn: `${usd(care.lite)}/mo`,
      priceZh: `${usd(care.lite)}/月`,
      noteEn: `or ~${usd(Math.round((care.lite * 10) / 12))}/mo billed yearly (2 months free)`,
      noteZh: `年付约 ${usd(Math.round((care.lite * 10) / 12))}/月（相当于免 2 个月）`,
      monthly: care.lite,
      features: [
        { en: "Hosting + free SSL certificate", zh: "网站托管 + 免费 SSL" },
        { en: "Daily backups kept for 30 days", zh: "每日备份，保留 30 天" },
        { en: "Uptime monitoring", zh: "在线监控" },
        { en: "Month-to-month — cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
    {
      value: "plus",
      nameEn: "Care Plus",
      nameZh: "维护 Plus",
      taglineEn: "Lite plus up to 30 minutes of text and image changes every month.",
      taglineZh: "含 Lite，另加每月最多 30 分钟文案与图片修改。",
      priceEn: `${usd(care.plus)}/mo`,
      priceZh: `${usd(care.plus)}/月`,
      noteEn: `or ~${usd(Math.round((care.plus * 10) / 12))}/mo billed yearly (2 months free)`,
      noteZh: `年付约 ${usd(Math.round((care.plus * 10) / 12))}/月（相当于免 2 个月）`,
      monthly: care.plus,
      highlight: true,
      badgeEn: "Recommended",
      badgeZh: "推荐",
      features: [
        { en: "Everything in Care Lite", zh: "含 Lite 全部内容" },
        { en: "Up to 30 minutes of content changes each month", zh: "每月最多 30 分钟内容修改" },
        { en: "Priority reply within one business day", zh: "一个工作日内优先回复" },
        { en: "Month-to-month — cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
    {
      value: "pro",
      nameEn: "Care Pro",
      nameZh: "维护 Pro",
      taglineEn: "Plus plus more change time, and a staging preview when edits are larger.",
      taglineZh: "含 Plus，修改时间更长；较大改动时可先开测试预览。",
      priceEn: `${usd(care.pro)}/mo`,
      priceZh: `${usd(care.pro)}/月`,
      noteEn: `or ~${usd(Math.round((care.pro * 10) / 12))}/mo billed yearly (2 months free)`,
      noteZh: `年付约 ${usd(Math.round((care.pro * 10) / 12))}/月（相当于免 2 个月）`,
      monthly: care.pro,
      features: [
        { en: "Everything in Care Plus", zh: "含 Plus 全部内容" },
        { en: "Up to 60 minutes of changes each month", zh: "每月最多 60 分钟修改" },
        { en: "Staging / preview for larger edits when needed", zh: "较大改动时可开测试预览" },
        { en: "Month-to-month — cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
  ];
}

type ExtraDef = {
  key: ExtraKey;
  nameEn: string;
  nameZh: string;
  taglineEn: string;
  taglineZh: string;
  priceEn: string;
  priceZh: string;
  features: Feature[];
  oneOff?: number;
  monthly?: number;
  group?: "photo" | "booking";
};

function extraCards(): ExtraDef[] {
  return [
    {
      key: "gbp",
      nameEn: "Google Business Profile setup",
      nameZh: "谷歌商家档案设置",
      taglineEn: "One-off setup so you show up on Google Maps with the right details.",
      taglineZh: "一次性设置，让您正确出现在谷歌地图上。",
      priceEn: usd(search.gbpSetup),
      priceZh: usd(search.gbpSetup),
      oneOff: search.gbpSetup,
      features: [
        { en: "Create or claim the Business Profile", zh: "创建或认领商家档案" },
        { en: "Categories, hours, NAP and first photos", zh: "分类、营业时间、姓名地址电话、首批照片" },
        { en: "Website link and a starter post", zh: "挂网站链接 + 发一条基础帖" },
      ],
    },
    {
      key: "local",
      nameEn: "Local SEO",
      nameZh: "本地 SEO",
      taglineEn: "Monthly work so nearby customers keep finding you on Maps and search.",
      taglineZh: "按月经营，让附近客人持续在地图和搜索里找到您。",
      priceEn: `${usd(search.localSeoMonthly)}/mo`,
      priceZh: `${usd(search.localSeoMonthly)}/月`,
      monthly: search.localSeoMonthly,
      features: [
        { en: "Monthly GBP posts and review replies", zh: "每月发帖、回复评价" },
        { en: "Local / service-area page updates", zh: "本地与服务区域页面更新" },
        { en: "Rank tracking + plain-English monthly report", zh: "排名跟踪 + 通俗月报" },
      ],
    },
    {
      key: "ai",
      nameEn: "AI search optimisation",
      nameZh: "AI 搜索优化",
      taglineEn: "Help ChatGPT, Google AI Overviews and Perplexity recommend you.",
      taglineZh: "让 ChatGPT、谷歌 AI 概览、Perplexity 更容易推荐您。",
      priceEn: `${usd(search.aiSeoSetup)} + ${usd(search.aiSeoMonthly)}/mo`,
      priceZh: `${usd(search.aiSeoSetup)} + ${usd(search.aiSeoMonthly)}/月`,
      oneOff: search.aiSeoSetup,
      monthly: search.aiSeoMonthly,
      features: [
        { en: "Structured data + llms.txt", zh: "结构化数据 + llms.txt" },
        { en: "Up to 5 pages rewritten answer-ready", zh: "最多 5 个页面改成问答式" },
        { en: "Monthly refresh of AI-facing content", zh: "每月更新面向 AI 的内容" },
      ],
    },
    {
      key: "aiChat",
      nameEn: "AI customer chat",
      nameZh: "AI 客服",
      taglineEn: "Site chat trained on your services and FAQs — answers after hours, hands off when needed.",
      taglineZh: "按服务与常见问题训练的网站对话：下班也能答，需要时转人工。",
      priceEn: `${usd(aiChat.setup)} + ${usd(aiChat.monthly)}/mo`,
      priceZh: `${usd(aiChat.setup)} + ${usd(aiChat.monthly)}/月`,
      oneOff: aiChat.setup,
      monthly: aiChat.monthly,
      features: [
        { en: "Knowledge base from your site / notes", zh: "从网站或资料整理知识库" },
        { en: "EN / 中文 replies where needed", zh: "需要时中英都能答" },
        { en: "Lead capture + handoff to you", zh: "线索收集 + 转接给您" },
      ],
    },
    {
      key: "onpage",
      nameEn: "On-page SEO",
      nameZh: "页面 SEO",
      taglineEn: "For a site you already have — titles, meta and structure fixed page by page.",
      taglineZh: "已有网站：逐页修好 Title、Meta 和结构。",
      priceEn: `from ${usd(search.onPageFrom)}`,
      priceZh: `${usd(search.onPageFrom)} 起`,
      oneOff: search.onPageFrom,
      features: [
        { en: "Titles, descriptions and H1 order", zh: "Title、描述、H1 层级" },
        { en: "Alt text and internal links", zh: "图片 Alt 与内链" },
        { en: "Basic schema where it helps", zh: "需要处加基础结构化数据" },
      ],
    },
    {
      key: "adsSetup",
      nameEn: "Google Ads build",
      nameZh: "谷歌广告搭建",
      taglineEn: "Account setup, conversion tracking and the first campaigns.",
      taglineZh: "账号搭建、转化追踪与首批广告。",
      priceEn: usd(ads.setup),
      priceZh: usd(ads.setup),
      oneOff: ads.setup,
      features: [
        { en: "New account or audit of an existing one", zh: "新开账号或检查现有账号" },
        { en: "Call and form conversion tracking", zh: "电话与表单转化追踪" },
        { en: "First campaign structure and ads", zh: "首批广告结构与文案" },
      ],
    },
    {
      key: "adsMgmt",
      nameEn: "Google Ads management",
      nameZh: "谷歌广告月度管理",
      taglineEn: "Flat monthly fee — never a percentage of your ad spend.",
      taglineZh: "固定月费，不按广告预算抽成。",
      priceEn: `${usd(ads.monthly)}/mo`,
      priceZh: `${usd(ads.monthly)}/月`,
      monthly: ads.monthly,
      features: [
        { en: "Weekly optimisation and search-term checks", zh: "每周优化与搜索词检查" },
        { en: "Budget and bid adjustments", zh: "预算与出价调整" },
        { en: "Plain-English monthly report", zh: "通俗月报" },
      ],
    },
    {
      key: "photo12",
      nameEn: "Sydney shoot · 12 retouched",
      nameZh: "悉尼实拍 · 12 张精修",
      taglineEn: "One on-site visit in Greater Sydney — storefront, space and details.",
      taglineZh: "大悉尼上门拍摄一次：门头、空间与细节。",
      priceEn: usd(extras.photoShoot12),
      priceZh: usd(extras.photoShoot12),
      oneOff: extras.photoShoot12,
      group: "photo",
      features: [
        { en: "12 retouched images + RAW files", zh: "12 张精修 + 底片" },
        { en: "Commercial use for site and social", zh: "网站与社媒商用" },
        { en: "Matched grade for web and Maps", zh: "网站与地图统一色调" },
      ],
    },
    {
      key: "photo25",
      nameEn: "Sydney shoot · 25 retouched",
      nameZh: "悉尼实拍 · 25 张精修",
      taglineEn: "Wider coverage including service-process shots.",
      taglineZh: "覆盖更广，含更多服务过程镜头。",
      priceEn: usd(extras.photoShoot25),
      priceZh: usd(extras.photoShoot25),
      oneOff: extras.photoShoot25,
      group: "photo",
      features: [
        { en: "25 retouched images + RAW files", zh: "25 张精修 + 底片" },
        { en: "More process / team / detail coverage", zh: "更多过程、团队与细节" },
        { en: "Commercial use for site and social", zh: "网站与社媒商用" },
      ],
    },
    {
      key: "bookingBasic",
      nameEn: "Booking · email only",
      nameZh: "预约 · 仅邮件",
      taglineEn: "Guests request a booking; you approve or reject by email.",
      taglineZh: "客人提交预约，您用邮件确认或拒绝。",
      priceEn: usd(extras.bookingBasic),
      priceZh: usd(extras.bookingBasic),
      oneOff: extras.bookingBasic,
      group: "booking",
      features: [
        { en: "Guest request email to you", zh: "客人申请发到您邮箱" },
        { en: "Approve / reject from the email", zh: "在邮件里确认 / 拒绝" },
        { en: "Guest gets a confirmation email", zh: "客人收到确认邮件" },
      ],
    },
    {
      key: "bookingDb",
      nameEn: "Booking · with database",
      nameZh: "预约 · 含后台数据库",
      taglineEn: "Same flow, plus a backend to view and manage bookings.",
      taglineZh: "同样流程，另有后台可查看和管理预约记录。",
      priceEn: usd(extras.bookingDb),
      priceZh: usd(extras.bookingDb),
      oneOff: extras.bookingDb,
      group: "booking",
      features: [
        { en: "Everything in email-only booking", zh: "含「仅邮件」预约全部" },
        { en: "Backend list of bookings", zh: "后台预约列表" },
        { en: "Easier day-to-day management", zh: "日常管理更方便" },
      ],
    },
    {
      key: "bilingual",
      nameEn: "EN / 中文 toggle",
      nameZh: "中英双语切换",
      taglineEn: "Add a language toggle if your package doesn’t already include it.",
      taglineZh: "若所选套餐未含双语，可加购切换。",
      priceEn: `+${usd(extras.bilingual)}`,
      priceZh: `+${usd(extras.bilingual)}`,
      oneOff: extras.bilingual,
      features: [
        { en: "UI toggle that remembers the visitor’s choice", zh: "记住访客语言选择" },
        { en: "Meta written per language on key pages", zh: "主要页面分语言 Meta" },
        { en: "Included free in Growth and Flagship", zh: "成长版与尊享包已含" },
      ],
    },
    {
      key: "rush",
      nameEn: "Rush · 48h preview",
      nameZh: "加急 · 48 小时预览",
      taglineEn: "Jump the queue when your brief and assets are complete.",
      taglineZh: "资料齐全时优先排期，约 48 小时出预览。",
      priceEn: `+${usd(extras.rush)}`,
      priceZh: `+${usd(extras.rush)}`,
      oneOff: extras.rush,
      features: [
        { en: "Priority scheduling", zh: "优先排期" },
        { en: "Requires complete assets upfront", zh: "需事先备齐资料" },
      ],
    },
  ];
}

function pick(param: string | null, allowed: string[], fallback: string) {
  if (param && allowed.includes(param)) return param;
  return fallback;
}

function scrollToSection(id: string) {
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/** Pricing-page style card, used as a selectable option in a horizontal grid */
function SelectCard({
  selected,
  onSelect,
  name,
  tagline,
  price,
  was,
  note,
  features,
  highlight,
  badge,
  multi,
}: {
  selected: boolean;
  onSelect: () => void;
  name: string;
  tagline: string;
  price: string;
  was?: string;
  note?: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative flex flex-col text-left rounded-2xl p-4 xl:p-5 border transition-all duration-300 h-full min-w-0 ${
        selected
          ? "border-gradient ring-1 ring-accent/40 bg-accent/[0.04]"
          : highlight
            ? "border-white/15 bg-white/[0.03] hover:border-accent/30"
            : "border-white/10 bg-white/[0.02] hover:border-white/20"
      }`}
    >
      {badge && highlight && (
        <span className="absolute -top-2.5 left-3.5 px-2.5 py-0.5 rounded-full bg-accent text-studio text-[10px] font-semibold tracking-wide">
          {badge}
        </span>
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="headline text-[15px] xl:text-base pr-1 leading-snug">{name}</h3>
        <span
          className={`shrink-0 flex items-center justify-center mt-0.5 ${
            multi ? "w-[18px] h-[18px] rounded-[4px] border" : "w-[18px] h-[18px] rounded-full border"
          } ${selected ? "bg-accent border-accent text-studio" : "border-white/30"}`}
        >
          {selected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
        </span>
      </div>
      <p className="mt-2 text-[12px] xl:text-[13px] text-ink-muted leading-relaxed line-clamp-3">{tagline}</p>
      <div className="mt-3.5 flex items-baseline gap-1.5 flex-wrap">
        <span className={`headline text-[1.65rem] xl:text-[1.85rem] leading-none ${selected ? "gradient-text" : "text-ink"}`}>
          {price}
        </span>
        {was && <span className="text-[11px] text-ink-faint line-through">{was}</span>}
      </div>
      {note && <p className="mt-1.5 text-[10px] xl:text-[11px] text-accent/90 font-mono leading-snug">{note}</p>}
      <ul className="mt-3.5 space-y-1.5 list-none m-0 p-0 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-1.5 text-[11px] xl:text-[12px] text-ink-muted">
            <Check className="w-3 h-3 text-accent shrink-0 mt-0.5" strokeWidth={2.5} />
            <span className="leading-snug">{f}</span>
          </li>
        ))}
      </ul>
    </button>
  );
}

function SectionBlock({
  id,
  index,
  title,
  subtitle,
  children,
}: {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-white/[0.08] pt-12 sm:pt-14 first:border-0 first:pt-0">
      <p className="font-mono text-[11px] tracking-[0.2em] text-accent/80 mb-3">{index}</p>
      <h2 className="headline text-2xl sm:text-3xl tracking-tight h2-tint-cyan">{title}</h2>
      <p className="mt-3 text-ink-muted max-w-2xl leading-relaxed">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

const inputCls =
  "w-full rounded-2xl border border-white/12 bg-studio-card/80 px-4 py-3.5 text-base text-ink outline-none focus:border-accent/45 transition-colors placeholder:text-ink-faint";

export function Quote() {
  const { t, th, to, lang } = useLang();
  const zhCls = lang === "zh" ? "font-zh" : "";
  const [params] = useSearchParams();
  const sites = useMemo(() => websiteCards(), []);
  const cares = useMemo(() => careCards(), []);
  const extrasList = useMemo(() => extraCards(), []);
  const skipAutoScroll = useRef(true);

  const [website, setWebsite] = useState(() =>
    pick(params.get("website") ?? params.get("package"), sites.map((s) => s.value), "visual"),
  );
  const [carePlan, setCarePlan] = useState(() =>
    pick(params.get("care"), cares.map((c) => c.value), "none"),
  );
  const [ex, setEx] = useState<Extras>(() => {
    const e = emptyExtras();
    const seo = params.get("seo");
    if (seo === "gbp") e.gbp = true;
    if (seo === "local") e.local = true;
    if (seo === "gbp_local") {
      e.gbp = true;
      e.local = true;
    }
    if (seo === "ai") e.ai = true;
    if (seo === "onpage") e.onpage = true;
    const adsQ = params.get("ads");
    if (adsQ === "setup") e.adsSetup = true;
    if (adsQ === "mgmt") e.adsMgmt = true;
    if (adsQ === "both") {
      e.adsSetup = true;
      e.adsMgmt = true;
    }
    if (params.get("chat") === "yes") e.aiChat = true;
    return e;
  });

  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Allow first paint from URL params without jumping
  useEffect(() => {
    const id = window.setTimeout(() => {
      skipAutoScroll.current = false;
    }, 600);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (status === "done") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [status]);

  const totals = useMemo(() => {
    let oneOff = 0;
    let monthly = 0;
    const lines: { en: string; zh: string }[] = [];
    const site = sites.find((s) => s.value === website);
    if (site?.oneOff) {
      oneOff += site.oneOff;
      lines.push({ en: site.nameEn, zh: site.nameZh });
    } else if (site && site.value !== "none") {
      lines.push({ en: site.nameEn, zh: site.nameZh });
    }
    const c = cares.find((x) => x.value === carePlan);
    if (c?.monthly) {
      monthly += c.monthly;
      lines.push({ en: c.nameEn, zh: c.nameZh });
    }
    for (const def of extrasList) {
      if (!ex[def.key]) continue;
      if (def.oneOff) oneOff += def.oneOff;
      if (def.monthly) monthly += def.monthly;
      lines.push({ en: def.nameEn, zh: def.nameZh });
    }
    return { oneOff, monthly, lines };
  }, [website, carePlan, ex, sites, cares, extrasList]);

  const selectWebsite = (value: string) => {
    setWebsite(value);
    if (!skipAutoScroll.current) scrollToSection("quote-care");
  };

  const selectCare = (value: string) => {
    setCarePlan(value);
    if (!skipAutoScroll.current) scrollToSection("quote-extras");
  };

  const toggleExtra = (key: ExtraKey) => {
    setEx((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const def = extrasList.find((d) => d.key === key);
      if (def?.group === "photo" && next[key]) {
        next.photo12 = key === "photo12";
        next.photo25 = key === "photo25";
      }
      if (def?.group === "booking" && next[key]) {
        next.bookingBasic = key === "bookingBasic";
        next.bookingDb = key === "bookingDb";
      }
      return next;
    });
  };

  const goToDetails = () => {
    if (!skipAutoScroll.current) scrollToSection("quote-details");
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quote",
          website,
          care: carePlan,
          seo:
            ex.gbp && ex.local
              ? "gbp_local"
              : ex.gbp
                ? "gbp"
                : ex.local
                  ? "local"
                  : ex.ai
                    ? "ai"
                    : ex.onpage
                      ? "onpage"
                      : "none",
          ads: ex.adsSetup && ex.adsMgmt ? "both" : ex.adsSetup ? "setup" : ex.adsMgmt ? "mgmt" : "none",
          photo: ex.photo25 ? "25" : ex.photo12 ? "12" : "none",
          booking: ex.bookingDb ? "db" : ex.bookingBasic ? "basic" : "none",
          bilingual: ex.bilingual ? "yes" : "none",
          rush: ex.rush ? "yes" : "none",
          chat: ex.aiChat ? "yes" : "none",
          name,
          business,
          email,
          phone,
          notes,
          oneOff: totals.oneOff,
          monthly: totals.monthly,
          lines: totals.lines.map((l) => l.en),
          lang,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error || t("Submit failed. Please email us.", "提交失败，请发邮件联系我们。"));
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setError(
        t(
          "Network error. Please email lvisualweb.studio@gmail.com",
          "网络错误，请发邮件到 lvisualweb.studio@gmail.com",
        ),
      );
    }
  }

  if (status === "done") {
    const nextSteps = [
      {
        n: "1",
        en: "We review your enquiry",
        zh: "我们查看您的需求",
        dEn: "We read the packages and notes you submitted.",
        dZh: "先看您勾选的套餐与备注。",
      },
      {
        n: "2",
        en: "We get in touch",
        zh: "我们联系您",
        dEn: "Email or WhatsApp within one business day.",
        dZh: "一个工作日内邮件、电话或微信回复。",
      },
      {
        n: "3",
        en: "We confirm a fixed price",
        zh: "书面确认一口价",
        dEn: "Clear scope in writing — no obligation until you say yes.",
        dZh: "范围写清楚；您确认前不强制签约。",
      },
    ];
    return (
      <div className="pt-28 sm:pt-32 pb-20 sm:pb-24 min-h-screen">
        <div className="page-container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className={`text-display-lg headline max-w-3xl tracking-tight h2-tint-cyan ${zhCls}`}>
              {th("Thank you. We’ve received your enquiry.", "谢谢，我们已经收到您的需求。")}
            </h1>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t("Enquiry received", "已收到需求")}
            </span>
            <p className={`mt-6 text-body-lg text-ink-muted max-w-2xl leading-relaxed ${zhCls}`}>
                {t(
                  `We’ll reply within one business day with a fixed price in writing. A confirmation is on its way to ${email}.`,
                  `我们会在一个工作日内回复，并给出书面一口价。确认邮件已发送到 ${email}。`,
                )}
            </p>

            <div className={`mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 max-w-2xl ${zhCls}`}>
              <p className="text-ink leading-relaxed">
                {t(
                  "Thanks for getting in touch. We’ll review what you selected and come back with a clear next step.",
                  "谢谢您联系我们。我们会先看您选好的内容，再给出清晰的下一步与价格。",
                )}
              </p>
              <p className="mt-4 text-sm text-ink-muted leading-relaxed">
                {t(
                  `So our reply doesn’t go missing: add ${brand.email} to your contacts (and check spam once).`,
                  `为免回复进垃圾箱，请把 ${brand.email} 加到通讯录，并留意垃圾邮件文件夹。`,
                )}
              </p>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                {t(
                  "In a hurry? Reply to the confirmation email or message us on WhatsApp using the number you left.",
                  "着急的话，直接回复确认邮件，或加微信 gary0092（请备注店名）。",
                )}
              </p>
            </div>

            <h2 className={`headline text-2xl mt-14 mb-6 ${zhCls}`}>{th("What happens next?", "接下来会怎样？")}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {nextSteps.map((s) => (
                <div key={s.n} className="rounded-2xl p-6 border border-white/10 bg-white/[0.02]">
                  <span className="inline-flex w-8 h-8 rounded-full bg-accent/15 text-accent font-mono text-sm items-center justify-center mb-4">
                    {s.n}
                  </span>
                  <h3 className={`headline text-lg ${zhCls}`}>{th(s.en, s.zh)}</h3>
                  <p className={`mt-2 text-sm text-ink-muted leading-relaxed ${zhCls}`}>{th(s.dEn, s.dZh)}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to={to("/work")} className="btn-glow">
                {t("View recent projects", "查看近期案例")}
                <ArrowUpRight className="w-5 h-5 relative z-10" />
              </Link>
              <Link to={to("/")} className="btn-outline">
                {t("Back to home", "返回首页")}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const sitePackages = sites.filter((s) => s.value !== "none");
  const siteSkip = sites.find((s) => s.value === "none");

  return (
    <div className="pt-28 sm:pt-32 pb-36 lg:pb-28 min-h-screen">
      <div className="page-container">
        <Link
          to={to("/pricing")}
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition mb-10"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          {t("Back to pricing", "返回价格页")}
        </Link>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="label-mono mb-4">{t("Configure", "配置报价")}</p>
          <h1 className={`text-display-lg headline tracking-tight h2-tint-violet ${zhCls}`}>
            {th("Configure your project", "配置您的项目")}
          </h1>
          <p className={`mt-4 text-ink-muted text-[17px] leading-relaxed ${zhCls}`}>
            {t(
              "Pick a card — we’ll scroll you to the next choice. The estimate updates as you go.",
              "点选卡片，页面会滚到下一项。预估随选择实时更新。",
            )}
          </p>
        </motion.div>

        {/* Full-width config — estimate floats, so cards can use the whole row */}
        <form id="quote-form" onSubmit={onSubmit} className="mt-12 lg:mt-14 space-y-2">
          <SectionBlock
            id="quote-website"
            index="01"
            title={t("Choose your website", "选择建站套餐")}
            subtitle={t(
              "Same four packages as pricing. One row on desktop — tap and we scroll to care.",
              "与价格页同一套四档。桌面端一行排开，点选后滚到维护。",
            )}
          >
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 xl:gap-4 ${zhCls}`}>
              {sitePackages.map((s) => (
                <SelectCard
                  key={s.value}
                  selected={website === s.value}
                  onSelect={() => selectWebsite(s.value)}
                  name={t(s.nameEn, s.nameZh)}
                  tagline={t(s.taglineEn, s.taglineZh)}
                  price={t(s.priceEn, s.priceZh)}
                  was={s.was}
                  note={s.noteEn ? t(s.noteEn, s.noteZh) : undefined}
                  features={s.features.map((f) => t(f.en, f.zh))}
                  highlight={s.highlight}
                  badge={s.badgeEn ? t(s.badgeEn, s.badgeZh) : undefined}
                />
              ))}
            </div>
            {siteSkip && (
              <button
                type="button"
                onClick={() => selectWebsite("none")}
                className={`mt-4 w-full rounded-2xl border px-5 py-4 text-left transition-all flex items-center justify-between gap-4 ${
                  website === "none"
                    ? "border-accent/50 bg-accent/[0.07]"
                    : "border-white/10 hover:border-white/20"
                } ${zhCls}`}
              >
                <span>
                  <span className="block font-semibold text-ink">{t(siteSkip.nameEn, siteSkip.nameZh)}</span>
                  <span className="block text-sm text-ink-muted mt-1">{t(siteSkip.taglineEn, siteSkip.taglineZh)}</span>
                </span>
                <span
                  className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center ${
                    website === "none" ? "bg-accent border-accent text-studio" : "border-white/30"
                  }`}
                >
                  {website === "none" && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
              </button>
            )}
          </SectionBlock>

          <SectionBlock
            id="quote-care"
            index="02"
            title={t("Choose care & hosting", "选择托管与维护")}
            subtitle={t(
              "Four options in one row. Optional — tap and we scroll to extras.",
              "四个选项一行排开。可选；点选后滚到加购。",
            )}
          >
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 xl:gap-4 ${zhCls}`}>
              {cares.map((c) => (
                <SelectCard
                  key={c.value}
                  selected={carePlan === c.value}
                  onSelect={() => selectCare(c.value)}
                  name={t(c.nameEn, c.nameZh)}
                  tagline={t(c.taglineEn, c.taglineZh)}
                  price={t(c.priceEn, c.priceZh)}
                  note={c.noteEn ? t(c.noteEn, c.noteZh) : undefined}
                  features={c.features.map((f) => t(f.en, f.zh))}
                  highlight={c.highlight}
                  badge={c.badgeEn ? t(c.badgeEn, c.badgeZh) : undefined}
                />
              ))}
            </div>
          </SectionBlock>

          <SectionBlock
            id="quote-extras"
            index="03"
            title={t("Add extras", "加购项")}
            subtitle={t(
              "SEO, ads, Sydney photography, booking — tick what you need.",
              "SEO、广告、悉尼实拍、预约 — 需要的勾上。",
            )}
          >
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 xl:gap-4 ${zhCls}`}>
              {extrasList.map((item) => (
                <SelectCard
                  key={item.key}
                  multi
                  selected={ex[item.key]}
                  onSelect={() => toggleExtra(item.key)}
                  name={t(item.nameEn, item.nameZh)}
                  tagline={t(item.taglineEn, item.taglineZh)}
                  price={t(item.priceEn, item.priceZh)}
                  features={item.features.map((f) => t(f.en, f.zh))}
                />
              ))}
            </div>
            <button type="button" onClick={goToDetails} className="btn-pricing group mt-8">
              <span className="btn-pricing-shine" aria-hidden />
              {t("Continue to your details", "继续填写联系方式")}
              <ArrowUpRight className="w-5 h-5 relative z-10" />
            </button>
          </SectionBlock>

          <SectionBlock
            id="quote-details"
            index="04"
            title={t("Your details", "您的联系方式")}
            subtitle={t(
              "Submit and we’ll reply within one business day with a fixed price in writing.",
              "提交后，我们会在一个工作日内书面确认一口价。",
            )}
          >
            <div className={`space-y-4 max-w-2xl ${zhCls}`}>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-ink-muted mb-2 block">{t("Full name *", "姓名 *")}</span>
                  <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
                </label>
                <label className="block">
                  <span className="text-sm text-ink-muted mb-2 block">{t("Business name", "店名 / 公司")}</span>
                  <input className={inputCls} value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" />
                </label>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-ink-muted mb-2 block">{t("Email *", "邮箱 *")}</span>
                  <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                </label>
                <label className="block">
                  <span className="text-sm text-ink-muted mb-2 block">{t("Phone / WhatsApp *", "电话 / 微信 *")}</span>
                  <input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} required autoComplete="tel" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm text-ink-muted mb-2 block">{t("Notes", "备注")}</span>
                <textarea className={`${inputCls} min-h-[100px] resize-y`} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              {error && (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="btn-glow disabled:opacity-60">
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin relative z-10" />
                    {t("Sending…", "提交中…")}
                  </>
                ) : (
                  <>
                    {t("Submit for fixed price", "提交拿一口价")}
                    <ArrowUpRight className="w-5 h-5 relative z-10" />
                  </>
                )}
              </button>
              <p className="text-sm text-ink-muted">
                {t("Not sure what to pick? ", "不确定选哪个？")}
                <Link to={to("/#contact")} className="text-accent hover:underline">
                  {t("Just send us a message instead →", "直接给我们留言 →")}
                </Link>
              </p>
            </div>
          </SectionBlock>
        </form>
      </div>

      {/* Bottom estimate bar — full-width cards stay one row; bar never steals column space */}
      <div className="fixed z-40 bottom-0 inset-x-0 border-t border-white/10 bg-studio/92 backdrop-blur-xl">
        <div className="page-container py-3.5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className={`label-mono text-[10px] mb-1 hidden sm:block ${zhCls}`}>{t("Your estimate", "当前预估")}</p>
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className={`headline text-2xl sm:text-[1.75rem] leading-none gradient-text ${zhCls}`}>
                {usd(totals.oneOff)}
              </span>
              <span className={`text-sm text-ink-faint ${zhCls}`}>
                {t("one-off", "一次性")}
                <span className="mx-1.5 text-white/20">·</span>
                {usd(totals.monthly)}
                {t("/mo", "/月")}
              </span>
            </div>
            {totals.lines.length > 0 && (
              <p className={`mt-1 text-[11px] text-ink-faint truncate max-w-[52vw] sm:max-w-xl hidden sm:block ${zhCls}`}>
                {totals.lines.map((l) => t(l.en, l.zh)).join(" · ")}
              </p>
            )}
          </div>
          <button
            type="submit"
            form="quote-form"
            disabled={status === "sending"}
            className="btn-glow !py-2.5 !px-5 !text-sm shrink-0 disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin relative z-10" />
                {t("Sending…", "提交中…")}
              </>
            ) : (
              <>
                {t("Submit for fixed price", "提交拿一口价")}
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
