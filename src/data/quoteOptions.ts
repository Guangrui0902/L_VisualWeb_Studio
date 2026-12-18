/**
 * Dropdown options + live estimate for the quote form.
 * Prices come from catalog.ts / promo.ts.
 */
import { ads, care, extras, search, usd, websiteList } from "./catalog";
import { priceNow, promoActive, PROMO } from "./promo";

export type Opt = { value: string; en: string; zh: string; oneOff?: number; monthly?: number };

export const websiteOpts: Opt[] = [
  { value: "none", en: "Not sure / discuss later", zh: "还不确定 / 稍后聊" },
  {
    value: "essential",
    en: `Essential Refresh — ${usd(priceNow(websiteList.essential))}`,
    zh: `基础焕新 — ${usd(priceNow(websiteList.essential))}`,
    oneOff: priceNow(websiteList.essential),
  },
  {
    value: "standard",
    en: `Standard Launch — ${usd(priceNow(websiteList.standard))}`,
    zh: `标准上线 — ${usd(priceNow(websiteList.standard))}`,
    oneOff: priceNow(websiteList.standard),
  },
  {
    value: "visual",
    en: `Growth Site — ${usd(priceNow(websiteList.visual))} · most popular`,
    zh: `成长版网站 — ${usd(priceNow(websiteList.visual))} · 最受欢迎`,
    oneOff: priceNow(websiteList.visual),
  },
  {
    value: "flagship",
    en: `Flagship — ${usd(priceNow(websiteList.flagship))}`,
    zh: `品牌尊享 — ${usd(priceNow(websiteList.flagship))}`,
    oneOff: priceNow(websiteList.flagship),
  },
  { value: "custom", en: "Something else / redesign — custom quote", zh: "其他 / 改版 — 定制报价" },
];

export const careOpts: Opt[] = [
  { value: "none", en: "No care plan for now", zh: "暂时不需要维护" },
  {
    value: "lite",
    en: `Care Lite — ${usd(care.lite)}/mo`,
    zh: `维护 Lite — ${usd(care.lite)}/月`,
    monthly: care.lite,
  },
  {
    value: "plus",
    en: `Care Plus — ${usd(care.plus)}/mo · recommended`,
    zh: `维护 Plus — ${usd(care.plus)}/月 · 推荐`,
    monthly: care.plus,
  },
  {
    value: "pro",
    en: `Care Pro — ${usd(care.pro)}/mo`,
    zh: `维护 Pro — ${usd(care.pro)}/月`,
    monthly: care.pro,
  },
];

export const seoOpts: Opt[] = [
  { value: "none", en: "No SEO add-on", zh: "不需要 SEO 加购" },
  {
    value: "gbp",
    en: `Google Business Profile setup — ${usd(search.gbpSetup)}`,
    zh: `谷歌商家档案设置 — ${usd(search.gbpSetup)}`,
    oneOff: search.gbpSetup,
  },
  {
    value: "local",
    en: `Local SEO — ${usd(search.localSeoMonthly)}/mo`,
    zh: `本地 SEO — ${usd(search.localSeoMonthly)}/月`,
    monthly: search.localSeoMonthly,
  },
  {
    value: "gbp_local",
    en: `GBP setup + Local SEO — ${usd(search.gbpSetup)} + ${usd(search.localSeoMonthly)}/mo`,
    zh: `商家档案 + 本地 SEO — ${usd(search.gbpSetup)} + ${usd(search.localSeoMonthly)}/月`,
    oneOff: search.gbpSetup,
    monthly: search.localSeoMonthly,
  },
  {
    value: "ai",
    en: `AI search — ${usd(search.aiSeoSetup)} + ${usd(search.aiSeoMonthly)}/mo`,
    zh: `AI 搜索优化 — ${usd(search.aiSeoSetup)} + ${usd(search.aiSeoMonthly)}/月`,
    oneOff: search.aiSeoSetup,
    monthly: search.aiSeoMonthly,
  },
  {
    value: "onpage",
    en: `On-page SEO (existing site) — from ${usd(search.onPageFrom)}`,
    zh: `页面 SEO（已有网站）— ${usd(search.onPageFrom)} 起`,
    oneOff: search.onPageFrom,
  },
];

