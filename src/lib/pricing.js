import { todayISO } from './dates.js';

export const validOffers = (offers = [], onDate = todayISO()) =>
  offers.filter(
    (o) =>
      o &&
      o.isActive &&
      (!o.validFrom || o.validFrom <= onDate) &&
      (!o.validTo || o.validTo >= onDate),
  );

/** Best offer for one category. Offers with a code only apply when that code is typed. */
export function bestOffer({ category, nights = 1, offers = [], code = '', onDate }) {
  if (!category) return null;

  const normalizedCode = String(code || '').trim().toUpperCase();
  const stayNights = Number(nights) || 0;
  const basePrice = Number(category.basePrice) || 0;

  let best = null;

  for (const o of validOffers(offers, onDate)) {
    const categoryIds = Array.isArray(o.categoryIds) ? o.categoryIds : [];
    const forCategory = !categoryIds.length || categoryIds.includes(category.id);
    const codeOk = !o.code || String(o.code).trim().toUpperCase() === normalizedCode;
    const minNights = Number(o.minNights) || 1;

    if (!forCategory || !codeOk || stayNights < minNights) continue;

    const offerType = o.type || o.discountType;
    const numericValue = Number(o.value) || 0;
    const off = offerType === 'percent' ? (basePrice * numericValue) / 100 : numericValue;

    if (!best || off > best.off) {
      best = {
        offer: o,
        off,
        perNight: Math.max(0, Math.round(basePrice - off)),
      };
    }
  }

  return best;
}
