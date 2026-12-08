import { ArrowUpRight } from 'lucide-react';
import { PHOTOS } from '../../data/photos';

export default function Hero({ enquiryForm, setEnquiryForm, roomCategories, onCheckAvailability, settings }) {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-12 px-4 sm:px-8 overflow-hidden">
      {/* High-Res Background Photo with Subtle Slow Scale */}
      <img
        src={settings.heroImage || PHOTOS.heroEstate}
        alt="Shivam Lodge Boutique Estate near Mukutmanipur Hills"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-[12000ms]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />

      <div className="relative z-10 max-w-4xl mx-auto text-center text-white my-auto pt-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#E7D7B9] mb-5">{settings.heroEyebrow}</p>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] font-normal leading-[1.12] tracking-tight">
          {settings.heroTitle}
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-white/85 font-light leading-relaxed">
          {settings.heroSubtitle}
        </p>
      </div>

      {/* ARCHITECTURAL FLOATING STAY BAR (TAJ / POSTCARD STYLE) */}
      <div className="relative z-10 max-w-6xl mx-auto w-full mt-12">
        <div className="bg-[#FCFAF6]/98 backdrop-blur-md border border-[#E7E2D8] shadow-2xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-[#78716C] mb-1.5">
                Check-In
              </label>
              <input
                type="date"
                value={enquiryForm.checkIn}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, checkIn: e.target.value })}
                className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-[#78716C] mb-1.5">
                Check-Out
              </label>
              <input
                type="date"
                value={enquiryForm.checkOut}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, checkOut: e.target.value })}
                className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-[#78716C] mb-1.5">
                Accommodation
              </label>
              <select
                value={enquiryForm.roomCategory}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, roomCategory: e.target.value })}
                className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none"
              >
                {roomCategories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} (₹{c.basePrice.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-[#78716C] mb-1.5">
                Guests
              </label>
              <select
                value={enquiryForm.guests}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, guests: Number(e.target.value) })}
                className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#9A7B4F] focus:outline-none"
              >
                {[1, 2, 3, 4, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={onCheckAvailability}
              className="w-full bg-[#1C1917] text-[#FCFAF6] py-3 px-5 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#9A7B4F] transition-colors flex items-center justify-center gap-2"
            >
              <span>Check Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