export const adsOpts: Opt[] = [
  { value: "none", en: "No Google Ads for now", zh: "暂时不需要谷歌广告" },
  {
    value: "setup",
    en: `Campaign build — ${usd(ads.setup)}`,
    zh: `广告搭建 — ${usd(ads.setup)}`,
    oneOff: ads.setup,
  },
  {
    value: "mgmt",
    en: `Monthly management — ${usd(ads.monthly)}/mo`,
    zh: `月度管理 — ${usd(ads.monthly)}/月`,
    monthly: ads.monthly,
  },
  {
    value: "both",
    en: `Build + management — ${usd(ads.setup)} + ${usd(ads.monthly)}/mo`,
    zh: `搭建 + 管理 — ${usd(ads.setup)} + ${usd(ads.monthly)}/月`,
    oneOff: ads.setup,
    monthly: ads.monthly,
  },
];

export const photoOpts: Opt[] = [
  { value: "none", en: "No photography", zh: "不需要实拍" },
  {
    value: "12",
    en: `Sydney shoot · 12 retouched — ${usd(extras.photoShoot12)}`,
    zh: `悉尼实拍 · 12 张精修 — ${usd(extras.photoShoot12)}`,
    oneOff: extras.photoShoot12,
  },
  {
    value: "25",
    en: `Sydney shoot · 25 retouched — ${usd(extras.photoShoot25)}`,
    zh: `悉尼实拍 · 25 张精修 — ${usd(extras.photoShoot25)}`,
    oneOff: extras.photoShoot25,
  },
];

export const bookingOpts: Opt[] = [
  { value: "none", en: "No booking system", zh: "不需要预约系统" },
  {
    value: "basic",
    en: `Email-only booking — ${usd(extras.bookingBasic)}`,
    zh: `预约（仅邮件）— ${usd(extras.bookingBasic)}`,
    oneOff: extras.bookingBasic,
  },
  {
    value: "db",
    en: `Booking + database — ${usd(extras.bookingDb)}`,
    zh: `预约 + 后台数据库 — ${usd(extras.bookingDb)}`,
    oneOff: extras.bookingDb,
  },
];

export const bilingualOpts: Opt[] = [
  { value: "none", en: "English only (or already in package)", zh: "只要英文（或套餐已含双语）" },
  {
    value: "yes",
    en: `EN / 中文 toggle — +${usd(extras.bilingual)}`,
    zh: `中英切换 — +${usd(extras.bilingual)}`,
    oneOff: extras.bilingual,
  },
];

export const rushOpts: Opt[] = [
  { value: "none", en: "Standard timeline", zh: "正常排期" },
  {
    value: "yes",
    en: `Rush 48h preview — +${usd(extras.rush)}`,
    zh: `加急 48 小时预览 — +${usd(extras.rush)}`,
    oneOff: extras.rush,
  },
];

export type QuoteSelections = {
  website: string;
  care: string;
  seo: string;
  ads: string;
  photo: string;
  booking: string;
  bilingual: string;
  rush: string;
};

export function estimate(sel: QuoteSelections): { oneOff: number; monthly: number; lines: string[] } {
  const packs = [
    websiteOpts.find((o) => o.value === sel.website),
    careOpts.find((o) => o.value === sel.care),
    seoOpts.find((o) => o.value === sel.seo),
    adsOpts.find((o) => o.value === sel.ads),
    photoOpts.find((o) => o.value === sel.photo),
    bookingOpts.find((o) => o.value === sel.booking),
    bilingualOpts.find((o) => o.value === sel.bilingual),
    rushOpts.find((o) => o.value === sel.rush),
  ];
  let oneOff = 0;
  let monthly = 0;
  const lines: string[] = [];
  for (const p of packs) {
    if (!p || p.value === "none") continue;
    if (p.oneOff) oneOff += p.oneOff;
    if (p.monthly) monthly += p.monthly;
    lines.push(p.en);
  }
  return { oneOff, monthly, lines };
}

export function dealNote(): { en: string; zh: string } | null {
  if (!promoActive()) return null;
  return {
    en: `Year-end deal −$${PROMO.off} already applied to website packages (until ${PROMO.endsLabelEn})`,
    zh: `年末优惠：建站套餐已减 $${PROMO.off}（至 ${PROMO.endsLabelZh}）`,
  };
}
