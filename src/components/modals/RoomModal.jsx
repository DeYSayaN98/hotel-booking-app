import { Check, X } from 'lucide-react';

export default function RoomModal({ activeRoomModal, setActiveRoomModal, setEnquiryForm, scrollToSection }) {
  if (!activeRoomModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FCFAF6] border border-[#E7E2D8] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative h-72 sm:h-80">
          <img
            src={activeRoomModal.image}
            alt={activeRoomModal.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setActiveRoomModal(null)}
            className="absolute top-4 right-4 bg-[#1C1917]/85 text-white p-2 hover:bg-[#9A7B4F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E2D8] pb-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F]">
                {activeRoomModal.badge} • {activeRoomModal.sizeSqft} Sq.Ft.
              </span>
              <h3 className="font-serif text-3xl text-[#1C1917] mt-1">{activeRoomModal.name}</h3>
            </div>
            <div className="text-right">
              <span className="font-serif text-3xl text-[#1C1917]">
                ₹{activeRoomModal.basePrice.toLocaleString('en-IN')}
              </span>
              <span className="block text-[11px] text-[#78716C]">per night + taxes</span>
            </div>
          </div>

          <p className="text-sm text-[#57534E] font-light leading-relaxed">{activeRoomModal.shortDesc}</p>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F] mb-3">
              In-Room Amenities & Estate Privileges
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1C1917]">
              {activeRoomModal.amenities.map((am) => (
                <div key={am} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#9A7B4F]" />
                  <span>{am}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7E2D8] flex justify-end gap-3">
            <button
              onClick={() => setActiveRoomModal(null)}
              className="px-5 py-3 border border-[#E7E2D8] text-xs uppercase tracking-[0.18em]"
            >
              Close
            </button>
            <button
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
              className="px-6 py-3 bg-[#9A7B4F] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#82663F]"
            >
              Enquire This Suite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
