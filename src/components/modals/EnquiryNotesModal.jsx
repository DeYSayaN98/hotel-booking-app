import { X } from 'lucide-react';
export default function EnquiryNotesModal({
  selectedEnquiry,
  setSelectedEnquiry,
  updateEnquiryNotes,
  canUpdate,
}) {
  if (!selectedEnquiry) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white border border-[#E7E2D8] max-w-lg w-full p-7 shadow-2xl space-y-5">
        <div className="flex items-start justify-between border-b border-[#E7E2D8] pb-4">
          <div>
            <span className="font-mono text-xs text-[#9A7B4F]">{selectedEnquiry.id}</span>
            <h3 className="font-serif text-2xl text-[#1C1917]">{selectedEnquiry.name}</h3>
            <p className="text-xs text-[#78716C]">
              {selectedEnquiry.phone} • {selectedEnquiry.email}
            </p>
          </div>
          <button onClick={() => setSelectedEnquiry(null)}>
            <X className="w-5 h-5 text-[#78716C]" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs bg-[#FCFAF6] p-4 border border-[#E7E2D8]">
          <div>
            <span className="text-[#78716C] block">Check-In / Out</span>
            <strong>
              {selectedEnquiry.checkIn} → {selectedEnquiry.checkOut}
            </strong>
          </div>
          <div>
            <span className="text-[#78716C] block">Room Category</span>
            <strong>{selectedEnquiry.roomCategory}</strong>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
            Front Desk Notes & Follow-Up Log
          </label>
          <textarea
            rows={4}
            readOnly={!canUpdate}
            value={selectedEnquiry.notes}
            onChange={(e) => updateEnquiryNotes(selectedEnquiry.id, e.target.value)}
            className="w-full bg-[#FCFAF6] border border-[#E7E2D8] p-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setSelectedEnquiry(null)}
            className="px-5 py-2.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
