import { LogOut, ExternalLink } from 'lucide-react';

export default function AdminHeader({ setViewMode, setIsAuthenticated }) {
  return (
    <header className="bg-[#1C1917] text-[#FCFAF6] border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#9A7B4F] block">
            Hospitality Operations & CRM
          </span>
          <span className="font-serif text-xl tracking-[0.15em] uppercase">Shivam Lodge — Executive PMS</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setViewMode('public')}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-xs uppercase tracking-[0.16em] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Public Website</span>
        </button>
        <button
          onClick={() => {
            setIsAuthenticated(false);
            setViewMode('public');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/20 hover:border-red-400 hover:text-red-300 text-xs uppercase tracking-[0.16em] transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
}
