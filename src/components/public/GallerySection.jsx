import { Maximize2 } from 'lucide-react';
import RevealSection from '../common/RevealSection';

const FALLBACK_GALLERY_IMAGE =
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85';

export default function GallerySection({
  galleryFilter,
  setGalleryFilter,
  filteredGallery,
  setLightboxItem,
  galleryCategories,
}) {
  return (
    <section id="gallery-section" className="py-24 px-4 sm:px-8 bg-[#F5F1E8]/70 border-y border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">Visual Journal</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917]">
              Estate & Surroundings
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                  galleryFilter === cat
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white text-[#57534E] border-[#E7E2D8] hover:border-[#9A7B4F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredGallery.map((item) => {
            const imgSrc = item.url || item.imageUrl || item.image || FALLBACK_GALLERY_IMAGE;
            return (
              <button
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="group relative h-64 overflow-hidden bg-stone-200 text-left border border-[#E7E2D8]"
              >
                <img
                  src={imgSrc}
                  alt={item.title}
                  onError={(e) => {
                    if (e.currentTarget.src !== FALLBACK_GALLERY_IMAGE) {
                      e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="block text-[9px] uppercase tracking-[0.22em] text-[#E7D7B9]">
                    {item.category}
                  </span>
                  <span className="block font-serif text-base mt-0.5">{item.title}</span>
                </div>
                <Maximize2 className="w-4 h-4 text-white/80 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
