/**
 * Pricing page catalogue — care, SEO, ads, add-ons.
 * Website package detail still lives in pricing.ts (feature accordions).
 */
import { ads, aiChat, care, extras, search, usd, websiteList } from "./catalog";
import { priceNow, promoActive, PROMO } from "./promo";

export type Bi = { en: string; zh: string };

export type PriceCard = {
  id: string;
  name: Bi;
  tagline: Bi;
  /** Main price line shown large */
  price: Bi;
  /** Optional struck-through list / secondary */
  was?: string;
  note?: Bi;
  highlight?: boolean;
  badge?: Bi;
  features: Bi[];
};

export const categoryTabs: { id: string; en: string; zh: string }[] = [
  { id: "websites", en: "Websites", zh: "建站套餐" },
  { id: "care", en: "Care & hosting", zh: "托管维护" },
  { id: "seo", en: "SEO & AI search", zh: "SEO 与 AI 搜索" },
  { id: "ai-chat", en: "AI chat", zh: "AI 客服" },
  { id: "ads", en: "Google Ads", zh: "谷歌广告" },
  { id: "addons", en: "Add-ons", zh: "加购项" },
];

export function websiteCards(): PriceCard[] {
  const deal = promoActive();
  const mk = (id: string, list: number, name: Bi, tagline: Bi, features: Bi[], highlight?: boolean) => ({
    id,
    name,
    tagline,
    price: { en: usd(priceNow(list)), zh: usd(priceNow(list)) },
    was: deal ? usd(list) : undefined,
    note: deal
      ? {
          en: `${PROMO.nameEn} −$${PROMO.off} · until ${PROMO.endsLabelEn}`,
          zh: `${PROMO.nameZh} 立减 $${PROMO.off} · 至 ${PROMO.endsLabelZh}`,
        }
      : undefined,
    highlight,
    badge: highlight ? { en: "Most popular", zh: "最受欢迎" } : undefined,
    features,
  });

  return [
    mk(
      "essential",
      websiteList.essential,
      { en: "Essential Refresh", zh: "基础焕新" },
      { en: "Up to 5 pages · you supply photos · on-page basics", zh: "最多 5 页 · 您提供图片 · 页面基础 SEO" },
      [
        { en: "Mobile-first site, tap-to-call, contact form", zh: "手机优先、一键拨号、联系表单" },
        { en: "Titles, meta, sitemap, robots", zh: "Title、Meta、sitemap、robots" },
        { en: "3 revision rounds · preview in 3 business days", zh: "3 轮修改 · 3 个工作日出预览" },
      ],
    ),
    mk(
      "standard",
      websiteList.standard,
      { en: "Standard Launch", zh: "标准上线" },
      { en: "Essential + Search Console + local SEO starter", zh: "基础焕新 + 收录工具 + 本地 SEO 起步" },
      [
        { en: "Everything in Essential", zh: "含基础焕新全部内容" },
        { en: "Search Console, indexing, LocalBusiness schema", zh: "Search Console、收录、结构化数据" },
        { en: "GBP photo upload + local keyword pass", zh: "GBP 上图 + 本地词写入" },
        { en: "FAQ + simple quote entry", zh: "FAQ + 即时报价入口" },
      ],
    ),
    mk(
      "visual",
      websiteList.visual,
      { en: "Growth Site", zh: "成长版网站" },
      { en: "Standard + brand polish + bilingual key pages", zh: "标准上线 + 视觉打磨 + 主要页面双语" },
      [
        { en: "Everything in Standard Launch", zh: "含标准上线全部内容" },
        { en: "Refined layout, palette and type", zh: "更精致的版式、配色与字体" },
        { en: "EN / 中文 toggle on key pages", zh: "主要页面中英切换" },
        { en: "Testimonial strip · 4 revision rounds", zh: "客户评价展示 · 4 轮修改" },
      ],
      true,
    ),
    mk(
      "flagship",
      websiteList.flagship,
      { en: "Flagship", zh: "品牌尊享" },
      { en: "Growth + advanced local SEO + first-month care", zh: "成长版 + 进阶本地 SEO + 首月维护" },
      [
        { en: "Everything in Growth Site", zh: "含成长版全部内容" },
        { en: "GBP deep audit, bilingual copy, 2nd local page", zh: "GBP 深度体检、双语简介、第 2 套区域页" },
        { en: "Advanced schema · 30-day Search Console review", zh: "进阶结构化数据 · 30 天收录复查" },
        { en: "First month Care Lite complimentary", zh: "赠送首月 Lite 维护" },
      ],
    ),
  ];
}

