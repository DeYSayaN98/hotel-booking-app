import { getAvailability } from '../../lib/availability';
import { isISODate } from '../../lib/dates';

/** Shows the admin how many rooms are booked / free for the dates an enquiry asked for. */
export default function EnquiryAvailability({ enquiry, roomCategories, physicalRooms, bookings }) {
  const { checkIn, checkOut } = enquiry;
  if (!isISODate(checkIn) || !isISODate(checkOut) || checkOut <= checkIn) {
    return <span className="text-[#78716C]">Dates flexible</span>;
  }
  const av = getAvailability({
    categories: roomCategories,
    rooms: physicalRooms,
    bookings,
    checkIn,
    checkOut,
  });
  const mine = roomCategories.find((c) => c.name === enquiry.roomCategory);
  const a = mine && av[mine.id];
  const allFree = Object.values(av).reduce((s, x) => s + x.available, 0);
  const allBooked = Object.values(av).reduce((s, x) => s + x.booked, 0);

  return (
    <div className="leading-relaxed">
      {a && (
        <p className={`font-medium ${a.available === 0 ? 'text-red-700' : 'text-emerald-700'}`}>
          {a.available === 0 ? 'Sold out' : `${a.available} of ${a.total} free`}
        </p>
      )}
      {a && (
        <p className="text-[11px] text-[#78716C]">
          {a.booked} booked · {a.maintenance} maintenance
        </p>
      )}
      <p className="text-[11px] text-[#78716C]">
        All categories: {allBooked} booked, {allFree} free
      </p>
    </div>
  );
}
