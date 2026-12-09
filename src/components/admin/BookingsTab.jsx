import { useMemo, useState } from 'react';
import CrudPanel from './CrudPanel';
import { BLOCKING_STATUSES, BOOKING_STATUSES } from '../../config/constants';
import { bookingsOverlapping, getAvailability } from '../../lib/availability';
import { addDays, todayISO } from '../../lib/dates';

const dateInput =
  'bg-white border border-[#E7E2D8] px-3 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none';

export default function BookingsTab({
  roomCategories,
  physicalRooms,
  bookings,
  create,
  update,
  remove,
  perms,
}) {
  const [checkIn, setCheckIn] = useState(todayISO());
  const [checkOut, setCheckOut] = useState(addDays(todayISO(), 1));
  const valid = Boolean(checkIn && checkOut && checkOut > checkIn);

  const availability = useMemo(
    () =>
      valid
        ? getAvailability({ categories: roomCategories, rooms: physicalRooms, bookings, checkIn, checkOut })
        : {},
    [valid, roomCategories, physicalRooms, bookings, checkIn, checkOut],
  );
  const inRange = valid ? bookingsOverlapping(bookings, checkIn, checkOut) : [];
  const catName = (id) => roomCategories.find((c) => c.id === id)?.name ?? id;

  // Stops double booking: the new/edited booking must fit in what is free.
  const validate = (r, editingId) => {
    if (!r.checkIn || !r.checkOut || r.checkOut <= r.checkIn) {
      return 'Check-out must be after check-in.';
    }
    const requestedRooms = Math.max(1, Number(r.roomCount) || 1);
    if (!BLOCKING_STATUSES.includes(r.status)) return '';
    const others = bookings.filter((b) => b.id !== editingId);
    const free =
      getAvailability({
        categories: roomCategories,
        rooms: physicalRooms,
        bookings: others,
        checkIn: r.checkIn,
        checkOut: r.checkOut,
      })[r.categoryId]?.available ?? 0;
    return requestedRooms > free ? `Only ${free} room(s) free in this category for those dates.` : '';
  };

  const fields = [
    { key: 'guestName', label: 'Guest Name' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'categoryId',
      label: 'Room Category',
      type: 'select',
      default: roomCategories[0]?.id || '',
      options: roomCategories.map((c) => ({ value: c.id, label: c.name })),
    },
    { key: 'roomCount', label: 'Rooms', type: 'number', default: 1 },
    { key: 'checkIn', label: 'Check-In', type: 'date' },
    { key: 'checkOut', label: 'Check-Out', type: 'date' },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      default: 'Confirmed',
      options: BOOKING_STATUSES.map((s) => ({ value: s, label: s })),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E7E2D8] p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-[#1C1917]">Availability By Date</h2>
        <p className="text-xs text-[#78716C] mt-0.5 mb-5">
          Pick any dates (for example when an enquiry arrives) to see what is booked and what is still free.
        </p>
        <div className="flex flex-wrap gap-4 mb-6">
          <label className="text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
            Check-In
            <br />
            <input
              type="date"
              className={dateInput}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>
          <label className="text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
            Check-Out
            <br />
            <input
              type="date"
              className={dateInput}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </label>
        </div>
        {!valid ? (
          <p className="text-xs text-red-700">Check-out must be after check-in.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roomCategories.map((c) => {
              const a = availability[c.id] || { total: 0, maintenance: 0, booked: 0, available: 0 };
              return (
                <div key={c.id} className="border border-[#E7E2D8] bg-[#FCFAF6] p-5">
                  <h3 className="font-serif text-lg text-[#1C1917] mb-3">{c.name}</h3>
                  <p className={`font-serif text-3xl ${a.available ? 'text-emerald-700' : 'text-red-700'}`}>
                    {a.available} <span className="text-xs font-sans text-[#78716C]">free</span>
                  </p>
                  <p className="text-xs text-[#57534E] mt-2">
                    {a.booked} booked · {a.maintenance} maintenance · {a.total} total
                  </p>
                </div>
              );
            })}
          </div>
        )}
        {valid && (
          <div className="mt-6 text-xs">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] mb-2">
              Bookings touching these dates ({inRange.length})
            </p>
            {inRange.length === 0 ? (
              <p className="text-[#78716C]">No bookings for these dates.</p>
            ) : (
              <ul className="divide-y divide-[#E7E2D8] border border-[#E7E2D8]">
                {inRange.map((b) => (
                  <li key={b.id} className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
                    <span>
                      <strong>{b.guestName}</strong> · {b.roomCount} × {catName(b.categoryId)}
                    </span>
                    <span className="text-[#78716C]">
                      {b.checkIn} → {b.checkOut}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <CrudPanel
        perms={perms}
        title="All Bookings"
        hint="Add, edit or cancel bookings. A confirmed booking is blocked if there are not enough free rooms."
        items={[...bookings].sort((a, b) => (a.checkIn || '').localeCompare(b.checkIn || ''))}
        fields={fields}
        validate={validate}
        activeToggle={false}
        onCreate={(r) => create('bookings', r)}
        onUpdate={(id, patch) => update('bookings', id, patch)}
        onDelete={(id) => remove('bookings', id)}
      />
    </div>
  );
}
