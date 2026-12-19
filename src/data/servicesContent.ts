import { ads, aiChat, care, extras, search, usd, websiteList } from "./catalog";
import { priceNow, promoActive } from "./promo";
import type { Bi } from "./home";

export type ServicePoint = { title: Bi; desc: Bi };
export type ServiceFaq = { q: Bi; a: Bi };

export type ServicePage = {
  slug: string;
  nav: Bi;
  eyebrow: Bi;
  title: Bi;
  intro: Bi;
  price: Bi;
  was?: string;
  outcomes: ServicePoint[];
  process: ServicePoint[];
  includes: Bi[];
  faqs: ServiceFaq[];
  quoteHint?: string;
};

export const serviceNav: { slug: string; label: Bi }[] = [
  { slug: "websites", label: { en: "Websites", zh: "建站" } },
  { slug: "care", label: { en: "Care & hosting", zh: "托管维护" } },
  { slug: "seo", label: { en: "Local SEO", zh: "本地 SEO" } },
  { slug: "ai-seo", label: { en: "AI search", zh: "AI 搜索" } },
  { slug: "ai-chat", label: { en: "AI chat", zh: "AI 客服" } },
  { slug: "ads", label: { en: "Google Ads", zh: "谷歌广告" } },
];

export function servicesHubIntro(): { title: Bi; body: Bi } {
  return {
    title: {
      en: "Websites, care, search and ads — one studio",
      zh: "建站、维护、搜索和广告 — 一个工作室搞定",
    },
    body: {
      en: "Fixed packages for Australian small businesses. Pick what you need, get a written price, and talk to the same person who builds the work.",
      zh: "面向全澳洲小企业的一口价套餐。选好需要的服务，书面确认价格；对接的人就是做交付的人。",
    },
  };
}

