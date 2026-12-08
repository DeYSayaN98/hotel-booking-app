// All dates are plain 'YYYY-MM-DD' strings (same as MySQL DATE), compared as text.
// Check-out day is NOT a stayed night, so a guest leaving on the 29th frees the room for the 29th.
const DAY = 86400000;
const toUTC = (iso) => Date.UTC(...iso.split('-').map((n, i) => (i === 1 ? n - 1 : +n)));

export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const addDays = (iso, n) => new Date(toUTC(iso) + n * DAY).toISOString().slice(0, 10);
export const nightsBetween = (a, b) => Math.round((toUTC(b) - toUTC(a)) / DAY);
export const isISODate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
export const eachNight = (checkIn, checkOut) =>
  Array.from({ length: Math.max(0, nightsBetween(checkIn, checkOut)) }, (_, i) => addDays(checkIn, i));
