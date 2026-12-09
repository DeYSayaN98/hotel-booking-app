import { Users, Mountain, BedDouble } from 'lucide-react';
import RevealSection from '../common/RevealSection';

const FALLBACK_ROOM_IMAGE =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85';

export default function RoomsSection({
  roomFilter,
  setRoomFilter,
  displayedCategories,
  availability,
  availabilityLabel,
  totalRooms,
  setActiveRoomModal,
  setEnquiryForm,
  scrollToSection,
}) {
  const resolveRoomImage = (room) => {
    if (typeof room?.image === 'string' && room.image.trim()) return room.image.trim();
    if (typeof room?.imageUrl === 'string' && room.imageUrl.trim()) return room.imageUrl.trim();
    if (Array.isArray(room?.gallery) && room.gallery.length > 0 && typeof room.gallery[0] === 'string') {
      return room.gallery[0].trim();
    }
    return FALLBACK_ROOM_IMAGE;
  };

  return (
    <section id="rooms-suites" className="py-24 px-4 sm:px-8 bg-[#F5F1E8]/70 border-y border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">
              Accommodation • {totalRooms} Rooms
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917]">
              Rooms & Hill-View Suites
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `All Categories (${totalRooms})` },
              { id: 'deluxe', label: 'Signature Deluxe' },
              { id: 'ac', label: 'Air-Conditioned' },
              { id: 'non-ac', label: 'Classic Non-AC' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRoomFilter(tab.id)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  roomFilter === tab.id
                    ? 'bg-[#1C1917] text-[#FCFAF6] border-[#1C1917]'
                    : 'bg-white text-[#57534E] border-[#E7E2D8] hover:border-[#9A7B4F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {displayedCategories.map((room, idx) => {
            const categoryAvailable = availability[room.id]?.available ?? 0;
            const imgSrc = resolveRoomImage(room);

            return (
              <RevealSection
                key={room.id}
                delay={idx * 100}
                className="bg-white border border-[#E7E2D8] flex flex-col justify-between group hover:shadow-xl transition-shadow duration-500"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-stone-200">
                    <img
                      src={imgSrc}
                      alt={room.name}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_ROOM_IMAGE) {
                          e.currentTarget.src = FALLBACK_ROOM_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-[#FCFAF6]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#1C1917] font-medium">
                      {room.badge}
                    </div>
                    <div className="absolute bottom-4 right-4 bg-[#1C1917]/90 text-[#FCFAF6] px-3 py-1 text-[10px] uppercase tracking-[0.18em]">
                      {categoryAvailable} {availabilityLabel}
                    </div>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                      <span>{room.isAc ? 'Air Conditioned' : 'Natural Ventilation'}</span>
                      <span>{room.sizeSqft} Sq.Ft.</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#1C1917] mb-3">{room.name}</h3>
                    <p className="text-xs text-[#57534E] leading-relaxed font-light mb-5">{room.shortDesc}</p>

                    <div className="grid grid-cols-2 gap-y-2 pt-4 border-t border-[#E7E2D8] text-xs text-[#57534E]">
                      <span className="flex items-center gap-2">
                        <BedDouble className="w-3.5 h-3.5 text-[#9A7B4F]" />
                        {room.bedType}
                      </span>
                      <span className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-[#9A7B4F]" />
                        Up to {room.maxGuests} Guests
                      </span>
                      <span className="col-span-2 flex items-center gap-2">
                        <Mountain className="w-3.5 h-3.5 text-[#9A7B4F]" />
                        {room.view}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-7 py-5 bg-[#FCFAF6] border-t border-[#E7E2D8] flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                      Tariff From
                    </span>
                    <span className="font-serif text-2xl text-[#1C1917]">
                      ₹{room.basePrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#78716C]"> / night</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveRoomModal(room)}
                      className="px-3.5 py-2.5 border border-[#E7E2D8] bg-white text-[10px] uppercase tracking-[0.18em] text-[#1C1917] hover:border-[#9A7B4F] transition-colors"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => {
                        setEnquiryForm((prev) => ({
                          ...prev,
                          roomCategory: room.name,
                          source: `Room Card: ${room.name}`,
                        }));
                        scrollToSection('direct-enquiry');
                      }}
                      className="px-4 py-2.5 bg-[#9A7B4F] text-white text-[10px] uppercase tracking-[0.18em] font-semibold hover:bg-[#82663F] transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