export function careCards(): PriceCard[] {
  const annual = (m: number) => Math.round((m * care.annualMonthsPaid) / 12);
  return [
    {
      id: "care-lite",
      name: { en: "Care Lite", zh: "维护 Lite" },
      tagline: { en: "Hosting, SSL, backups and uptime", zh: "托管、SSL、备份与在线监控" },
      price: { en: `${usd(care.lite)}/mo`, zh: `${usd(care.lite)}/月` },
      note: {
        en: `or ${usd(annual(care.lite))}/mo billed yearly (2 months free)`,
        zh: `年付折合 ${usd(annual(care.lite))}/月（相当于免 2 个月）`,
      },
      features: [
        { en: "Hosting + free SSL", zh: "网站托管 + 免费 SSL" },
        { en: "Daily backups kept 30 days", zh: "每日备份，保留 30 天" },
        { en: "Uptime monitoring", zh: "在线监控" },
        { en: "Month-to-month, cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
    {
      id: "care-plus",
      name: { en: "Care Plus", zh: "维护 Plus" },
      tagline: { en: "Lite + up to 30 min content changes each month", zh: "Lite + 每月最多 30 分钟内容修改" },
      price: { en: `${usd(care.plus)}/mo`, zh: `${usd(care.plus)}/月` },
      note: {
        en: `or ${usd(annual(care.plus))}/mo billed yearly (2 months free)`,
        zh: `年付折合 ${usd(annual(care.plus))}/月（相当于免 2 个月）`,
      },
      highlight: true,
      badge: { en: "Recommended", zh: "推荐" },
      features: [
        { en: "Everything in Care Lite", zh: "含 Lite 全部内容" },
        { en: "Up to 30 minutes of text/image changes each month", zh: "每月最多 30 分钟文案/图片修改" },
        { en: "Priority reply within one business day", zh: "一个工作日内优先回复" },
        { en: "Month-to-month, cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
    {
      id: "care-pro",
      name: { en: "Care Pro", zh: "维护 Pro" },
      tagline: { en: "Plus + up to 60 min changes · staging when needed", zh: "Plus + 每月最多 60 分钟修改 · 需要时可开测试环境" },
      price: { en: `${usd(care.pro)}/mo`, zh: `${usd(care.pro)}/月` },
      note: {
        en: `or ${usd(annual(care.pro))}/mo billed yearly (2 months free)`,
        zh: `年付折合 ${usd(annual(care.pro))}/月（相当于免 2 个月）`,
      },
      features: [
        { en: "Everything in Care Plus", zh: "含 Plus 全部内容" },
        { en: "Up to 60 minutes of changes each month", zh: "每月最多 60 分钟修改" },
        { en: "Staging / preview for larger edits when needed", zh: "较大改动时可开测试预览" },
        { en: "Month-to-month, cancel anytime", zh: "按月续费，随时可停" },
      ],
    },
    {
      id: "care-job",
      name: { en: "Small jobs", zh: "零散小改" },
      tagline: { en: "One-off changes billed in 30-minute blocks", zh: "单次修改，按 30 分钟计费" },
      price: { en: `${usd(care.smallJobPer30Min)} / 30 min`, zh: `${usd(care.smallJobPer30Min)} / 30 分钟` },
      features: [
        { en: "Text and image swaps, new pages, fixes", zh: "改文案、换图、加页、修问题" },
        { en: "We estimate the blocks and confirm before starting", zh: "先估算时长，确认后再开工" },
        { en: "No monthly plan required", zh: "不需要月费计划" },
      ],
    },
  ];
}

export function seoCards(): PriceCard[] {
  return [
    {
      id: "gbp",
      name: { en: "Google Business Profile setup", zh: "谷歌商家档案设置" },
      tagline: { en: "One-off setup so you show up on Maps", zh: "一次性设置，让你出现在谷歌地图上" },
      price: { en: usd(search.gbpSetup), zh: usd(search.gbpSetup) },
      note: { en: "one-off", zh: "一次性" },
      features: [
        { en: "Create or claim your Business Profile", zh: "创建或认领商家档案" },
        { en: "Categories, hours, NAP, first photos", zh: "分类、营业时间、姓名地址电话、首批照片" },
        { en: "Website link and basic posts", zh: "网站链接与基础发帖" },
      ],
    },
    {
      id: "local-seo",
      name: { en: "Local SEO", zh: "本地 SEO" },
      tagline: { en: "Monthly care for Maps and local search", zh: "按月经营地图排名与本地搜索" },
      price: { en: `${usd(search.localSeoMonthly)}/mo`, zh: `${usd(search.localSeoMonthly)}/月` },
      note: {
        en: `Setup from ${usd(search.gbpSetup)} if you do not have a profile yet`,
        zh: `若还没有商家档案，设置费 ${usd(search.gbpSetup)} 起`,
      },
      highlight: true,
      badge: { en: "Most popular", zh: "最受欢迎" },
      features: [
        { en: "Monthly GBP posts and review replies", zh: "每月发帖、回复评价" },
        { en: "Local pages / service-area updates", zh: "本地页面与服务区域更新" },
        { en: "Rank tracking + plain-English monthly report", zh: "排名跟踪 + 通俗月报" },
      ],
    },
    {
      id: "ai-seo",
      name: { en: "AI search optimisation", zh: "AI 搜索优化（GEO）" },
      tagline: { en: "Get found in ChatGPT, AI Overviews and Perplexity", zh: "让 ChatGPT、谷歌 AI 概览、Perplexity 更容易推荐你" },
      price: {
        en: `${usd(search.aiSeoSetup)} setup · ${usd(search.aiSeoMonthly)}/mo`,
        zh: `${usd(search.aiSeoSetup)} 设置 · ${usd(search.aiSeoMonthly)}/月`,
      },
      features: [
        { en: "Structured data + llms.txt", zh: "结构化数据 + llms.txt" },
        { en: "Up to 5 pages rewritten answer-ready", zh: "最多 5 个页面改成问答式" },
        { en: "Monthly refresh of AI-facing content", zh: "每月更新面向 AI 的内容" },
      ],
    },
    {
      id: "onpage",
      name: { en: "On-page SEO (existing site)", zh: "页面 SEO（已有网站）" },
      tagline: { en: "Titles, meta and structure fixed page by page", zh: "逐页修好 Title、Meta 和结构" },
      price: { en: `From ${usd(search.onPageFrom)}`, zh: `${usd(search.onPageFrom)} 起` },
      note: { en: "one-off · scoped to page count", zh: "一次性 · 按页数报价" },
      features: [
        { en: "Titles, descriptions and H1 order", zh: "Title、描述、H1 层级" },
        { en: "Alt text and internal links", zh: "图片 Alt 与内链" },
        { en: "Basic schema where it helps", zh: "需要处加基础结构化数据" },
      ],
    },
  ];
}

export function aiChatCards(): PriceCard[] {
  return [
    {
      id: "ai-chat-setup",
      name: { en: "AI chat setup", zh: "AI 客服搭建" },
      tagline: {
        en: "Train the assistant on your services, hours, areas and FAQs, then embed it on the site",
        zh: "用您的服务、营业时间、服务区域和常见问题训练，再嵌到网站上",
      },
      price: { en: usd(aiChat.setup), zh: usd(aiChat.setup) },
      note: { en: "one-off", zh: "一次性" },
      features: [
        { en: "Knowledge base from your site / notes", zh: "从网站或资料整理知识库" },
        { en: "EN / 中文 replies where needed", zh: "需要时中英都能答" },
        { en: "Handoff to email / WhatsApp when unsure", zh: "不确定时转邮件 / WhatsApp" },
      ],
    },
    {
      id: "ai-chat-monthly",
      name: { en: "AI chat monthly", zh: "AI 客服月费" },
      tagline: {
        en: "Keep the assistant updated and answering after hours",
        zh: "持续更新问答，下班也能接待询盘",
      },
      price: { en: `${usd(aiChat.monthly)}/mo`, zh: `${usd(aiChat.monthly)}/月` },
      highlight: true,
      badge: { en: "Month-to-month", zh: "按月续费" },
      note: { en: "Cancel anytime · usage within fair limits", zh: "随时可停 · 合理用量内" },
      features: [
        { en: "After-hours answers to common questions", zh: "下班时段回答常见问题" },
        { en: "Monthly knowledge refresh", zh: "每月更新知识库" },
        { en: "Lead capture into your inbox", zh: "线索发到您邮箱" },
      ],
    },
  ];
}

export function adsCards(): PriceCard[] {
  return [
    {
      id: "ads-build",
      name: { en: "Google Ads campaign build", zh: "谷歌广告搭建" },
      tagline: { en: "Account setup, tracking and first campaigns", zh: "账号搭建、转化追踪与首批广告" },
      price: { en: usd(ads.setup), zh: usd(ads.setup) },
      note: { en: "one-off · ad spend paid to Google separately", zh: "一次性 · 广告费另付给谷歌" },
      features: [
        { en: "New account or audit of an existing one", zh: "新开账号或检查现有账号" },
        { en: "Call and form conversion tracking", zh: "电话与表单转化追踪" },
        { en: "First campaign structure and ads", zh: "首批广告结构与文案" },
      ],
    },
    {
      id: "ads-mgmt",
      name: { en: "Monthly Ads management", zh: "广告月度管理" },
      tagline: { en: "Flat fee — never a percentage of your spend", zh: "固定管理费，不按广告预算抽成" },
      price: { en: `${usd(ads.monthly)}/mo`, zh: `${usd(ads.monthly)}/月` },
      highlight: true,
      badge: { en: "Flat fee", zh: "固定费用" },
      features: [
        { en: "Weekly optimisation and search-term checks", zh: "每周优化与搜索词检查" },
        { en: "Budget and bid adjustments", zh: "预算与出价调整" },
        { en: "Plain-English monthly report", zh: "通俗月报" },
      ],
    },
  ];
}

export type AddOnRow = {
  name: Bi;
  price: Bi;
  note: Bi;
  group: Bi;
};

export function addOnRows(): AddOnRow[] {
  return [
    {
      group: { en: "Sydney photography (optional)", zh: "悉尼实拍（可选）" },
      name: { en: "On-site shoot · 12 retouched", zh: "上门实拍 · 12 张精修" },
      price: { en: usd(extras.photoShoot12), zh: usd(extras.photoShoot12) },
      note: { en: "Sydney only · RAW + retouched · site & social use", zh: "仅限悉尼 · 底片+精修 · 网站与社媒可用" },
    },
    {
      group: { en: "Sydney photography (optional)", zh: "悉尼实拍（可选）" },
      name: { en: "On-site shoot · 25 retouched", zh: "上门实拍 · 25 张精修" },
      price: { en: usd(extras.photoShoot25), zh: usd(extras.photoShoot25) },
      note: { en: "Sydney only · more service-process coverage", zh: "仅限悉尼 · 含更多服务过程镜头" },
    },
    {
      group: { en: "Booking & forms", zh: "预约与表单" },
      name: { en: "Booking system · email only", zh: "预约系统 · 仅邮件通知" },
      price: { en: usd(extras.bookingBasic), zh: usd(extras.bookingBasic) },
      note: { en: "Guest request → your email · confirm/reject by email", zh: "客人申请发到邮箱 · 邮件确认/拒绝" },
    },
    {
      group: { en: "Booking & forms", zh: "预约与表单" },
      name: { en: "Booking system · with database", zh: "预约系统 · 含后台数据库" },
      price: { en: usd(extras.bookingDb), zh: usd(extras.bookingDb) },
      note: { en: "View and manage bookings in a backend", zh: "可在后台查看和管理预约记录" },
    },
    {
      group: { en: "New build extras", zh: "新站加购" },
      name: { en: "EN / 中文 bilingual toggle", zh: "中英双语切换" },
      price: { en: `+${usd(extras.bilingual)}`, zh: `+${usd(extras.bilingual)}` },
      note: { en: "Included in Growth and Flagship", zh: "成长版与尊享包已含" },
    },
    {
      group: { en: "New build extras", zh: "新站加购" },
      name: { en: "Rush · 48h preview", zh: "加急 · 48 小时出预览" },
      price: { en: `+${usd(extras.rush)}`, zh: `+${usd(extras.rush)}` },
      note: { en: "When brief and assets are complete", zh: "资料齐全时优先排期" },
    },
    {
      group: { en: "New build extras", zh: "新站加购" },
      name: { en: "Extra page", zh: "额外页面" },
      price: { en: `+${usd(extras.extraPage)}/page`, zh: `+${usd(extras.extraPage)}/页` },
      note: { en: "From the 6th page", zh: "第 6 页起" },
    },
    {
      group: { en: "New build extras", zh: "新站加购" },
      name: { en: "Business email setup", zh: "企业邮箱设置" },
      price: { en: usd(extras.businessEmailSetup), zh: usd(extras.businessEmailSetup) },
      note: { en: "Mailbox on your domain · provider fees separate", zh: "绑定您的域名 · 邮箱服务商费用另计" },
    },
    {
      group: { en: "Online store", zh: "在线商店" },
      name: { en: "eCommerce / product catalogue", zh: "电商 / 产品目录" },
      price: { en: "Custom quote", zh: "定制报价" },
      note: { en: "Scoped after a short call", zh: "沟通需求后单独报价" },
    },
  ];
}

export const paymentTermsFresh: Bi[] = [
  {
    en: "40% deposit to start · 60% within 7 days after you approve the preview",
    zh: "先付 40% 定金开工 · 预览验收后 7 日内付 60% 尾款",
  },
  {
    en: "Website package prices above are AUD. Domain registration is paid by you to the registrar (~$20–50/yr).",
    zh: "以上建站价格为澳元。域名注册费由您付给注册商（常见约 $20–50/年）。",
  },
  {
    en: "Your domain is registered in your business name. After full payment you get a commercial licence to use the deliverables for your business.",
    zh: "域名登记在您名下。付清全款后，您获得交付内容用于自己业务的商业使用授权。",
  },
  {
    en: "Care plans are month-to-month. Annual billing saves 2 months.",
    zh: "维护按月续费。年付相当于免 2 个月。",
  },
  {
    en: "Sydney photography is optional and only available in Greater Sydney.",
    zh: "实拍摄影为可选加购，仅限大悉尼地区。",
  },
];
