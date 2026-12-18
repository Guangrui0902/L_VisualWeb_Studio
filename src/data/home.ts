import { ads, aiChat, care, search, websiteList, extras, usd } from "./catalog";
import { priceNow, promoActive, PROMO } from "./promo";

export type Bi = { en: string; zh: string };

export const trust: { value: Bi; label: Bi }[] = [
  {
    value: { en: "1 price", zh: "一口价" },
    label: { en: "Confirmed in writing before we start", zh: "开工前书面确认" },
  },
  {
    value: { en: "3 days", zh: "3 个工作日" },
    label: { en: "To your first preview", zh: "出首版预览" },
  },
  {
    value: { en: "Direct", zh: "直接对接" },
    label: { en: "Talk to the person who builds it", zh: "对接的人就是做站的人" },
  },
  {
    value: { en: "Australia", zh: "全澳洲" },
    label: { en: "Online anywhere · Sydney on-site", zh: "线上服务 · 悉尼可上门" },
  },
];

export type Product = {
  id: string;
  icon: "web" | "care" | "map" | "ai" | "chat" | "ads" | "booking";
  title: Bi;
  desc: Bi;
  tags: Bi[];
  price: Bi;
  /** struck-through list price, only while the deal is on */
  was?: string;
};

export function products(): Product[] {
  const from = priceNow(websiteList.essential);
  return [
    {
      id: "web",
      icon: "web",
      title: { en: "Website design & build", zh: "网站设计与开发" },
      desc: {
        en: "Mobile-first websites for service businesses, with services, pricing, enquiry and booking in one place.",
        zh: "适合服务型商家的手机端网站，服务、价格、咨询和预约都在同一个网站里。",
      },
      tags: [
        { en: "Fixed price", zh: "一口价" },
        { en: "From 5 pages", zh: "5 页起" },
        { en: "EN / 中文", zh: "中 / 英双语" },
      ],
      price: { en: `From ${usd(from)}`, zh: `${usd(from)} 起` },
      was: promoActive() ? usd(websiteList.essential) : undefined,
    },
    {
      id: "care",
      icon: "care",
      title: { en: "Care, hosting & updates", zh: "托管与月度维护" },
      desc: {
        en: "Hosting, SSL, backups, uptime checks and monthly content changes, so you don't have to look after the site yourself.",
        zh: "网站托管、SSL、备份、在线监控和每月内容更新，不用自己操心网站维护。",
      },
      tags: [
        { en: "Hosting & SSL", zh: "托管与 SSL" },
        { en: "Backups", zh: "备份" },
        { en: "Month-to-month", zh: "按月续费" },
      ],
      price: { en: `From ${usd(care.lite)}/mo`, zh: `${usd(care.lite)}/月起` },
    },
    {
      id: "map",
      icon: "map",
      title: { en: "Local SEO & Google Maps", zh: "本地 SEO 与谷歌地图" },
      desc: {
        en: "Google Business Profile setup and optimisation, local pages and a monthly report, so nearby customers can find you.",
        zh: "设置并优化谷歌商家档案，做本地页面，每月出报告，让附近的客人搜得到你。",
      },
      tags: [
        { en: "Business Profile", zh: "商家档案" },
        { en: "Reviews", zh: "评价管理" },
        { en: "Monthly report", zh: "月度报告" },
      ],
      price: {
        en: `${usd(search.gbpSetup)} setup · ${usd(search.localSeoMonthly)}/mo`,
        zh: `${usd(search.gbpSetup)} 设置 · ${usd(search.localSeoMonthly)}/月`,
      },
    },
    {
      id: "ai",
      icon: "ai",
      title: { en: "AI search optimisation", zh: "AI 搜索优化（GEO）" },
      desc: {
        en: "Help ChatGPT, Google AI Overviews and Perplexity find and recommend you, using structured data, llms.txt and question-and-answer pages.",
        zh: "让 ChatGPT、谷歌 AI 概览、Perplexity 更容易找到并推荐你：结构化数据、llms.txt、问答式页面。",
      },
      tags: [
        { en: "Structured data", zh: "结构化数据" },
        { en: "llms.txt", zh: "llms.txt" },
        { en: "EN + 中文", zh: "中英双语" },
      ],
      price: {
        en: `${usd(search.aiSeoSetup)} setup · ${usd(search.aiSeoMonthly)}/mo`,
        zh: `${usd(search.aiSeoSetup)} 设置 · ${usd(search.aiSeoMonthly)}/月`,
      },
    },
    {
      id: "chat",
      icon: "chat",
      title: { en: "AI customer chat", zh: "AI 客服" },
      desc: {
        en: "A site chat trained on your services, hours and FAQs — answers common questions after hours and hands off to you when a person is needed.",
        zh: "按您的服务、营业时间和常见问题训练的网站对话：下班也能答基础问题，需要时再转人工。",
      },
      tags: [
        { en: "After-hours replies", zh: "下班也能回" },
        { en: "EN / 中文", zh: "中 / 英" },
        { en: "Month-to-month", zh: "按月续费" },
      ],
      price: {
        en: `${usd(aiChat.setup)} setup · ${usd(aiChat.monthly)}/mo`,
        zh: `${usd(aiChat.setup)} 设置 · ${usd(aiChat.monthly)}/月`,
      },
    },
    {
      id: "ads",
      icon: "ads",
      title: { en: "Google Ads management", zh: "谷歌广告代投" },
      desc: {
        en: "We build the campaign and manage it every month for a flat fee, not a percentage of your ad budget.",
        zh: "帮你搭建广告并每月管理，收固定管理费，不按广告预算抽成。",
      },
      tags: [
        { en: "Call & form tracking", zh: "电话与表单追踪" },
        { en: "Flat fee", zh: "固定管理费" },
        { en: "No lock-in", zh: "无长期绑定" },
      ],
      price: {
        en: `${usd(ads.setup)} build · ${usd(ads.monthly)}/mo`,
        zh: `${usd(ads.setup)} 搭建 · ${usd(ads.monthly)}/月`,
      },
    },
    {
      id: "booking",
      icon: "booking",
      title: { en: "Booking & enquiry systems", zh: "预约与询单系统" },
      desc: {
        en: "Online booking form with email notifications. Need to view and manage bookings? Add a backend database.",
        zh: "在线预约表单，预约自动发邮件通知。需要查看和管理预约记录，可加后台数据库。",
      },
      tags: [
        { en: "Email notifications", zh: "邮件通知" },
        { en: "Backend database", zh: "后台数据库" },
        { en: "Quote calculator", zh: "报价器" },
      ],
      price: {
        en: `${usd(extras.bookingBasic)} · with database ${usd(extras.bookingDb)}`,
        zh: `${usd(extras.bookingBasic)} · 含后台数据库 ${usd(extras.bookingDb)}`,
      },
    },
  ];
}

