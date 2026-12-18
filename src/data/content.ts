import { demoImages } from "../visual/images";

export const brand = {
  name: "L VisualWeb Studio",
  nameZh: "L 视觉网络工作室",
  taglineEn: "Digital · Visual · Growth",
  taglineZh: "数字 · 视觉 · 增长",
  serviceEn: "Websites & growth for Australian small business",
  serviceZh: "服务全澳洲小企业的网站与增长",
  email: "lvisualweb.studio@gmail.com",
  wechat: "gary0092",
  wechatNoteEn: "Please add a short note (business name or trade)",
  wechatNoteZh: "添加时请备注店名或行业",
  instagram: "l_visualweb_studio",
  instagramUrl: "https://www.instagram.com/l_visualweb_studio/",
  areasEn: "Australia-wide · Based in Sydney",
  areasZh: "服务全澳洲 · 总部悉尼",
};

export const hero = {
  line1: "Digital presence",
  line2: "that books",
  line1Zh: "线上门面",
  line2Zh: "直接带来预约",
  zh: "把 Google 上的口碑，变成能直接预约的线上门面",
  subEn: "Found on search, trusted at a glance, easy to contact — for any kind of business site.",
  subZh: "搜得到、信得过、联系得上 — 适用于各类商家网站。",
};

/** Hero 首屏三张特色卡 */
export const heroStats = [
  {
    v: "1-Stop",
    labelEn: "Tailored · full features · worry-free",
    labelZh: "量身定制 · 功能齐全 · 省心省力",
  },
  {
    v: "Value",
    labelEn: "Fixed packages · Starting at $980",
    labelZh: "一口价 · 优秀性价比",
  },
  {
    v: "Mobile+",
    labelEn: "Mobile-first · extend your shop online",
    labelZh: "手机端友好 · 生意线上延伸",
  },
];

export const industries = [
  { en: "Home cleaning", zh: "家庭清洁" },
  { en: "Carpet care", zh: "地毯清洗" },
  { en: "Beauty & nails", zh: "美容美甲" },
  { en: "Removals", zh: "搬家" },
  { en: "Immigration", zh: "留学移民" },
];

export const process = [
  {
    step: "01",
    titleEn: "Deep discovery",
    titleZh: "深度畅聊",
    descEn:
      "Online anywhere in Australia, or in person in Sydney — we learn your business model, target customers, and what makes you different, so the site reflects your brand tone.",
    descZh:
      "全澳洲线上沟通，悉尼可面谈，深入了解商业模式、目标客户和独特优势，确保网站精准传达品牌调性。",
  },
  {
    step: "02",
    titleEn: "On-site shoot",
    titleZh: "上门拍摄",
    optional: true,
    descEn:
      "Optional add-on, Sydney only — we visit and shoot website-ready visuals, one consistent look for your site and social posts.",
    descZh:
      "可选加购，仅限悉尼：上门拍摄官网素材，统一视觉主题，亦可用于社交媒体宣发。",
  },
  {
    step: "03",
    titleEn: "Build & refine",
    titleZh: "开发设计",
    descEn:
      "We build from your brief and photos — mobile and desktop, full feature set; revision rounds per your package (see pricing).",
    descZh:
      "根据前期沟通和拍摄为您搭建网站，手机电脑完美适配、功能齐全，按您的意见修改打磨（修改轮次见报价单）。",
  },
  {
    step: "04",
    titleEn: "Launch & SEO",
    titleZh: "上线与维护",
    descEn:
      "Domain and deployment end-to-end — handover plus indexing, Google Business Profile, and local SEO basics per tier.",
    descZh:
      "域名、部署一条龙服务；收录、地图商家与本地搜索等优化（范围见套餐）。",
  },
  {
    step: "05",
    titleEn: "Ongoing updates",
    titleZh: "持续更新",
    optional: true,
    descEn:
      "Optional Monthly Care — $59/mo (Flagship includes complimentary first-month trial $39).",
    descZh:
      "可选月度维护 $59/月（旗舰签约赠送首月 $39 试用，详见报价单）。",
  },
];

export type ProofSection = {
  labelEn: string;
  labelZh: string;
  titleEn: string;
  titleZh: string;
  h2Tint: "hot" | "pink";
  stats: { value: string; labelEn: string; labelZh: string }[];
  details: { en: string; zh: string }[];
};

