import { MapPin, Phone, Mail } from 'lucide-react';
import RevealSection from '../common/RevealSection';

export default function EnquirySection({
  enquiryForm,
  setEnquiryForm,
  handleEnquirySubmit,
  roomCategories,
  settings,
}) {
  return (
    <section id="direct-enquiry" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Location & Direct Concierge */}
        <div id="location-contact" className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">
              Reservations & Concierge
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1917]">
              Plan Your Stay at {settings.brandName}
            </h2>
            <p className="mt-4 text-sm text-[#57534E] font-light leading-relaxed">
              Whether you are planning a family weekend near Mukutmanipur Dam, a group road trip requiring
              secure parking, or a peaceful hill retreat, our front desk is available 24/7.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#E7E2D8] pt-6 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1C1917]">Address</p>
                <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">{settings.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1C1917]">24/7 Front Desk & WhatsApp</p>
                <p className="text-xs text-[#57534E] mt-0.5">{settings.phoneDisplay}</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#1C1917]">Direct Reservations</p>
                <p className="text-xs text-[#57534E] mt-0.5">{settings.email}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:+${settings.phoneDigits}`}
              className="px-5 py-3 bg-[#1C1917] text-white text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#9A7B4F] transition-colors"
            >
              Call Front Desk
            </a>
            <a
              href={`https://wa.me/${settings.phoneDigits}?text=${encodeURIComponent(`Hello ${settings.brandName}, I would like to enquire about a stay.`)}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 border border-[#1C1917] text-[#1C1917] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#1C1917] hover:text-white transition-colors"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>

        {/* Right: Clean Validated Enquiry Form */}
        <div className="lg:col-span-7 bg-white border border-[#E7E2D8] p-8 sm:p-10 shadow-sm">
          <h3 className="font-serif text-2xl text-[#1C1917] mb-1">Direct Stay Enquiry</h3>
          <p className="text-xs text-[#78716C] mb-6">
            Receive guaranteed direct tariffs and instant confirmation from our Khatra front desk.
          </p>

          <form onSubmit={handleEnquirySubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Subhashish Banerjee"
                  value={enquiryForm.name}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                  className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 98300 XXXXX"
                  value={enquiryForm.phone}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                  className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                  Check-In Date
                </label>
                <input
                  type="date"
                  value={enquiryForm.checkIn}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, checkIn: e.target.value })}
                  className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                  Check-Out Date
                </label>
                <input
                  type="date"
                  value={enquiryForm.checkOut}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, checkOut: e.target.value })}
                  className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={enquiryForm.guests}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, guests: Number(e.target.value) })}
                  className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                Room Category
              </label>
              <select
                value={enquiryForm.roomCategory}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, roomCategory: e.target.value })}
                className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
              >
                {roomCategories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} — ₹{c.basePrice.toLocaleString('en-IN')} / night
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#57534E] mb-1.5">
                Special Requests
              </label>
              <textarea
                rows={3}
                placeholder="Parking for an SUV, adjacent rooms for family, or Mukutmanipur sightseeing cab..."
                value={enquiryForm.message}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                className="w-full bg-[#FCFAF6] border border-[#E7E2D8] px-4 py-3 text-xs focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#9A7B4F] text-white py-3.5 text-[11px] uppercase tracking-[0.24em] font-semibold hover:bg-[#82663F] transition-colors"
            >
              Submit Stay Enquiry
            </button>
          </form>
        </div>
      </RevealSection>
    </section>
  );
}
