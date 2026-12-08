export default function LegalModal({ legalModal, setLegalModal }) {
  if (!legalModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-[#FCFAF6] border border-[#E7E2D8] max-w-lg w-full p-8 shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F] mb-1">Shivam Lodge Khatra</p>
        <h3 className="font-serif text-2xl text-[#1C1917] mb-4">{legalModal.title}</h3>
        <p className="text-sm text-[#57534E] font-light leading-relaxed mb-6">{legalModal.body}</p>
        <button
          onClick={() => setLegalModal(null)}
          className="px-5 py-2.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.2em]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
