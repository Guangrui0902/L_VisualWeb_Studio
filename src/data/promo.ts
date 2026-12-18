/**
 * Year-end deal. List price is the standard price; the deal is time-limited.
 * After `endsAt` the site automatically shows list prices only (no strike-through),
 * so the "was" price is a genuine price from that date on.
 */
export const PROMO = {
  endsAt: "2027-01-24T23:59:59+11:00",
  endsLabelEn: "24 Jan 2027",
  endsLabelZh: "2027 年 1 月 24 日",
  off: 300,
  nameEn: "Year-end deal",
  nameZh: "年末优惠",
};

export function promoActive(now: Date = new Date()): boolean {
  return now.getTime() <= Date.parse(PROMO.endsAt);
}

/** Price the customer pays right now for a website package with this list price. */
export function priceNow(list: number): number {
  return promoActive() ? list - PROMO.off : list;
}
