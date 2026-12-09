import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LoginModal({
  showLoginModal,
  setShowLoginModal,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  loginError,
  handleAdminLogin,
}) {
  useEffect(() => {
    if (!showLoginModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowLoginModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLoginModal, setShowLoginModal]);

  if (!showLoginModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setShowLoginModal(false)}
    >
      <div
        className="bg-[#FCFAF6] border border-[#E7E2D8] max-w-md w-full p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close login modal"
          onClick={() => setShowLoginModal(false)}
          className="absolute top-5 right-5 text-[#78716C] hover:text-[#1C1917]"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A7B4F] mb-1">Restricted Access</p>
        <h3 className="font-serif text-2xl text-[#1C1917] mb-2">Shivam Lodge Staff Portal</h3>
        <p className="text-xs text-[#57534E] font-light mb-6">
          Sign in to manage rooms, website content, and guest enquiries.
        </p>

        <div className="bg-white border border-[#E7E2D8] p-3.5 mb-5 text-xs text-[#57534E] flex items-center justify-between gap-4">
          <div>
            <p>
              Email: <strong className="text-[#1C1917]">admin@shivamlodge.in</strong>
            </p>
            <p>
              Pass: <strong className="text-[#1C1917]">shivam2026</strong>
            </p>
            <p className="mt-1.5 text-[10px] text-[#78716C]">
              Owner account seeded in Supabase for Shivam Lodge administration
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLoginEmail('admin@shivamlodge.in');
              setLoginPassword('shivam2026');
            }}
            className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] underline shrink-0"
          >
            Auto-Fill
          </button>
        </div>

        {loginError && <p className="text-xs text-red-700 mb-4">{loginError}</p>}

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1">
              Staff Email
            </label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs focus:border-[#9A7B4F] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full bg-white border border-[#E7E2D8] px-3.5 py-2.5 text-xs focus:border-[#9A7B4F] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#1C1917] text-white py-3 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#9A7B4F] transition-colors"
          >
            Enter Executive Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
