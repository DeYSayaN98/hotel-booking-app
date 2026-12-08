import { Search } from 'lucide-react';
import EnquiryAvailability from './EnquiryAvailability';

export default function EnquiriesTab({
  filteredEnquiries,
  crmSearch,
  setCrmSearch,
  crmStatusFilter,
  setCrmStatusFilter,
  updateEnquiryStatus,
  setSelectedEnquiry,
  roomCategories,
  physicalRooms,
  bookings,
  canUpdate,
}) {
  return (
    <div className="bg-white border border-[#E7E2D8]">
      <div className="p-6 border-b border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#1C1917]">Guest Stay Enquiries</h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Live leads submitted from the Shivam Lodge public website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guest, phone, ID..."
              value={crmSearch}
              onChange={(e) => setCrmSearch(e.target.value)}
              className="pl-9 pr-3 py-2 bg-[#FCFAF6] border border-[#E7E2D8] text-xs focus:border-[#9A7B4F] focus:outline-none"
            />
          </div>
          <select
            value={crmStatusFilter}
            onChange={(e) => setCrmStatusFilter(e.target.value)}
            className="px-3 py-2 bg-[#FCFAF6] border border-[#E7E2D8] text-xs focus:border-[#9A7B4F] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Quoted">Quoted</option>
            <option value="Confirmed">Confirmed</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E7E2D8] bg-[#FCFAF6] text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
              <th className="py-3.5 px-5">Enquiry ID</th>
              <th className="py-3.5 px-5">Guest</th>
              <th className="py-3.5 px-5">Stay Dates</th>
              <th className="py-3.5 px-5">Room Preference</th>
              <th className="py-3.5 px-5">Availability For Those Dates</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E2D8] text-xs">
            {filteredEnquiries.map((item) => (
              <tr key={item.id} className="hover:bg-[#FCFAF6]/70">
                <td className="py-4 px-5 font-mono text-[11px] text-[#9A7B4F]">{item.id}</td>
                <td className="py-4 px-5">
                  <p className="font-medium text-[#1C1917]">{item.name}</p>
                  <p className="text-[#78716C] text-[11px]">{item.phone}</p>
                </td>
                <td className="py-4 px-5 text-[#57534E]">
                  {item.checkIn} → {item.checkOut}
                  <span className="block text-[11px] text-[#78716C]">{item.guests} Guests</span>
                </td>
                <td className="py-4 px-5 text-[#1C1917]">{item.roomCategory}</td>
                <td className="py-4 px-5">
                  <EnquiryAvailability
                    enquiry={item}
                    roomCategories={roomCategories}
                    physicalRooms={physicalRooms}
                    bookings={bookings}
                  />
                </td>
                <td className="py-4 px-5">
                  <select
                    value={item.status}
                    disabled={!canUpdate}
                    onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                    className={`px-2.5 py-1 text-[11px] font-medium border focus:outline-none ${
                      item.status === 'New'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : item.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-stone-100 text-stone-800 border-stone-200'
                    }`}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Quoted">Quoted</option>
                    <option value="Confirmed">Confirmed</option>
                  </select>
                </td>
                <td className="py-4 px-5 text-right">
                  <button
                    onClick={() => setSelectedEnquiry(item)}
                    className="px-3 py-1.5 border border-[#E7E2D8] hover:border-[#9A7B4F] text-[10px] uppercase tracking-[0.16em]"
                  >
                    Notes & Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
