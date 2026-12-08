export default function Loader({ curtainOpen, loaderRemoved }) {
  if (loaderRemoved) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FCFAF6] transition-opacity duration-700 pointer-events-none ${
        curtainOpen ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center px-6">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9A7B4F] mb-3">Khatra • Bankura</p>
        <h1 className="font-serif text-3xl sm:text-4xl tracking-[0.18em] text-[#1C1917] font-normal uppercase">
          Shivam Lodge
        </h1>
        <div className="mx-auto mt-5 h-[1px] w-32 bg-[#E7E2D8] overflow-hidden">
          <div className="h-full w-full bg-[#9A7B4F] origin-left animate-pulse" />
        </div>
      </div>
    </div>
  );
}
