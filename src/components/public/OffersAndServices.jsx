import { Calendar, Sparkles, Tag, ConciergeBell, ArrowUpRight } from 'lucide-react';
import RevealSection from '../common/RevealSection';
import { validOffers } from '../../lib/pricing';

const formatValidDate = (raw) => {
  if (!raw) return 'Ongoing';
  const str = String(raw).trim();
  const parsed = new Date(`${str}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return str;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatDiscountLabel = (offer) => {
  const kind = offer.type || offer.discountType;
  const val = Number(offer.value) || 0;
  if (!val) return 'Special Offer';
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

  return (
    <section
      id="offers-services"
      className="py-24 px-4 sm:px-8 bg-[#F5F1E8]/70 border-y border-[#E7E2D8]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Current Offers */}
        {liveOffers.length > 0 && (
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-1.5">
                  Current Offers
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
                  Save On Your Stay
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                <Sparkles className="w-3.5 h-3.5 text-[#9A7B4F]" />
                Direct Booking Benefits
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {liveOffers.map((o) => {
                const minNights = Number(o.minNights) || 1;
                return (
                  <div
                    key={o.id}
                    className="bg-white border border-[#E7E2D8] border-t-2 border-t-[#9A7B4F] p-6 flex flex-col justify-between hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F5F1E8] text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-semibold">
                          <Tag className="w-3 h-3" />
                          {formatDiscountLabel(o)}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
                          {minNights > 1 ? `Min. ${minNights} nights` : 'Any stay'}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl text-[#1C1917]">{o.title}</h3>
                      {o.description && (
                        <p className="text-xs text-[#57534E] font-light leading-relaxed mt-1.5">
                          {o.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#E7E2D8] flex items-center justify-between gap-3 text-[11px] text-[#78716C]">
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
                          Enquire
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        )}

        {/* Guest Services */}
        {liveServices.length > 0 && (
          <RevealSection delay={100}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-1.5">
                  Guest Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
                  Make It Easier
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                <ConciergeBell className="w-3.5 h-3.5 text-[#9A7B4F]" />
                Curated Add-Ons
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveServices.map((s) => {
                const price = Number(s.price) || 0;
                return (
                  <div
                    key={s.id}
                    className="bg-white border border-[#E7E2D8] p-6 flex flex-col justify-between hover:border-[#9A7B4F]/70 hover:shadow-md transition-all"
                  >
                    <div>
                      <h3 className="font-serif text-xl text-[#1C1917] leading-snug">
                        {s.name}
                      </h3>
                      {s.description && (
                        <p className="text-xs text-[#57534E] font-light leading-relaxed mt-2">
                          {s.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#E7E2D8] flex items-baseline justify-between gap-2">
                      {price > 0 ? (
                        <>
                          <span className="font-serif text-xl text-[#9A7B4F]">
                            ₹{price.toLocaleString('en-IN')}
                          </span>
                          {s.unit && (
                            <span className="text-[10px] uppercase tracking-[0.18em] text-[#78716C]">
                              {s.unit}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-semibold">
                          Complimentary
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        )}
      </div>
    </section>
  );
}