/** 签约即享 — 左侧标题+三卡，右侧两条详情 */
export const proofSignUp: ProofSection = {
  labelEn: "Clear scope",
  labelZh: "",
  titleEn: "What you sign up for",
  titleZh: "签约即享 · 边界清晰",
  h2Tint: "hot",
  stats: [
    { value: "Mobile", labelEn: "First build", labelZh: "移动优先" },
    { value: "Local", labelEn: "convertion", labelZh: "本地转化" },
    { value: "3", labelEn: "Free changes", labelZh: "3 次免费大改" },
  ],
  details: [
    {
      en: "Fixed packages with listed deliverables — no surprise modules or scope creep mid-build.",
      zh: "一口价套餐，交付内容写在套餐内，无中途隐藏模块或加价扩项。",
    },
    {
      en: "40% deposit to start · remaining 60% after you approve the preview.",
      zh: "40% 定金开工，预览验收合格后付尾款。",
    },
  ],
};

/** 我们承诺 — 左侧两条详情，右侧标题+三卡（与上面对称） */
export const proofPromise: ProofSection = {
  labelEn: "Our pledge",
  labelZh: "",
  titleEn: "What we promise for",
  titleZh: "我们承诺 · 为您做到",
  h2Tint: "pink",
  stats: [
    { value: "60+ min", labelEn: "Contact", labelZh: "深入对接" },
    { value: "72 h", labelEn: "Preview", labelZh: "出预览" },
    { value: "1 week", labelEn: "Delivery", labelZh: "交付上线" },
  ],
  details: [
    {
      en: "Thorough communication, professional photography, beautiful website design，fast delivered with free revisions.",
      zh: "细致的对接、专业的摄影、精美的建站，极速交付预览且支持免费修改。",
    },
    {
      en: "Contact-shoot-build-launch one-stop delivery, saving your valuable time and consistent brand identity.",
      zh: "沟通-摄影-建站-上线一条龙交付，节省您的宝贵精力，统一的品牌调性",
    },
  ],
};

export const demos = [
  {
    titleEn: "HarbourClean · Home Cleaning",
    titleZh: "家庭清洁 · 即时估价预约",
    href: "/demos/cleaning/",
    image: demoImages.cleaning,
    tag: "Home cleaning",
    localPort: 5173,
  },
  {
    titleEn: "Fibre Revive · Carpet Care",
    titleZh: "地毯清洗 · 深色对比转化",
    href: "/demos/carpet/",
    image: demoImages.carpet,
    tag: "Carpet care",
    localPort: 5178,
  },
  {
    titleEn: "Atelier Noir · Beauty & Nails",
    titleZh: "美容美甲 · 轻奢画册预约",
    href: "/demos/beauty/",
    image: demoImages.beauty,
    tag: "Beauty & nails",
    localPort: 5174,
  },
  {
    titleEn: "Harbour Move · Removals",
    titleZh: "搬家公司 · 清晰报价流程",
    href: "/demos/removals/",
    image: demoImages.removals,
    tag: "Removals",
    localPort: 5179,
  },
  {
    titleEn: "Meridian · Immigration & Study",
    titleZh: "留学移民 · 路径规划咨询",
    href: "/demos/immigration/",
    image: demoImages.immigration,
    tag: "Immigration",
    localPort: 5181,
  },
  {
    titleEn: "Yakiniku · Bilingual Booking",
    titleZh: "烧肉店 · 中英双语预约",
    href: "https://www.a5yakiniku.com",
    image: "/cases/a5-yakiniku.jpg",
    tag: "Restaurants & BBQ",
    localPort: 5177,
  },
  {
    titleEn: "Timberline · Tradies & Reno",
    titleZh: "装修工匠 · 作品与报价",
    href: "/demos/renovation/",
    image: demoImages.tradies,
    tag: "Tradies & renovation",
    localPort: 5182,
  },
  {
    titleEn: "Cove Dental · Clinics",
    titleZh: "精品诊所 · 当日安心预约",
    href: "/demos/dental/",
    image: demoImages.clinics,
    tag: "Clinics & wellness",
    localPort: 5183,
  },
  {
    titleEn: "Ledger Park · Accountants & Legal",
    titleZh: "会计律所 · 克制编辑排版",
    href: "/demos/advisory/",
    image: demoImages.advisors,
    tag: "Accountants & legal",
    localPort: 5184,
  },
  {
    titleEn: "Lane Goods · Local Retail",
    titleZh: "本地零售 · 选品与到店",
    href: "/demos/retail/",
    image: demoImages.retail,
    tag: "Retail & shops",
    localPort: 5185,
  },
  {
    titleEn: "Summit · Tutoring & Education",
    titleZh: "补习教育 · 课程与试听",
    href: "/demos/tutoring/",
    image: demoImages.tutoring,
    tag: "Tutoring",
    localPort: 5186,
  },
  {
    titleEn: "Northlight · Photography",
    titleZh: "摄影创意 · 电影感作品集",
    href: "https://www.gary-photos.com",
    image: demoImages.photographer,
    tag: "Photography",
    localPort: 5176,
  },
];
