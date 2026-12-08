import { todayISO } from './dates.js';

export const validOffers = (offers, onDate = todayISO()) =>
  offers.filter(
    (o) => o.isActive && (!o.validFrom || o.validFrom <= onDate) && (!o.validTo || o.validTo >= onDate),
  );

/** Best offer for one category. Offers with a code only apply when that code is typed. */
export function bestOffer({ category, nights, offers, code = '', onDate }) {
  let best = null;
  for (const o of validOffers(offers, onDate)) {
    const forCategory = !o.categoryIds?.length || o.categoryIds.includes(category.id);
    const codeOk = !o.code || o.code.toUpperCase() === code.trim().toUpperCase();
    if (!forCategory || !codeOk || nights < (o.minNights || 1)) continue;
    const off = o.type === 'percent' ? (category.basePrice * o.value) / 100 : Number(o.value);
    if (!best || off > best.off)
      best = { offer: o, off, perNight: Math.max(0, Math.round(category.basePrice - off)) };
  }
  return best;
}
