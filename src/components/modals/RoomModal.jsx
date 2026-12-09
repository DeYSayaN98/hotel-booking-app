import { useEffect } from 'react';
import { Check, X } from 'lucide-react';

const FALLBACK_ROOM_MODAL_IMAGE =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85';

const parseAmenities = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return raw.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
};

export default function RoomModal({
  activeRoomModal,
  setActiveRoomModal,
  setEnquiryForm,
  scrollToSection,
}) {
  useEffect(() => {
    if (!activeRoomModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveRoomModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoomModal, setActiveRoomModal]);

  if (!activeRoomModal) return null;

  const modalImage =
    activeRoomModal.image ||
    activeRoomModal.imageUrl ||
    (Array.isArray(activeRoomModal.gallery) ? activeRoomModal.gallery[0] : null) ||
    FALLBACK_ROOM_MODAL_IMAGE;

  const amenitiesList = parseAmenities(activeRoomModal.amenities);
  const price = Number(activeRoomModal.basePrice) || 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setActiveRoomModal(null)}
    >
      <div
        className="bg-[#FCFAF6] border border-[#E7E2D8] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-72 sm:h-80 bg-stone-200">
          <img
            src={modalImage}
            alt={activeRoomModal.name}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_ROOM_MODAL_IMAGE) {
                e.currentTarget.src = FALLBACK_ROOM_MODAL_IMAGE;
              }
            }}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label="Close room details modal"
            onClick={() => setActiveRoomModal(null)}
            className="absolute top-4 right-4 bg-[#1C1917]/85 text-white p-2 hover:bg-[#9A7B4F] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E2D8] pb-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F]">
                {activeRoomModal.badge}
                {activeRoomModal.sizeSqft ? ` • ${activeRoomModal.sizeSqft} Sq.Ft.` : ''}
              </span>
              <h3 className="font-serif text-3xl text-[#1C1917] mt-1">{activeRoomModal.name}</h3>
            </div>
            <div className="text-right">
              <span className="font-serif text-3xl text-[#1C1917]">
                ₹{price.toLocaleString('en-IN')}
              </span>
              <span className="block text-[11px] text-[#78716C]">per night + taxes</span>
            </div>
          </div>

          <p className="text-sm text-[#57534E] font-light leading-relaxed">{activeRoomModal.shortDesc}</p>

          {amenitiesList.length > 0 && (
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F] mb-3">
                In-Room Amenities & Estate Privileges
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1C1917]">
                {amenitiesList.map((am) => (
                  <div key={am} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#9A7B4F] shrink-0" />
                    <span>{am}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#E7E2D8] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setActiveRoomModal(null)}
              className="px-5 py-3 border border-[#E7E2D8] text-xs uppercase tracking-[0.18em]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const name = activeRoomModal.name;
                setActiveRoomModal(null);
                setEnquiryForm((prev) => ({
                  ...prev,
                  roomCategory: name,
                  source: `Room Modal: ${name}`,
                }));
                scrollToSection('direct-enquiry');
              }}
              className="px-6 py-3 bg-[#9A7B4F] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#82663F] transition-colors"
            >
              Enquire This Suite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