export function offerBar(): { en: string; zh: string } | null {
  if (!promoActive()) return null;
  return {
    en: `${PROMO.nameEn}: $${PROMO.off} off every website package · until ${PROMO.endsLabelEn}`,
    zh: `${PROMO.nameZh}：每个建站套餐立减 $${PROMO.off} · 至 ${PROMO.endsLabelZh}`,
  };
}

export const whyUs: { title: Bi; desc: Bi }[] = [
  {
    title: { en: "Pay the balance after you approve", zh: "预览满意再付尾款" },
    desc: {
      en: "40% deposit to start. You see the preview first, and the remaining 60% is paid only after you approve it.",
      zh: "先付 40% 定金开工，看到预览、确认满意之后，再付剩下的 60%。",
    },
  },
  {
    title: { en: "Fixed price, clear scope", zh: "价格固定，内容写明" },
    desc: {
      en: "Each package lists exactly what is included. Anything extra is quoted first, never added later.",
      zh: "每个套餐包含什么都写清楚。额外的需求先报价，不会做完再加钱。",
    },
  },
  {
    title: { en: "Search-ready from day one", zh: "建站时就做好搜索优化" },
    desc: {
      en: "Google indexing, structured data and AI-search files are set up while the site is built, not added later.",
      zh: "谷歌收录、结构化数据和 AI 搜索文件，在建站时一起做好，不用事后再补。",
    },
  },
  {
    title: { en: "One contact, Australia-wide", zh: "一人对接，服务全澳洲" },
    desc: {
      en: "The same studio contact quotes, builds and supports — online anywhere in Australia.",
      zh: "报价、搭建与售后同一人对接。全澳洲线上交付。",
    },
  },
];

