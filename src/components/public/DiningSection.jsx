import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Utensils } from 'lucide-react';
import RevealSection from '../common/RevealSection';
import { PHOTOS } from '../../data/photos';

const bySort = (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0);

export const VegMark = ({ isVeg }) => (
  <span
    className={`inline-flex w-3.5 h-3.5 border items-center justify-center ${isVeg ? 'border-emerald-700' : 'border-red-700'}`}
    title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-red-700'}`} />
  </span>
);

/** Restaurant intro (editable text/photo) + menu: section tabs, sliding carousel, tap a dish for details. */
export default function DiningSection({ settings, menuCategories, dishes, onSelectDish }) {
  const [category, setCategory] = useState('all');
  const track = useRef(null);

  const sections = menuCategories.filter((c) => c.isActive).sort(bySort);
  const sectionIds = new Set(sections.map((c) => c.id));
  const current = sectionIds.has(category) ? category : 'all';
  const visible = dishes
    .filter(
      (d) => d.isActive && sectionIds.has(d.categoryId) && (current === 'all' || d.categoryId === current),
    )
    .sort(bySort);
  const slide = (dir) => track.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  return (
    <section id="dining-experiences" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="border border-[#E7E2D8] bg-white p-3">
            <img
              src={settings.diningImage || PHOTOS.diningTable}
              alt={settings.diningTitle}
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F]">{settings.diningEyebrow}</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917]">
            {settings.diningTitle}
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed font-light">{settings.diningDescription}</p>
        </div>
      </RevealSection>

      {sections.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#E7E2D8]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {[{ id: 'all', name: 'Full Menu' }, ...sections].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors ${current === c.id ? 'bg-[#1C1917] text-white border-[#1C1917]' : 'bg-white text-[#57534E] border-[#E7E2D8] hover:border-[#9A7B4F]'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => slide(-1)}
                aria-label="Previous dishes"
                className="p-2.5 border border-[#E7E2D8] bg-white hover:border-[#9A7B4F]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => slide(1)}
                aria-label="Next dishes"
                className="p-2.5 border border-[#E7E2D8] bg-white hover:border-[#9A7B4F]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="text-sm text-[#78716C]">No dishes in this section yet.</p>
          ) : (
            <div
              ref={track}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin]"
            >
              {visible.map((d) => (
                <button
                  key={d.id}
                  onClick={() => onSelectDish(d)}
                  className="group snap-start shrink-0 w-64 text-left bg-white border border-[#E7E2D8] hover:border-[#9A7B4F] transition-colors"
                >
                  <div className="h-40 overflow-hidden bg-[#F5F1E8] flex items-center justify-center">
                    {d.image ? (
                      <img
                        src={d.image}
                        alt={d.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <Utensils className="w-8 h-8 text-[#9A7B4F]/50" />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1.5">
                      <VegMark isVeg={d.isVeg} />
                      {d.tag && (
                        <span className="text-[9px] uppercase tracking-[0.2em] text-[#9A7B4F]">{d.tag}</span>
                      )}
                    </div>
                    <h4 className="font-serif text-lg text-[#1C1917] leading-snug line-clamp-2">{d.name}</h4>
                    <p className="text-xs text-[#78716C] font-light mt-1 line-clamp-2">{d.description}</p>
                    <p className="font-serif text-[#9A7B4F] mt-3">
                      ₹{Number(d.price).toLocaleString('en-IN')}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
          <p className="text-[11px] text-[#78716C] mt-1">Slide through the dishes and tap one for details.</p>
        </div>
      )}
    </section>
  );
}
