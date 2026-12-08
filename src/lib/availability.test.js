import test from 'node:test';
import assert from 'node:assert/strict';
import { getAvailability } from './availability.js';
import { bestOffer } from './pricing.js';
import { nightsBetween } from './dates.js';

const categories = [{ id: 'dlx', basePrice: 3000 }];
const rooms = Array.from({ length: 5 }, (_, i) => ({
  id: `r${i}`,
  categoryId: 'dlx',
  isActive: true,
  status: i === 0 ? 'Maintenance' : 'Available',
}));
const bk = (checkIn, checkOut, roomCount, status = 'Confirmed') => ({
  categoryId: 'dlx',
  checkIn,
  checkOut,
  roomCount,
  status,
});
const run = (bookings, checkIn, checkOut) =>
  getAvailability({ categories, rooms, bookings, checkIn, checkOut }).dlx;

test('maintenance rooms are counted and removed from availability', () => {
  assert.deepEqual(run([], '2026-11-27', '2026-11-28'), {
    total: 5,
    maintenance: 1,
    booked: 0,
    available: 4,
  });
});

test('booking 27→29: enquiries for the 27th or 28th see it, the 29th does not', () => {
  const b = [bk('2026-11-27', '2026-11-29', 2)];
  assert.equal(run(b, '2026-11-27', '2026-11-28').booked, 2);
  assert.equal(run(b, '2026-11-28', '2026-11-29').booked, 2);
  assert.equal(run(b, '2026-11-29', '2026-11-30').booked, 0);
  assert.equal(run(b, '2026-11-27', '2026-11-28').available, 2);
});

test('multi-night stay uses the busiest night, not the sum of overlapping bookings', () => {
  const b = [bk('2026-11-27', '2026-11-28', 3), bk('2026-11-28', '2026-11-29', 2)];
  assert.equal(run(b, '2026-11-27', '2026-11-29').booked, 3);
});

test('cancelled and checked-out bookings do not block rooms', () => {
  const b = [
    bk('2026-11-27', '2026-11-29', 2, 'Cancelled'),
    bk('2026-11-27', '2026-11-29', 1, 'Checked-Out'),
  ];
  assert.equal(run(b, '2026-11-27', '2026-11-28').booked, 0);
});

test('offers: auto offer needs min nights, code offer needs the code', () => {
  const offers = [
    {
      id: 'a',
      title: '10%',
      code: '',
      type: 'percent',
      value: 10,
      minNights: 2,
      categoryIds: [],
      isActive: true,
    },
    {
      id: 'b',
      title: '300 off',
      code: 'WIN',
      type: 'flat',
      value: 400,
      minNights: 1,
      categoryIds: [],
      isActive: true,
    },
    {
      id: 'c',
      title: 'off',
      code: '',
      type: 'percent',
      value: 50,
      minNights: 1,
      categoryIds: [],
      isActive: false,
    },
  ];
  const c = categories[0];
  assert.equal(bestOffer({ category: c, nights: 1, offers, onDate: '2026-12-01' }), null);
  assert.equal(bestOffer({ category: c, nights: 2, offers, onDate: '2026-12-01' }).perNight, 2700);
  assert.equal(
    bestOffer({ category: c, nights: 2, offers, code: 'win', onDate: '2026-12-01' }).offer.id,
    'b',
  );
  assert.equal(nightsBetween('2026-11-27', '2026-11-29'), 2);
});
