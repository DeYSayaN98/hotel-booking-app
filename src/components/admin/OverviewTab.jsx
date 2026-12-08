import { MONTHLY_TRENDS } from '../../data/analytics';

export default function OverviewTab({
  occupancyRate,
  occupiedCount,
  availableCount,
  maintenanceCount,
  totalRooms,
  enquiries,
  newEnquiriesCount,
  roomCategories,
  availability,
}) {
  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-[#E7E2D8] p-6">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#78716C]">
            Occupancy Today (Booked)
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl text-[#1C1917]">{occupancyRate}%</span>
            <span className="text-xs text-emerald-700 font-medium">
              {occupiedCount} / {totalRooms} Rooms
            </span>
          </div>
        </div>

        <div className="bg-white border border-[#E7E2D8] p-6">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#78716C]">Available Inventory</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl text-[#1C1917]">{availableCount}</span>
            <span className="text-xs text-[#9A7B4F] font-medium">{maintenanceCount} In Maintenance</span>
          </div>
        </div>

        <div className="bg-white border border-[#E7E2D8] p-6">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#78716C]">
            Active Stay Enquiries
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl text-[#1C1917]">{enquiries.length}</span>
            <span className="text-xs text-amber-700 font-medium">{newEnquiriesCount} New Unread</span>
          </div>
        </div>

        <div className="bg-white border border-[#E7E2D8] p-6">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#78716C]">
            Avg. Daily Tariff (ADR)
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl text-[#1C1917]">
              ₹
              {Math.round(
                roomCategories.reduce((acc, c) => acc + c.basePrice, 0) / roomCategories.length,
              ).toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-emerald-700 font-medium">+14% Peak Season</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Occupancy & Enquiry Trend Chart */}
        <div className="lg:col-span-8 bg-white border border-[#E7E2D8] p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                Mukutmanipur Season Performance
              </p>
              <h3 className="font-serif text-2xl text-[#1C1917] mt-0.5">
                Monthly Occupancy & Enquiry Volume
              </h3>
            </div>
            <div className="flex items-center gap-5 text-xs text-[#57534E]">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#1C1917] inline-block" /> Occupancy %
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#9A7B4F] inline-block" /> Enquiries
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-4 items-end h-56 pt-6 border-b border-[#E7E2D8] px-2">
            {MONTHLY_TRENDS.map((m) => (
              <div key={m.month} className="flex flex-col items-center h-full justify-end gap-2">
                <div className="w-full flex items-end justify-center gap-1.5 h-44">
                  <div
                    style={{ height: `${m.occupancy}%` }}
                    className="w-4 sm:w-6 bg-[#1C1917] transition-all duration-500 relative group"
                    title={`Occupancy: ${m.occupancy}%`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-[#1C1917] text-white px-1.5 py-0.5">
                      {m.occupancy}%
                    </span>
                  </div>
                  <div
                    style={{ height: `${Math.min(100, Math.round((m.enquiries / 115) * 100))}%` }}
                    className="w-4 sm:w-6 bg-[#9A7B4F] transition-all duration-500 relative group"
                    title={`Enquiries: ${m.enquiries}`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-[#9A7B4F] text-white px-1.5 py-0.5">
                      {m.enquiries}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-6 gap-4 text-center pt-3 text-xs uppercase tracking-widest text-[#78716C]">
            {MONTHLY_TRENDS.map((m) => (
              <span key={m.month}>{m.month}</span>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="lg:col-span-4 bg-white border border-[#E7E2D8] p-7 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
              {totalRooms}-Room Composition
            </p>
            <h3 className="font-serif text-2xl text-[#1C1917] mt-0.5 mb-6">Inventory Mix</h3>

            <div className="space-y-5">
              {roomCategories.map((cat) => {
                const { total, booked: occ } = availability[cat.id] || { total: 0, booked: 0 };
                const pct = total ? Math.round((occ / total) * 100) : 0;
                return (
                  <div key={cat.id}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-medium text-[#1C1917]">{cat.name}</span>
                      <span className="text-[#78716C]">
                        {occ}/{total} Occupied
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#F5F1E8] overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-[#9A7B4F] transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#E7E2D8] text-xs text-[#57534E] flex items-center justify-between">
            <span>Gated Parking Utilization</span>
            <span className="font-semibold text-[#1C1917]">14 / 32 Bays Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
