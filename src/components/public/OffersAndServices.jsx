import { Calendar, Sparkles, Tag, ConciergeBell, ArrowUpRight } from 'lucide-react';
import RevealSection from '../common/RevealSection';
import { validOffers } from '../../lib/pricing';

const formatValidDate = (raw) => {
  if (!raw) return 'Further notice';
  const str = String(raw).trim();
  const parsed = new Date(`${str}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return str;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatDiscountBadge = (offer) => {
  const kind = offer.type || offer.discountType;
  const val = Number(offer.value) || 0;
  if (!val) return 'Special Privilege';
  return kind === 'percent' ? `${val}% OFF` : `₹${val.toLocaleString('en-IN')} OFF`;
};

/** Public list of currently valid offers and active services (both managed in the admin). */
export default function OffersAndServices({
  offers = [],
  services = [],
  scrollToSection,
}) {
  const liveOffers = validOffers(offers).filter((o) => !o.code);
  const liveServices = services.filter((s) => s.isActive);

  if (!liveOffers.length && !liveServices.length) return null;

  const hasBoth = liveOffers.length > 0 && liveServices.length > 0;

  return (
    <section
      id="offers-services"
      className="py-24 px-4 sm:px-8 bg-[#F5F1E8]/70 border-y border-[#E7E2D8]"
    >
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 ${
          hasBoth ? 'lg:grid-cols-2 gap-12 lg:gap-16' : 'gap-10'
        }`}
      >
        {/* Left Column: Current Offers */}
        {liveOffers.length > 0 && (
          <RevealSection>
            <div className="flex items-end justify-between gap-4 pb-5 mb-7 border-b border-[#E7E2D8]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">
                  Current Offers
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
                  Save On Your Stay
                </h2>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                <Sparkles className="w-3.5 h-3.5 text-[#9A7B4F]" />
                Direct Booking Privileges
              </span>
            </div>

            <ul className="space-y-4">
              {liveOffers.map((o) => {
                const minNights = Number(o.minNights) || 1;
                return (
                  <li
                    key={o.id}
                    className="group bg-white border border-[#E7E2D8] hover:border-[#9A7B4F]/70 transition-all p-6 relative overflow-hidden"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FCFAF6] border border-[#E7E2D8] text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-semibold">
                        <Tag className="w-3 h-3" />
                        {formatDiscountBadge(o)}
                      </span>

                      {minNights > 1 && (
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#57534E] bg-[#F5F1E8] px-2.5 py-1">
                          Min. {minNights} Nights
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl text-[#1C1917] leading-snug">
                      {o.title}
                    </h3>

                    {o.description && (
                      <p className="text-xs text-[#57534E] font-light leading-relaxed mt-1.5">
                        {o.description}
                      </p>
                    )}

                    <div className="mt-4 pt-3.5 border-t border-[#E7E2D8]/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#78716C]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9A7B4F]" />
                        Valid until{' '}
                        <strong className="font-medium text-[#1C1917]">
                          {formatValidDate(o.validTo)}
                        </strong>
                      </span>

                      {typeof scrollToSection === 'function' && (
                        <button
                          type="button"
                          onClick={() => scrollToSection('direct-enquiry')}
                          className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-semibold hover:underline"
                        >
                          Claim Offer
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </RevealSection>
        )}

        {/* Right Column: Guest Services */}
        {liveServices.length > 0 && (
          <RevealSection delay={100}>
            <div className="flex items-end justify-between gap-4 pb-5 mb-7 border-b border-[#E7E2D8]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">
                  Guest Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
                  Make It Easier
                </h2>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                <ConciergeBell className="w-3.5 h-3.5 text-[#9A7B4F]" />
                On-Demand Concierge
              </span>
            </div>

            <ul className="space-y-4">
              {liveServices.map((s) => {
                const numericPrice = Number(s.price) || 0;
                return (
                  <li
                    key={s.id}
                    className="bg-white border border-[#E7E2D8] hover:border-[#9A7B4F]/70 transition-all p-6 flex items-start justify-between gap-5"
                  >
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl text-[#1C1917] leading-snug">
                        {s.name}
                      </h3>
                      {s.description && (
                        <p className="text-xs text-[#57534E] font-light leading-relaxed mt-1.5">
                          {s.description}
                        </p>
                      )}
                    </div>

                    <div className="text-right shrink-0 pl-4 border-l border-[#E7E2D8]">
                      {numericPrice > 0 ? (
                        <>
                          <span className="block font-serif text-xl text-[#9A7B4F] leading-none">
                            ₹{numericPrice.toLocaleString('en-IN')}
                          </span>
                          {s.unit && (
                            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#78716C] mt-1.5">
                              {s.unit}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="inline-block px-2.5 py-1 bg-[#FCFAF6] border border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] font-medium">
                          Complimentary
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </RevealSection>
        )}
      </div>
    </section>
  );
}
