import { validOffers } from '../../lib/pricing';

/** Public list of currently valid offers and active services (both managed in the admin). */
export default function OffersAndServices({ offers, services }) {
  const liveOffers = validOffers(offers).filter((o) => !o.code);
  const liveServices = services.filter((s) => s.isActive);
  if (!liveOffers.length && !liveServices.length) return null;

  return (
    <section id="offers-services" className="py-20 px-4 sm:px-8 bg-[#F5F1E8]/70 border-y border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {liveOffers.length > 0 && (
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">Current Offers</p>
            <h2 className="font-serif text-3xl text-[#1C1917] mb-6">Save On Your Stay</h2>
            <ul className="space-y-3">
              {liveOffers.map((o) => (
                <li key={o.id} className="bg-white border border-[#E7E2D8] p-5">
                  <p className="font-serif text-lg text-[#1C1917]">{o.title}</p>
                  <p className="text-xs text-[#78716C] mt-0.5">Valid until {o.validTo || 'further notice'}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {liveServices.length > 0 && (
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">Guest Services</p>
            <h2 className="font-serif text-3xl text-[#1C1917] mb-6">Make It Easier</h2>
            <ul className="space-y-3">
              {liveServices.map((s) => (
                <li
                  key={s.id}
                  className="bg-white border border-[#E7E2D8] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-serif text-lg text-[#1C1917]">{s.name}</p>
                    <p className="text-xs text-[#78716C] mt-0.5">{s.description}</p>
                  </div>
                  <span className="font-serif text-[#9A7B4F] shrink-0">
                    ₹{Number(s.price).toLocaleString('en-IN')}{' '}
                    <span className="text-[11px] text-[#78716C] font-sans">{s.unit}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
