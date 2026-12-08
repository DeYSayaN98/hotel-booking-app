import { useState } from 'react';
import { bestOffer } from '../../lib/pricing';
import { nightsBetween } from '../../lib/dates';

/** Shown under the hero after "Check Availability": live room counts + offer prices. */
export default function AvailabilityResults({
  checkIn,
  checkOut,
  roomCategories,
  availability,
  offers,
  onEnquire,
  onClose,
}) {
  const [code, setCode] = useState('');
  const validDates = checkIn && checkOut && checkOut > checkIn;
  const nights = validDates ? nightsBetween(checkIn, checkOut) : 0;

  return (
    <section id="availability-results" className="px-4 sm:px-8 py-14 max-w-6xl mx-auto">
      <div className="bg-white border border-[#E7E2D8] shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F]">Live Availability</p>
            <h2 className="font-serif text-2xl text-[#1C1917]">
              {validDates
                ? `${checkIn} to ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`
                : 'Choose your dates'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Promo code"
              className="w-32 bg-[#FCFAF6] border border-[#E7E2D8] px-3 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none"
            />
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em]"
            >
              Close
            </button>
          </div>
        </div>

        {!validDates ? (
          <p className="text-sm text-[#57534E]">
            Select a check-in date and a later check-out date in the bar above, then press Check Availability.
          </p>
        ) : (
          <ul className="divide-y divide-[#E7E2D8] border border-[#E7E2D8]">
            {roomCategories.map((cat) => {
              const free = availability[cat.id]?.available ?? 0;
              const deal = bestOffer({ category: cat, nights, offers, code, onDate: checkIn });
              return (
                <li key={cat.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg text-[#1C1917]">{cat.name}</h3>
                    <p className={`text-xs font-medium ${free ? 'text-emerald-700' : 'text-red-700'}`}>
                      {free === 0
                        ? 'Fully booked for these dates'
                        : `${free} ${free === 1 ? 'room' : 'rooms'} available`}
                    </p>
                    {deal && <p className="text-[11px] text-[#9A7B4F] mt-0.5">{deal.offer.title}</p>}
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      {deal && (
                        <span className="block text-xs text-[#78716C] line-through">
                          ₹{cat.basePrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="font-serif text-2xl text-[#1C1917]">
                        ₹{(deal ? deal.perNight : cat.basePrice).toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#78716C]"> / night</span>
                    </div>
                    <button
                      disabled={!free}
                      onClick={() => onEnquire(cat)}
                      className="px-5 py-2.5 bg-[#9A7B4F] text-white text-[10px] uppercase tracking-[0.18em] font-semibold hover:bg-[#82663F] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Enquire
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
