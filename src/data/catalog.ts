/**
 * Single source of truth for products and prices (AUD).
 * Home, pricing page and the quote calculator all read from here.
 * No GST wording on purpose (owner has not decided yet).
 */

/** Website package list prices (before the year-end deal). */
export const websiteList = {
  essential: 1280,
  standard: 1580,
  visual: 1880,
  flagship: 2280,
};

export const care = {
  lite: 59,
  plus: 99,
  pro: 149,
  /** two months free when paying a year up front */
  annualMonthsPaid: 10,
  smallJobPer30Min: 60,
};

export const search = {
  gbpSetup: 250,
  localSeoMonthly: 149,
  aiSeoSetup: 790,
  aiSeoMonthly: 149,
  onPageFrom: 120,
};

/** Website AI chat / after-hours enquiry assistant */
export const aiChat = {
  setup: 390,
  monthly: 99,
};

export const ads = {
  setup: 590,
  monthly: 249,
};

export const extras = {
  bilingual: 200,
  rush: 150,
  extraPage: 120,
  bookingApproval: 180,
  /** booking system: form + email only / with backend database */
  bookingBasic: 259,
  bookingDb: 389,
  businessEmailSetup: 150,
  photoShoot12: 350,
  photoShoot25: 600,
};

export const usd = (n: number) => `$${n.toLocaleString("en-AU")}`;
