export default function IntegrationsTab({ phase2Enabled, setPhase2Enabled, triggerToast }) {
  return (
    <div className="bg-white border border-[#E7E2D8] p-8 max-w-3xl">
      <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F]">
        Modular Architecture • Phase 2 Upgrade Path
      </span>
      <h2 className="font-serif text-3xl text-[#1C1917] mt-1 mb-3">
        Online Booking Engine & Razorpay Checkout
      </h2>
      <p className="text-sm text-[#57534E] font-light leading-relaxed mb-6">
        Shivam Lodge’s MySQL schema (`bookings`, `payments`, `promo_codes`, `promotions`) and INR GST slab
        rules are pre-wired. When ready to accept direct online payments, activate the Razorpay Checkout
        module below.
      </p>

      <div className="border border-[#E7E2D8] bg-[#FCFAF6] p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="font-medium text-sm text-[#1C1917]">Direct Razorpay Payment Gateway (INR)</p>
          <p className="text-xs text-[#78716C] mt-0.5">
            {phase2Enabled
              ? 'Enabled in Staging Mode — Ready for live API keys.'
              : 'Currently in Phase 1 (Enquiry & Front Desk Callback Mode).'}
          </p>
        </div>
        <button
          onClick={() => {
            setPhase2Enabled(!phase2Enabled);
            triggerToast(
              !phase2Enabled
                ? 'Phase 2 Razorpay Staging Engine activated.'
                : 'Reverted to Phase 1 Direct Enquiry mode.',
            );
          }}
          className={`px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors ${
            phase2Enabled ? 'bg-emerald-700 text-white' : 'bg-[#1C1917] text-white hover:bg-[#9A7B4F]'
          }`}
        >
          {phase2Enabled ? 'Staging Active' : 'Enable Staging'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#57534E]">
        <div className="border border-[#E7E2D8] p-4">
          <p className="font-medium text-[#1C1917] mb-1">Database Tables Ready</p>
          <p>`bookings`, `payments`, `promo_codes`, `audit_logs`</p>
        </div>
        <div className="border border-[#E7E2D8] p-4">
          <p className="font-medium text-[#1C1917] mb-1">Tax & Currency Engine</p>
          <p>INR (₹) • Automated Indian Hotel GST Slabs (12% / 18%)</p>
        </div>
      </div>
    </div>
  );
}
