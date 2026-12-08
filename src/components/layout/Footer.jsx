import { Lock } from 'lucide-react';

export default function Footer({
  scrollToSection,
  setLegalModal,
  isAuthenticated,
  setViewMode,
  setShowLoginModal,
  settings,
  policies,
}) {
  return (
    <footer className="bg-[#1C1917] text-[#E7E2D8] pt-20 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
        <div className="md:col-span-1 space-y-4">
          <p className="font-serif text-2xl tracking-[0.2em] uppercase text-white">{settings.brandName}</p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A7B4F]">{settings.tagline}</p>
          <p className="text-xs text-stone-400 leading-relaxed font-light">{settings.footerBlurb}</p>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F] mb-5">The Estate</h4>
          <ul className="space-y-3 text-xs text-stone-300 font-light">
            <li>
              <button onClick={() => scrollToSection('lodge-story')} className="hover:text-white">
                Our Story & Location
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('rooms-suites')} className="hover:text-white">
                Rooms & Hill-View Suites
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('dining-experiences')} className="hover:text-white">
                {settings.diningTitle}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('gallery-section')} className="hover:text-white">
                Photo Gallery
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F] mb-5">Guest Policies</h4>
          <ul className="space-y-3 text-xs text-stone-300 font-light">
            {policies.map((policy) => (
              <li key={policy.title}>
                <button onClick={() => setLegalModal(policy)} className="hover:text-white text-left">
                  {policy.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F] mb-5">Management</h4>
          <p className="text-xs text-stone-400 font-light mb-4">
            Front Desk & Housekeeping Operations Portal
          </p>
          <button
            onClick={() => (isAuthenticated ? setViewMode('admin') : setShowLoginModal(true))}
            className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-white hover:border-[#9A7B4F] hover:text-[#9A7B4F] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isAuthenticated ? 'Open Admin Dashboard' : 'Staff Admin Login'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
        <p>
          © {new Date().getFullYear()} {settings.brandName}. All Rights Reserved.
        </p>
        <p>Gateway to Mukutmanipur Dam • West Bengal</p>
      </div>
    </footer>
  );
}