export const industryChips: Bi[] = [
  { en: "Home cleaning", zh: "家庭清洁" },
  { en: "Carpet care", zh: "地毯清洗" },
  { en: "Beauty & nails", zh: "美容美甲" },
  { en: "Removals", zh: "搬家" },
  { en: "Immigration & study", zh: "留学移民" },
  { en: "Restaurants & BBQ", zh: "餐厅与烧肉" },
  { en: "Tradies & renovation", zh: "装修与施工" },
  { en: "Clinics & wellness", zh: "诊所与健康" },
  { en: "Accountants & legal", zh: "会计与法律" },
  { en: "Retail & local shops", zh: "零售与本地店铺" },
  { en: "Tutoring & education", zh: "补习与教育" },
  { en: "Photographers & creatives", zh: "摄影与创意" },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: "How much does a website cost?", zh: "做一个网站多少钱？" },
    a: {
      en: `Packages start at ${usd(priceNow(websiteList.essential))}${promoActive() ? ` (year-end deal, list price ${usd(websiteList.essential)})` : ""}. Each package lists exactly what is included, and the price is confirmed in writing before we start. We take a 40% deposit, and the remaining 60% is paid after you approve the preview.`,
      zh: `套餐 ${usd(priceNow(websiteList.essential))} 起${promoActive() ? `（年末优惠价，标准价 ${usd(websiteList.essential)}）` : ""}。每个套餐的交付内容都写得很清楚，开工前书面确认价格。先付 40% 定金，预览验收后再付 60% 尾款。`,
    },
  },
  {
    q: { en: "How long does it take?", zh: "多久能做好？" },
    a: {
      en: "You get a first preview within 3 business days once your content and photos are ready. Most sites go live about a week after that, depending on how quickly we agree on changes.",
      zh: "资料和图片齐全后 3 个工作日内出首版预览，之后根据修改沟通速度，通常大约一周内上线。",
    },
  },
  {
    q: { en: "Do you only work with Sydney businesses?", zh: "只服务悉尼的商家吗？" },
    a: {
      en: "No. We work with small businesses across Australia online — by video, email and WhatsApp. On-site photography is an optional add-on in Sydney only.",
      zh: "不是。全澳洲商家都可以线上合作（视频、邮件、微信）。上门摄影是可选加购，仅限悉尼地区。",
    },
  },
  {
    q: { en: "Can the website be in both English and Chinese?", zh: "网站可以做中英双语吗？" },
    a: {
      en: `Yes. A language toggle that remembers the visitor's choice is available as an add-on (${usd(extras.bilingual)}), and Chinese pages are written to be found on Google and AI search too.`,
      zh: `可以。网站支持中英切换并记住访客选择，作为加购项（${usd(extras.bilingual)}）；中文页面同样会做搜索和 AI 搜索优化。`,
    },
  },
  {
    q: { en: "What happens after the site is live?", zh: "上线之后怎么办？" },
    a: {
      en: `You can look after it yourself, or add a Care plan from ${usd(care.lite)} a month: hosting, SSL, backups, uptime checks and content changes. Care plans are month-to-month.`,
      zh: `您可以自己维护，也可以加购月度维护，${usd(care.lite)}/月起：托管、SSL、备份、在线监控和内容更新。维护按月续费。`,
    },
  },
  {
    q: { en: "I already have a website. Can you improve it?", zh: "我已经有网站了，可以优化吗？" },
    a: {
      en: `Yes. We can fix on-page SEO from ${usd(search.onPageFrom)}, set up your Google Business Profile, or rebuild the site. Ask for the free website and Google check and we will tell you what matters most.`,
      zh: `可以。现有网站的页面 SEO 优化 ${usd(search.onPageFrom)} 起，也可以做谷歌商家档案或整站改版。先申请免费网站和谷歌检查，我们会告诉您最该先改什么。`,
    },
  },
  {
    q: { en: "Do you guarantee Google rankings?", zh: "能保证谷歌排名吗？" },
    a: {
      en: "No, and nobody honest can. What we do guarantee is the work: indexing, structured data, Business Profile, content and reporting, all listed in your package.",
      zh: "不能，也没有人能诚实地保证。我们保证的是工作本身：收录、结构化数据、商家档案、内容与报告，全部写在套餐里。",
    },
  },
  {
    q: { en: "Who owns my domain?", zh: "域名归谁？" },
    a: {
      en: "Your domain is registered in your own business name. After full payment you receive a commercial licence to use everything we deliver for your business.",
      zh: "域名注册在您自己的名下。付清全款后，您获得交付内容用于自己业务的商业使用授权。",
    },
  },
  {
    q: { en: "Who will I be dealing with?", zh: "对接的是谁？" },
    a: {
      en: "The same studio contact who quotes you builds and supports the work — email, video or WhatsApp. No ticket queue.",
      zh: "报价、搭建与售后是同一工作室对接 — 邮件、视频或微信。没有工单队列。",
    },
  },
  {
    q: { en: "Am I locked into a contract?", zh: "会不会被合同锁死？" },
    a: {
      en: "Care, SEO and ads management are month-to-month. Website builds are fixed-scope projects with a deposit and balance after preview approval — not an open-ended retainer.",
      zh: "维护、SEO 与广告代管按月续费。建站是固定范围项目：定金 + 预览验收后尾款，不是无限期月费绑定。",
    },
  },
  {
    q: { en: "Do you build online stores?", zh: "做不做网店？" },
    a: {
      en: "Not as a fixed package yet. Ecommerce and complex apps are custom-quoted when the scope is clear.",
      zh: "暂不定死套餐。电商与复杂应用在范围明确后单独报价。",
    },
  },
  {
    q: { en: "Can I update the site myself?", zh: "我能自己改网站吗？" },
    a: {
      en: "Yes for simple text and image changes after handoff. Prefer not to touch it? Add a Care plan and send changes through us.",
      zh: "交付后简单文案和图片可以自己改。不想碰的话，加购维护，改动交给我们。",
    },
  },
];