export function servicePages(): ServicePage[] {
  const webFrom = priceNow(websiteList.essential);
  return [
    {
      slug: "websites",
      nav: { en: "Website design & build", zh: "网站设计与开发" },
      eyebrow: { en: "Websites", zh: "建站" },
      title: {
        en: "Mobile-first websites that get calls and bookings.",
        zh: "手机端优先的网站，直接带来电话和预约。",
      },
      intro: {
        en: "Four fixed packages for service businesses — cleaning, beauty, restaurants, clinics, tradies and more. Same commercial licence after payment: you use the site for your business; we don’t sell you “ownership of every file forever.”",
        zh: "四档一口价套餐，适合清洁、美容、餐厅、诊所、装修等服务型商家。付清后您获得业务商业使用授权；我们不卖「永久拥有全部源码」这类空话。",
      },
      price: { en: `From ${usd(webFrom)}`, zh: `${usd(webFrom)} 起` },
      was: promoActive() ? usd(websiteList.essential) : undefined,
      quoteHint: "website=visual",
      outcomes: [
        {
          title: { en: "Tap-to-call above the fold", zh: "首屏可一键拨号" },
          desc: {
            en: "Most enquiries start on a phone. Call and WhatsApp stay easy to reach on every screen.",
            zh: "多数询单从手机开始。电话和 WhatsApp 在每一屏都容易点到。",
          },
        },
        {
          title: { en: "Clear services and pricing", zh: "服务与价格讲清楚" },
          desc: {
            en: "Pages for what you sell, with prices or “from” ranges so visitors know what to expect before they contact you.",
            zh: "按您卖的服务分页面，标价格或「起」价，客人联系前心里有数。",
          },
        },
        {
          title: { en: "Search-ready from day one", zh: "上线就能被搜到" },
          desc: {
            en: "Titles, meta, H1 order, sitemap and robots are built in. Higher packages add Search Console and local schema.",
            zh: "Title、Meta、H1、sitemap、robots 建站时就做好。更高档含 Search Console 与本地结构化数据。",
          },
        },
        {
          title: { en: "Real photos when you need them", zh: "需要时可用实拍" },
          desc: {
            en: "Use your own images, or add a Sydney on-site shoot (12 or 25 retouched). Photography is optional — not locked into every package.",
            zh: "可用您自己的图，也可加购悉尼上门实拍（12 / 25 张精修）。摄影是可选，不绑死每个套餐。",
          },
        },
        {
          title: { en: "EN / 中文 when it helps", zh: "需要时做中英双语" },
          desc: {
            en: "Language toggle on key pages is included in Growth and Flagship, or add-on for lower packages.",
            zh: "成长版与尊享含主要页面中英切换；更低档可加购。",
          },
        },
        {
          title: { en: "Preview before final payment", zh: "先看预览再付尾款" },
          desc: {
            en: "40% deposit to start. First preview in about 3 business days once content is ready. Balance after you approve.",
            zh: "先付 40% 定金开工；资料齐全约 3 个工作日出预览；满意后再付尾款。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Configure & fixed price", zh: "1. 配置并确认一口价" },
          desc: {
            en: "Use the quote page or tell us what you need. We confirm scope and price in writing — usually within one business day.",
            zh: "用报价页勾选，或直接说明需求。通常一个工作日内书面确认范围与价格。",
          },
        },
        {
          title: { en: "2. Content & design", zh: "2. 资料与设计" },
          desc: {
            en: "You send copy, logo and photos (or we shoot in Sydney). We design around how customers actually find and contact you.",
            zh: "您提供文案、Logo 与图片（或悉尼上门拍）。围绕客人怎么找到您、怎么联系来设计。",
          },
        },
        {
          title: { en: "3. Build, revise, launch", zh: "3. 搭建、修改、上线" },
          desc: {
            en: "Preview on your phone, revision rounds as listed in the package, then go live on your domain with a short walkthrough.",
            zh: "手机端预览，按套餐轮次修改，上线到您的域名，并做简短交付指引。",
          },
        },
        {
          title: { en: "4. Optional care", zh: "4. 可选维护" },
          desc: {
            en: `Add Care from ${usd(care.lite)}/mo for hosting, backups and small edits — month to month.`,
            zh: `可加购维护 ${usd(care.lite)}/月起：托管、备份与小改，按月续费。`,
          },
        },
      ],
      includes: [
        { en: `Essential Refresh — from ${usd(priceNow(websiteList.essential))} · up to 5 pages`, zh: `基础焕新 — ${usd(priceNow(websiteList.essential))} 起 · 最多 5 页` },
        { en: `Standard Launch — from ${usd(priceNow(websiteList.standard))} · indexing + local SEO starter`, zh: `标准上线 — ${usd(priceNow(websiteList.standard))} 起 · 收录 + 本地 SEO 起步` },
        { en: `Growth Site — from ${usd(priceNow(websiteList.visual))} · polish + bilingual key pages`, zh: `成长版 — ${usd(priceNow(websiteList.visual))} 起 · 视觉打磨 + 主要页双语` },
        { en: `Flagship — from ${usd(priceNow(websiteList.flagship))} · advanced local SEO + first month Care Lite`, zh: `品牌尊享 — ${usd(priceNow(websiteList.flagship))} 起 · 进阶本地 SEO + 赠首月 Lite` },
        { en: `Sydney photography add-on — ${usd(extras.photoShoot12)} / ${usd(extras.photoShoot25)}`, zh: `悉尼实拍加购 — ${usd(extras.photoShoot12)} / ${usd(extras.photoShoot25)}` },
        { en: `Booking systems — ${usd(extras.bookingBasic)} email · ${usd(extras.bookingDb)} with database`, zh: `预约系统 — ${usd(extras.bookingBasic)} 仅邮件 · ${usd(extras.bookingDb)} 含后台` },
      ],
      faqs: [
        {
          q: { en: "How long does a website take?", zh: "多久能做好？" },
          a: {
            en: "First preview within about 3 business days once content and photos are ready. Most sites go live about a week after that, depending on revision speed.",
            zh: "资料齐全后约 3 个工作日出首版预览；之后视修改速度，多数大约一周内上线。",
          },
        },
        {
          q: { en: "Do I need photography?", zh: "一定要摄影吗？" },
          a: {
            en: "No. Essential and Standard assume you supply images. Sydney on-site shoots are optional extras.",
            zh: "不一定。基础与标准档默认您供图；悉尼上门实拍是可选加购。",
          },
        },
        {
          q: { en: "Can you rebuild an existing site?", zh: "已有网站能改版吗？" },
          a: {
            en: "Yes — refresh, full rebuild, or on-page SEO only. Ask for the free website & Google check and we’ll say what matters first.",
            zh: "可以：焕新、整站改版，或只做页面 SEO。先申请免费网站与谷歌检查，我们会告诉您最该先改什么。",
          },
        },
      ],
    },
    {
      slug: "care",
      nav: { en: "Care & hosting", zh: "托管与维护" },
      eyebrow: { en: "Care & hosting", zh: "托管维护" },
      title: {
        en: "Keep the site online, backed up and editable without DIY stress.",
        zh: "网站在线、有备份，小改不用自己折腾。",
      },
      intro: {
        en: "Month-to-month care plans. Hosting, SSL, daily backups, uptime checks, and content edits on higher tiers. Cancel anytime — no lock-in.",
        zh: "按月维护：托管、SSL、每日备份、在线监控；更高档含内容修改。随时可停，无长期绑定。",
      },
      price: { en: `From ${usd(care.lite)}/mo`, zh: `${usd(care.lite)}/月起` },
      quoteHint: "care=lite",
      outcomes: [
        {
          title: { en: "Hosting + free SSL", zh: "托管 + 免费 SSL" },
          desc: {
            en: "Site stays on a managed host with HTTPS. You don’t chase certificates yourself.",
            zh: "网站托管在可管理环境并启用 HTTPS，不用自己折腾证书。",
          },
        },
        {
          title: { en: "Daily backups", zh: "每日备份" },
          desc: {
            en: "Rolling backups so a bad edit or plugin mishap isn’t the end of the site.",
            zh: "滚动备份，误改或插件出问题不至于整站没救。",
          },
        },
        {
          title: { en: "Uptime monitoring", zh: "在线监控" },
          desc: {
            en: "We notice when the site is down, not only when a customer tells you.",
            zh: "网站挂了我们能先发现，而不是等客人告诉您。",
          },
        },
        {
          title: { en: "Content minutes on Plus / Pro", zh: "Plus / Pro 含修改时长" },
          desc: {
            en: "Swap text and images within the monthly allowance. Bigger jobs quoted in 30-minute blocks.",
            zh: "在每月额度内改文案和图片；更大改动按 30 分钟块先报价。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Pick a plan", zh: "1. 选档位" },
          desc: {
            en: `Lite ${usd(care.lite)} · Plus ${usd(care.plus)} · Pro ${usd(care.pro)}. Yearly billing ≈ 2 months free.`,
            zh: `Lite ${usd(care.lite)} · Plus ${usd(care.plus)} · Pro ${usd(care.pro)}。年付约免 2 个月。`,
          },
        },
        {
          title: { en: "2. We connect hosting", zh: "2. 接入托管" },
          desc: {
            en: "New builds can start on Care. Existing sites: we migrate or connect carefully with your approval.",
            zh: "新站可直接上维护。已有站：经您同意后迁移或接入。",
          },
        },
        {
          title: { en: "3. Month to month", zh: "3. 按月续费" },
          desc: {
            en: "Small edits on Plus/Pro as listed. Extra work approved before we start — $60 per 30 minutes.",
            zh: "Plus/Pro 按约定做小改。额外工作先确认再开工 — $60 / 30 分钟。",
          },
        },
      ],
      includes: [
        { en: `Care Lite — ${usd(care.lite)}/mo · hosting, SSL, backups, monitoring`, zh: `维护 Lite — ${usd(care.lite)}/月 · 托管 SSL 备份监控` },
        { en: `Care Plus — ${usd(care.plus)}/mo · + 30 min content edits · 1-business-day reply`, zh: `维护 Plus — ${usd(care.plus)}/月 · +30 分钟修改 · 1 工作日回复` },
        { en: `Care Pro — ${usd(care.pro)}/mo · + 60 min edits · staging for larger changes`, zh: `维护 Pro — ${usd(care.pro)}/月 · +60 分钟修改 · 大改可先测试站` },
        { en: `Small jobs outside plans — ${usd(care.smallJobPer30Min)} / 30 min`, zh: `计划外小工 — ${usd(care.smallJobPer30Min)} / 30 分钟` },
      ],
      faqs: [
        {
          q: { en: "Do I have to take Care?", zh: "必须买维护吗？" },
          a: {
            en: "No. You can host yourself after launch. Care is optional and month-to-month.",
            zh: "不必。上线后可自行托管。维护可选，按月续费。",
          },
        },
        {
          q: { en: "What’s not included?", zh: "什么不算在内？" },
          a: {
            en: "New feature builds, redesigns, SEO campaigns and ads management are separate products — quoted first.",
            zh: "新功能开发、改版、SEO 投放和广告代投是另项产品，先报价再做。",
          },
        },
      ],
    },
    {
      slug: "seo",
      nav: { en: "Local SEO & Maps", zh: "本地 SEO 与地图" },
      eyebrow: { en: "Local SEO", zh: "本地 SEO" },
      title: {
        en: "Show up on Google Maps and local search — with work you can verify.",
        zh: "出现在谷歌地图和本地搜索里 — 做的事可核对。",
      },
      intro: {
        en: "Google Business Profile setup, on-page fixes, and monthly local SEO. We don’t guarantee rankings; we guarantee the listed work.",
        zh: "谷歌商家档案设置、页面 SEO、按月本地 SEO。不保证排名；保证套餐里写明的工作。",
      },
      price: {
        en: `${usd(search.gbpSetup)} GBP setup · from ${usd(search.onPageFrom)} on-page · ${usd(search.localSeoMonthly)}/mo local`,
        zh: `商家档案 ${usd(search.gbpSetup)} · 页面 SEO ${usd(search.onPageFrom)} 起 · 本地 ${usd(search.localSeoMonthly)}/月`,
      },
      quoteHint: "seo=gbp",
      outcomes: [
        {
          title: { en: "Business Profile that matches the site", zh: "商家档案与网站一致" },
          desc: {
            en: "Name, address, phone, hours, categories and photos aligned — the most common local ranking leak.",
            zh: "名称、地址、电话、营业时间、分类与照片对齐 — 本地排名最常见的漏洞。",
          },
        },
        {
          title: { en: "On-page structure that Google can read", zh: "页面结构让谷歌读得懂" },
          desc: {
            en: "Titles, descriptions, H1 order, alt text and basic schema where it helps.",
            zh: "Title、描述、H1、图片 Alt，以及有用处的基础结构化数据。",
          },
        },
        {
          title: { en: "Monthly local work", zh: "按月本地经营" },
          desc: {
            en: "GBP posts, review replies, local page updates and a plain-English report.",
            zh: "商家档案发帖、回复评价、本地页更新，外加通俗月报。",
          },
        },
        {
          title: { en: "Free website & Google check", zh: "免费网站与谷歌检查" },
          desc: {
            en: "For serious leads: we review your current site and Maps presence and tell you what to fix first.",
            zh: "对认真询价的客户：检查现有网站与地图表现，告诉您最该先改什么。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Check & priority list", zh: "1. 检查与优先级" },
          desc: {
            en: "Free health check or a paid audit of GBP + key pages. You get a short written priority list.",
            zh: "免费检查或付费体检商家档案与关键页，给您书面优先级清单。",
          },
        },
        {
          title: { en: "2. Setup or on-page", zh: "2. 设置或页面优化" },
          desc: {
            en: `GBP setup ${usd(search.gbpSetup)}, or on-page from ${usd(search.onPageFrom)} for a site you already have.`,
            zh: `商家档案设置 ${usd(search.gbpSetup)}，或已有站页面 SEO ${usd(search.onPageFrom)} 起。`,
          },
        },
        {
          title: { en: "3. Monthly local SEO", zh: "3. 按月本地 SEO" },
          desc: {
            en: `${usd(search.localSeoMonthly)}/mo keeps Maps and local pages working — cancel anytime.`,
            zh: `${usd(search.localSeoMonthly)}/月持续经营地图与本地页 — 随时可停。`,
          },
        },
      ],
      includes: [
        { en: `Google Business Profile setup — ${usd(search.gbpSetup)}`, zh: `谷歌商家档案设置 — ${usd(search.gbpSetup)}` },
        { en: `On-page SEO — from ${usd(search.onPageFrom)}`, zh: `页面 SEO — ${usd(search.onPageFrom)} 起` },
        { en: `Local SEO monthly — ${usd(search.localSeoMonthly)}/mo`, zh: `本地 SEO 月度 — ${usd(search.localSeoMonthly)}/月` },
        { en: "Free website & Google check for quote leads", zh: "报价线索可申请免费网站与谷歌检查" },
      ],
      faqs: [
        {
          q: { en: "Do you guarantee #1 on Google?", zh: "能保证谷歌第一吗？" },
          a: {
            en: "No. Nobody honest can. We guarantee the deliverables in your package and report what we did.",
            zh: "不能。诚实的人都不会保证。我们保证套餐交付，并报告做了什么。",
          },
        },
        {
          q: { en: "Is this only for Sydney?", zh: "只做悉尼吗？" },
          a: {
            en: "Local SEO works Australia-wide online. On-site photography for GBP photos is Sydney-only.",
            zh: "本地 SEO 全澳洲线上可做。上门拍商家档案照片仅限悉尼。",
          },
        },
      ],
    },
    {
      slug: "ai-seo",
      nav: { en: "AI search optimisation", zh: "AI 搜索优化" },
      eyebrow: { en: "AI search (GEO)", zh: "AI 搜索（GEO）" },
      title: {
        en: "Help ChatGPT, Google AI Overviews and Perplexity recommend you.",
        zh: "让 ChatGPT、谷歌 AI 概览和 Perplexity 更容易推荐您。",
      },
      intro: {
        en: "Structured data, llms.txt, and answer-ready pages — then a monthly refresh so AI-facing content doesn’t go stale.",
        zh: "结构化数据、llms.txt、问答式页面，再按月更新，避免面向 AI 的内容过时。",
      },
      price: {
        en: `${usd(search.aiSeoSetup)} setup · ${usd(search.aiSeoMonthly)}/mo`,
        zh: `${usd(search.aiSeoSetup)} 设置 · ${usd(search.aiSeoMonthly)}/月`,
      },
      quoteHint: "seo=ai",
      outcomes: [
        {
          title: { en: "Machine-readable business facts", zh: "机器可读的商家信息" },
          desc: {
            en: "Schema and clear entity signals so assistants can cite who you are and what you do.",
            zh: "结构化数据与清晰实体信息，方便助手引用您是谁、做什么。",
          },
        },
        {
          title: { en: "Pages AI crawlers can actually read", zh: "AI 爬虫真正读得到的页面" },
          desc: {
            en: "Real HTML on every page, AI bots allowed in robots.txt, sitemap and Bing IndexNow — so ChatGPT, Claude and Perplexity see your content, not a blank page.",
            zh: "每页输出真实 HTML，robots.txt 放行 AI 爬虫，配好 sitemap 与 Bing IndexNow — 让 ChatGPT、Claude、Perplexity 看到内容，而不是空白页。",
          },
        },
        {
          title: { en: "llms.txt & answer-ready copy", zh: "llms.txt 与问答式文案" },
          desc: {
            en: "Up to five pages rewritten so common customer questions have clean answers.",
            zh: "最多五个页面改成能直接回答客人常见问题的写法。",
          },
        },
        {
          title: { en: "EN + 中文 where relevant", zh: "相关时中英都做" },
          desc: {
            en: "Bilingual businesses get AI-facing content in both languages when it helps discovery.",
            zh: "双语商家在有助于被发现时，面向 AI 的内容中英都做。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Audit & setup", zh: "1. 体检与设置" },
          desc: {
            en: `One-off setup ${usd(search.aiSeoSetup)}: structured data, llms.txt, priority pages.`,
            zh: `一次性设置 ${usd(search.aiSeoSetup)}：结构化数据、llms.txt、优先页面。`,
          },
        },
        {
          title: { en: "2. Monthly refresh", zh: "2. 按月更新" },
          desc: {
            en: `${usd(search.aiSeoMonthly)}/mo keeps AI-facing content current.`,
            zh: `${usd(search.aiSeoMonthly)}/月保持面向 AI 的内容不过时。`,
          },
        },
      ],
      includes: [
        { en: `AI search setup — ${usd(search.aiSeoSetup)}`, zh: `AI 搜索设置 — ${usd(search.aiSeoSetup)}` },
        { en: `AI search monthly — ${usd(search.aiSeoMonthly)}/mo`, zh: `AI 搜索月度 — ${usd(search.aiSeoMonthly)}/月` },
        { en: "Works alongside local SEO — not a ranking guarantee", zh: "可与本地 SEO 并行 — 非排名保证" },
      ],
      faqs: [
        {
          q: { en: "Is this the same as Google Ads?", zh: "这和谷歌广告一样吗？" },
          a: {
            en: "No. This is organic AI / search visibility work. Ads are a separate product with a flat management fee.",
            zh: "不一样。这是自然搜索/AI 可见度；广告是另项，收固定管理费。",
          },
        },
        {
          q: { en: "What is GEO (Generative Engine Optimization)?", zh: "什么是 GEO（生成式引擎优化）？" },
          a: {
            en: "GEO is making your pages easy for AI assistants to find, trust and quote. The term comes from a Princeton / IIT Delhi study (KDD 2024), which found that adding statistics, quotations and cited sources raised a page’s visibility in AI answers by up to 40% — while keyword stuffing didn’t help.",
            zh: "GEO 就是让 AI 助手更容易找到、信任并引用您的页面。这个概念来自普林斯顿与印度理工德里分校的研究（KDD 2024）：在内容中加入数据、引述和可信来源，可让页面在 AI 回答中的可见度最高提升约 40%，而堆砌关键词基本无效。",
          },
        },
        {
          q: { en: "Can ChatGPT and Perplexity read my current website?", zh: "ChatGPT 和 Perplexity 能读到我现在的网站吗？" },
          a: {
            en: "Not always. AI crawlers such as GPTBot, ClaudeBot and PerplexityBot read the raw HTML and generally don’t run JavaScript, so many modern sites look empty to them. We make sure every page ships as real HTML, allow the AI crawlers in robots.txt, and add a sitemap — this site is built the same way.",
            zh: "不一定。GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫读取的是原始 HTML，一般不执行 JavaScript，很多现代网站在它们眼里是空白页。我们确保每个页面都输出真实 HTML、在 robots.txt 放行 AI 爬虫并提交 sitemap — 本站就是这样搭的。",
          },
        },
        {
          q: { en: "What is llms.txt?", zh: "llms.txt 是什么？" },
          a: {
            en: "A proposed standard (llmstxt.org) for a short Markdown file at your site’s root that tells AI models who you are, what you sell, your prices and which pages matter. You can see ours at lvisualweb.com/llms.txt.",
            zh: "一个提议中的标准（llmstxt.org）：放在网站根目录的简短 Markdown 文件，告诉 AI 您是谁、卖什么、价格多少、哪些页面重要。可以看本站的 lvisualweb.com/llms.txt。",
          },
        },
      ],
    },
    {
      slug: "ai-chat",
      nav: { en: "AI customer chat", zh: "AI 客服" },
      eyebrow: { en: "AI chat", zh: "AI 客服" },
      title: {
        en: "Answer common questions after hours — without hiring a night shift.",
        zh: "下班也能回答常见问题 — 不用雇夜班客服。",
      },
      intro: {
        en: "We train a site chat on your services, hours, areas and FAQs. It replies in EN / 中文 where needed, captures the lead, and hands off to you when it’s unsure.",
        zh: "按您的服务、营业时间、区域和常见问题训练网站对话。需要时中英都能答，留下线索，不确定再转给您。",
      },
      price: {
        en: `${usd(aiChat.setup)} setup · ${usd(aiChat.monthly)}/mo`,
        zh: `${usd(aiChat.setup)} 设置 · ${usd(aiChat.monthly)}/月`,
      },
      quoteHint: "chat=yes",
      outcomes: [
        {
          title: { en: "After-hours coverage", zh: "下班也能接待" },
          desc: {
            en: "Price, hours and “do you cover my suburb?” get an answer while you’re closed.",
            zh: "价格、营业时间、「做不做我这区」——关门时也能先答上。",
          },
        },
        {
          title: { en: "Trained on your business", zh: "按您的生意训练" },
          desc: {
            en: "Not a generic bot. We load your real services and boundaries so it doesn’t invent offers.",
            zh: "不是通用机器人。装进您真实的服务与边界，避免乱承诺。",
          },
        },
        {
          title: { en: "Handoff when it matters", zh: "关键时刻转人工" },
          desc: {
            en: "Complex or high-intent chats go to email / WhatsApp with context.",
            zh: "复杂或高意向对话，带上下文转到邮件 / WhatsApp。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Setup", zh: "1. 搭建" },
          desc: {
            en: `${usd(aiChat.setup)} — knowledge base, embed, handoff rules.`,
            zh: `${usd(aiChat.setup)} — 知识库、嵌入、转接规则。`,
          },
        },
        {
          title: { en: "2. Monthly", zh: "2. 月费" },
          desc: {
            en: `${usd(aiChat.monthly)}/mo — refresh answers, fair-use chatting, cancel anytime.`,
            zh: `${usd(aiChat.monthly)}/月 — 更新问答、合理用量对话，随时可停。`,
          },
        },
      ],
      includes: [
        { en: `AI chat setup — ${usd(aiChat.setup)}`, zh: `AI 客服搭建 — ${usd(aiChat.setup)}` },
        { en: `AI chat monthly — ${usd(aiChat.monthly)}/mo`, zh: `AI 客服月费 — ${usd(aiChat.monthly)}/月` },
        { en: "Works on new or existing sites", zh: "新站或已有站都可接" },
      ],
      faqs: [
        {
          q: { en: "Is this the same as AI search (GEO)?", zh: "和 AI 搜索优化是一回事吗？" },
          a: {
            en: "No. AI search helps assistants recommend you. AI chat answers people already on your site.",
            zh: "不是。AI 搜索是让助手推荐您；AI 客服是回答已经进站的人。",
          },
        },
      ],
    },
    {
      slug: "ads",
      nav: { en: "Google Ads", zh: "谷歌广告" },
      eyebrow: { en: "Google Ads", zh: "谷歌广告" },
      title: {
        en: "Campaigns built and managed for a flat fee — never a % of spend.",
        zh: "搭建并代管广告，收固定管理费 — 不按预算抽成。",
      },
      intro: {
        en: "Account setup, conversion tracking, and monthly optimisation. Your ad spend stays with Google; our fee is fixed.",
        zh: "账号搭建、转化追踪与按月优化。广告费付给谷歌；我们只收固定管理费。",
      },
      price: {
        en: `${usd(ads.setup)} build · ${usd(ads.monthly)}/mo management`,
        zh: `${usd(ads.setup)} 搭建 · ${usd(ads.monthly)}/月代管`,
      },
      quoteHint: "ads=both",
      outcomes: [
        {
          title: { en: "Tracking that matches real leads", zh: "追踪对准真实线索" },
          desc: {
            en: "Call and form conversions set up so you see which ads bring enquiries — not just clicks.",
            zh: "电话与表单转化设置好，看清哪些广告带来询单，而不只是点击。",
          },
        },
        {
          title: { en: "Flat monthly fee", zh: "固定月费" },
          desc: {
            en: `Management ${usd(ads.monthly)}/mo. We don’t take a cut of your Google spend.`,
            zh: `代管 ${usd(ads.monthly)}/月。不从您的谷歌广告花费抽成。`,
          },
        },
        {
          title: { en: "Weekly optimisation", zh: "每周优化" },
          desc: {
            en: "Search terms, bids and budget tweaks, plus a plain-English monthly report.",
            zh: "搜索词、出价与预算调整，外加通俗月报。",
          },
        },
      ],
      process: [
        {
          title: { en: "1. Build", zh: "1. 搭建" },
          desc: {
            en: `${usd(ads.setup)} — new account or audit of an existing one, tracking, first campaigns.`,
            zh: `${usd(ads.setup)} — 新开或体检现有账号、转化追踪、首批广告。`,
          },
        },
        {
          title: { en: "2. Manage monthly", zh: "2. 按月代管" },
          desc: {
            en: `${usd(ads.monthly)}/mo — optimisation and reporting. Pause anytime.`,
            zh: `${usd(ads.monthly)}/月 — 优化与报告。随时可停。`,
          },
        },
      ],
      includes: [
        { en: `Google Ads build — ${usd(ads.setup)}`, zh: `谷歌广告搭建 — ${usd(ads.setup)}` },
        { en: `Google Ads management — ${usd(ads.monthly)}/mo`, zh: `谷歌广告代管 — ${usd(ads.monthly)}/月` },
        { en: "Ad spend billed by Google separately", zh: "广告花费由谷歌另行结算" },
      ],
      faqs: [
        {
          q: { en: "Is ad spend included?", zh: "广告费含在管理费里吗？" },
          a: {
            en: "No. You pay Google for clicks. Our fee is only setup and/or monthly management.",
            zh: "不含。点击费付给谷歌。我们只收搭建和/或月度代管费。",
          },
        },
      ],
    },
  ];
}

export function getService(slug: string): ServicePage | undefined {
  return servicePages().find((s) => s.slug === slug);
}
