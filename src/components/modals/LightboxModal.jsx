export default function LightboxModal({ lightboxItem, setLightboxItem }) {
  if (!lightboxItem) return null;

  return (
    <div
      onClick={() => setLightboxItem(null)}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full bg-[#1C1917] border border-white/15 overflow-hidden"
      >
        <img src={lightboxItem.url} alt={lightboxItem.title} className="w-full max-h-[75vh] object-cover" />
        <div className="p-5 flex items-center justify-between text-white">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#9A7B4F]">
              {lightboxItem.category} • {lightboxItem.location}
            </span>
            <h4 className="font-serif text-xl mt-0.5">{lightboxItem.title}</h4>
          </div>
          <button
            onClick={() => setLightboxItem(null)}
            className="px-4 py-2 border border-white/25 text-[10px] uppercase tracking-[0.2em] hover:border-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
