import { BLOCKING_STATUSES } from '../config/statuses.js';
import { eachNight } from './dates.js';

const normalizeStatus = (value) => String(value ?? '').trim().toLowerCase();

/** Bookings that occupy at least one night of [checkIn, checkOut). */
export const bookingsOverlapping = (bookings, checkIn, checkOut) => {
  const blocking = new Set(BLOCKING_STATUSES.map(normalizeStatus));
  return bookings.filter(
    (b) =>
      blocking.has(normalizeStatus(b.status)) &&
      Boolean(b.checkIn) &&
      Boolean(b.checkOut) &&
      b.checkIn < checkOut &&
      b.checkOut > checkIn,
  );
};

/**
 * Availability per category for a stay.
 * booked    = busiest single night in the range (a room is needed for EVERY night)
 * available = active rooms - rooms in maintenance - booked
 * Returns an object keyed by categoryId.
 */
export function getAvailability({ categories, rooms, bookings, checkIn, checkOut }) {
  const nights = eachNight(checkIn, checkOut);
  const overlapping = bookingsOverlapping(bookings, checkIn, checkOut);
  const result = {};

  for (const cat of categories) {
    const catRooms = rooms.filter(
      (r) => r.categoryId === cat.id && Boolean(r.isActive),
    );
    const maintenance = catRooms.filter(
      (r) => normalizeStatus(r.status) === 'maintenance',
    ).length;
    const catBookings = overlapping.filter((b) => b.categoryId === cat.id);

    const booked = nights.reduce((peak, night) => {
      const used = catBookings
        .filter((b) => b.checkIn <= night && night < b.checkOut)
        .reduce((sum, b) => sum + Math.max(1, Number(b.roomCount) || 1), 0);
      return Math.max(peak, used);
    }, 0);

    const total = catRooms.length;
    result[cat.id] = {
      total,
      maintenance,
      booked,
      available: Math.max(0, total - maintenance - booked),
    };
  }

  return result;
}
