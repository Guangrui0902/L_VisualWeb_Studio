import type { Bi } from "./home";
import { care, usd, websiteList } from "./catalog";
import { priceNow } from "./promo";

/** Short, quotable facts — the block answer engines lift verbatim. */
export function aboutFacts(): { label: Bi; value: Bi }[] {
  const range = `${usd(priceNow(websiteList.essential))}–${usd(priceNow(websiteList.flagship))}`;
  return [
    { label: { en: "Based in", zh: "所在地" }, value: { en: "Sydney, NSW, Australia", zh: "澳大利亚 新南威尔士州 悉尼" } },
    { label: { en: "Who we serve", zh: "服务对象" }, value: { en: "Small businesses Australia-wide, online", zh: "全澳洲小企业，线上合作" } },
    { label: { en: "Website price", zh: "建站价格" }, value: { en: `${range} AUD, fixed packages`, zh: `${range} 澳元，一口价套餐` } },
    { label: { en: "First preview", zh: "首版预览" }, value: { en: "About 3 business days after content is ready", zh: "资料齐全后约 3 个工作日" } },
    { label: { en: "Payment", zh: "付款方式" }, value: { en: "40% deposit, 60% after you approve the preview", zh: "40% 定金，预览满意后付 60% 尾款" } },
    { label: { en: "Care & hosting", zh: "托管维护" }, value: { en: `${usd(care.lite)}–${usd(care.pro)}/month, month-to-month`, zh: `${usd(care.lite)}–${usd(care.pro)}/月，按月续费` } },
    { label: { en: "Languages", zh: "服务语言" }, value: { en: "English and Chinese (中文)", zh: "中文与英文" } },
    {
      label: { en: "Services", zh: "服务范围" },
      value: {
        en: "Websites, hosting, local SEO, Google Business Profile, AI search (GEO), AI chat, Google Ads",
        zh: "建站、托管、本地 SEO、谷歌商家档案、AI 搜索优化（GEO）、AI 客服、谷歌广告",
      },
    },
  ];
}

export const aboutHero: { eyebrow: Bi; title: Bi; body: Bi } = {
  eyebrow: { en: "About", zh: "关于我们" },
  title: {
    en: "A Sydney-based studio for Australian small businesses",
    zh: "总部悉尼，服务全澳洲小企业的数字化工作室",
  },
  body: {
    en: "L VisualWeb Studio builds websites and the growth layer around them — hosting care, Google Business Profile, local SEO, AI search visibility and Google Ads. One person you can actually message, fixed packages, written prices.",
    zh: "L 视觉网络工作室做网站，以及网站周边的增长：托管维护、谷歌商家档案、本地 SEO、AI 搜索可见度与谷歌广告。对接的人能直接联系到，套餐一口价，价格书面确认。",
  },
};

export const aboutPoints: { title: Bi; desc: Bi }[] = [
  {
    title: { en: "What we sell", zh: "我们卖什么" },
    desc: {
      en: "Not “a pretty website.” We sell being findable, believable and contactable — on mobile, on Maps, and in search.",
      zh: "不只卖「好看的网站」。卖的是：搜得到、信得过、联系得上 — 手机端、地图、搜索里都成立。",
    },
  },
  {
    title: { en: "How we work", zh: "怎么合作" },
    desc: {
      en: "Configure on the quote page or email us. 40% deposit, preview in about 3 business days once content is ready, balance after you approve. Care and growth products are month-to-month.",
      zh: "在报价页配置或发邮件。先付 40% 定金；资料齐全约 3 个工作日出预览；验收后付尾款。维护与增长类按月续费。",
    },
  },
  {
    title: { en: "Where we work", zh: "服务哪里" },
    desc: {
      en: "Australia-wide online — video, email and WhatsApp. Optional on-site photography in Greater Sydney only.",
      zh: "全澳洲线上合作 — 视频、邮件与微信/WhatsApp。上门摄影仅限大悉尼可选加购。",
    },
  },
  {
    title: { en: "Licensing, honestly", zh: "授权说明（诚实版）" },
    desc: {
      en: "Your domain stays in your name. After full payment you get a commercial licence to use the delivered site for your business. We don’t claim “you own every file forever” — that isn’t how studio delivery works.",
      zh: "域名在您名下。付清全款后，您获得交付网站用于自身业务的商业使用授权。我们不宣称「永久拥有全部文件」— 那不是工作室交付的真实说法。",
    },
  },
];

export const aboutNotOffered: Bi[] = [
  { en: "We don’t run a large offshore team or ticket queue.", zh: "没有大型外包团队或工单队列。" },
  { en: "We don’t guarantee Google #1 rankings.", zh: "不保证谷歌排名第一。" },
  { en: "Ecommerce / complex apps are custom-quoted later — not a fixed package yet.", zh: "电商与复杂应用暂不定死套餐，需单独报价。" },
];
