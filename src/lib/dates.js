// All dates are plain 'YYYY-MM-DD' strings (same as SQL DATE), compared as text.
// Check-out day is NOT a stayed night, so a guest leaving on the 29th frees the room for the 29th.
const DAY = 86400000;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const isISODate = (s) => typeof s === 'string' && ISO_DATE_RE.test(s.trim());

const toUTC = (iso) => {
  if (!isISODate(iso)) return NaN;
  const [y, m, d] = iso.trim().split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const addDays = (iso, n) => {
  const base = toUTC(iso);
  if (Number.isNaN(base)) return '';
  return new Date(base + Number(n || 0) * DAY).toISOString().slice(0, 10);
};

export const nightsBetween = (a, b) => {
  const start = toUTC(a);
  const end = toUTC(b);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.round((end - start) / DAY);
};

export const eachNight = (checkIn, checkOut) => {
  const count = Math.max(0, nightsBetween(checkIn, checkOut));
  return Array.from({ length: count }, (_, i) => addDays(checkIn, i));
};
