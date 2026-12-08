import { BLOCKING_STATUSES } from '../config/statuses.js';
import { eachNight } from './dates.js';

/** Bookings that occupy at least one night of [checkIn, checkOut). */
export const bookingsOverlapping = (bookings, checkIn, checkOut) =>
  bookings.filter(
    (b) => BLOCKING_STATUSES.includes(b.status) && b.checkIn < checkOut && b.checkOut > checkIn,
  );

/**
 * Availability per category for a stay.
 * booked    = busiest single night in the range (a room is needed for EVERY night)
 * available = active rooms - rooms in maintenance - booked
 * Returns an object keyed by categoryId.
 */
export function getAvailability({ categories, rooms, bookings, checkIn, checkOut }) {
  const nights = eachNight(checkIn, checkOut);
  const result = {};
  for (const cat of categories) {
    const catRooms = rooms.filter((r) => r.categoryId === cat.id && r.isActive);
    const maintenance = catRooms.filter((r) => r.status === 'Maintenance').length;
    const catBookings = bookingsOverlapping(bookings, checkIn, checkOut).filter(
      (b) => b.categoryId === cat.id,
    );
    const booked = nights.reduce((peak, night) => {
      const used = catBookings
        .filter((b) => b.checkIn <= night && night < b.checkOut)
        .reduce((sum, b) => sum + Number(b.roomCount || 1), 0);
      return Math.max(peak, used);
    }, 0);
    const total = catRooms.length;
    result[cat.id] = { total, maintenance, booked, available: Math.max(0, total - maintenance - booked) };
  }
  return result;
}
