import { ExternalLink } from 'lucide-react';
import RevealSection from '../common/RevealSection';

const FALLBACK_ATTRACTION_IMAGE =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85';

/** Nearby places: fully managed from Admin > Discover. */
export default function DiscoverSection({ attractions }) {
  const spots = attractions
    .filter((a) => a.isActive)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  if (!spots.length) return null;

  return (
    <section id="discover" className="pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <RevealSection className="border-t border-[#E7E2D8] pt-20">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">Curated Excursions</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
            Discover Mukutmanipur & Bankura
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {spots.map((spot) => {
            const imgSrc = spot.image || spot.imageUrl || spot.url;
            return (
              <div key={spot.id} className="bg-white border border-[#E7E2D8] overflow-hidden group">
                {imgSrc && (
                  <div className="h-52 overflow-hidden bg-stone-200">
                    <img
                      src={imgSrc}
                      alt={spot.title}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_ATTRACTION_IMAGE) {
                          e.currentTarget.src = FALLBACK_ATTRACTION_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <div className="p-6">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                    {spot.distance}
                  </span>
                  <h3 className="font-serif text-xl text-[#1C1917] mt-1 mb-2">{spot.title}</h3>
                  <p className="text-xs text-[#57534E] leading-relaxed font-light">{spot.description}</p>
                  {spot.mapUrl && (
                    <a
                      href={spot.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] hover:underline"
                    >
                      View on map <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
