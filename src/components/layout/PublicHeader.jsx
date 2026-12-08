import { Lock, Menu, X } from 'lucide-react';

export default function PublicHeader({
  scrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  isAuthenticated,
  setViewMode,
  setShowLoginModal,
  settings,
}) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FCFAF6]/95 backdrop-blur-md border-b border-[#E7E2D8] py-3.5 text-[#1C1917] shadow-sm'
          : 'bg-gradient-to-b from-black/65 via-black/30 to-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Left Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <button
            onClick={() => scrollToSection('lodge-story')}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            The Lodge
          </button>
          <button
            onClick={() => scrollToSection('rooms-suites')}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            Rooms & Suites
          </button>
          <button
            onClick={() => scrollToSection('dining-experiences')}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            Dining
          </button>
        </nav>

        {/* Center Brand Crest */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left lg:text-center focus:outline-none group"
        >
          <span className="block font-serif text-xl sm:text-2xl tracking-[0.22em] uppercase font-normal">
            {settings.brandName}
          </span>
          <span
            className={`block text-[9px] uppercase tracking-[0.32em] mt-0.5 transition-colors ${
              scrolled ? 'text-[#9A7B4F]' : 'text-[#E7D7B9]'
            }`}
          >
            {settings.tagline}
          </span>
        </button>

        {/* Right Nav & CTAs */}
        <div className="hidden lg:flex items-center space-x-7 text-[11px] uppercase tracking-[0.2em] font-medium">
          <button
            onClick={() => scrollToSection('gallery-section')}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('location-contact')}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            Contact
          </button>
          <button
            onClick={() => (isAuthenticated ? setViewMode('admin') : setShowLoginModal(true))}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-[10px] tracking-[0.18em] transition-colors ${
              scrolled
                ? 'border-[#1C1917]/20 text-[#1C1917]/75 hover:border-[#9A7B4F] hover:text-[#9A7B4F]'
                : 'border-white/30 text-white/85 hover:border-white'
            }`}
          >
            <Lock className="w-3 h-3" />
            <span>{isAuthenticated ? 'Admin PMS' : 'Staff Login'}</span>
          </button>
          <button
            onClick={() => scrollToSection('direct-enquiry')}
            className="bg-[#9A7B4F] text-white px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-[#82663F] transition-colors"
          >
            Enquire Stay
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => (isAuthenticated ? setViewMode('admin') : setShowLoginModal(true))}
            className={`p-2 border ${scrolled ? 'border-[#E7E2D8]' : 'border-white/30'}`}
            aria-label="Staff Portal"
          >
            <Lock className="w-4 h-4" />
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2" aria-label="Open menu">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FCFAF6] text-[#1C1917] border-b border-[#E7E2D8] px-6 py-6 space-y-4">
          {[
            { label: 'The Lodge', id: 'lodge-story' },
            { label: 'Rooms & Suites', id: 'rooms-suites' },
            { label: 'Dining & Mukutmanipur', id: 'dining-experiences' },
            { label: 'Curated Gallery', id: 'gallery-section' },
            { label: 'Location & Contact', id: 'location-contact' },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left text-xs uppercase tracking-[0.22em] py-2 border-b border-[#E7E2D8]/60"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('direct-enquiry')}
            className="w-full bg-[#9A7B4F] text-white py-3 text-xs uppercase tracking-[0.22em] font-semibold"
          >
            Reserve / Enquire Now
          </button>
        </div>
      )}
    </header>
  );
}
