import { ShieldCheck, Car, Wifi, Mountain } from 'lucide-react';
import RevealSection from '../common/RevealSection';
import { PHOTOS } from '../../data/photos';

export default function StorySection() {
  return (
    <section id="lodge-story" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F]">
            The Sanctuary • Khatra, Bankura
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#1C1917]">
            A Serene Base to Explore the Rolling Hills of Jangalmahal
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed font-light">
            Set along the scenic Khatra–Mukutmanipur corridor, Shivam Lodge is crafted for families,
            road-trippers, and discerning travelers seeking calm elegance without compromise. Wake up to
            gentle views of Bankura’s small hills, step into our secure gated estate, and reach Mukutmanipur
            Dam in just ten minutes.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E7E2D8]">
            <div>
              <span className="block font-serif text-3xl text-[#1C1917]">25</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">Curated Rooms</span>
            </div>
            <div>
              <span className="block font-serif text-3xl text-[#1C1917]">30+</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">Gated Car Slots</span>
            </div>
            <div>
              <span className="block font-serif text-3xl text-[#1C1917]">10 Min</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">To Mukutmanipur</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="overflow-hidden border border-[#E7E2D8] bg-white p-3 shadow-sm">
            <img
              src={PHOTOS.hillsLake}
              alt="Scenic hills and waters near Mukutmanipur Dam"
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-6 -left-6 bg-white border border-[#E7E2D8] px-6 py-4 shadow-lg">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F]">Prime Location</p>
            <p className="font-serif text-lg text-[#1C1917] mt-0.5">Kangsabati & Small Hills Vista</p>
          </div>
        </div>
      </RevealSection>

      {/* FOUR ARCHITECTURAL PILLARS */}
      <RevealSection delay={150} className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: Car,
            title: 'Expansive Gated Parking',
            subtitle: '30+ Cars & Coaches',
            desc: 'One of Khatra’s largest private, paved, and walled parking compounds for SUVs, sedans, and family tourers.',
          },
          {
            icon: ShieldCheck,
            title: '24/7 Guarded Security',
            subtitle: 'Manned & CCTV Monitored',
            desc: 'Round-the-clock uniformed security guards and full perimeter surveillance for complete family peace of mind.',
          },
          {
            icon: Mountain,
            title: 'Panoramic Hill Views',
            subtitle: 'Natural Serenity',
            desc: 'Elevated vistas overlooking surrounding small hills and lush greenery away from highway congestion.',
          },
          {
            icon: Wifi,
            title: 'High-Speed Wi-Fi & Service',
            subtitle: 'Modern Comforts',
            desc: 'Complimentary high-speed fiber internet, 100% generator power backup, and prompt in-room dining.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="bg-white border border-[#E7E2D8] p-7 hover:border-[#9A7B4F] transition-colors group"
            >
              <Icon className="w-6 h-6 text-[#9A7B4F] mb-5 stroke-[1.5]" />
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F] mb-1">{pillar.subtitle}</p>
              <h3 className="font-serif text-xl text-[#1C1917] mb-3">{pillar.title}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed font-light">{pillar.desc}</p>
            </div>
          );
        })}
      </RevealSection>
    </section>
  );
}
