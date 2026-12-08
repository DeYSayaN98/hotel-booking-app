import {
  BarChart3,
  BedDouble,
  CalendarCheck,
  Compass,
  CreditCard,
  Image as ImageIcon,
  MessageSquare,
  Percent,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';

// `modules` = permission areas that unlock the tab (see lib/permissions.js). Staff only see tabs they can read.
export const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3, modules: ['overview'] },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare, modules: ['enquiries'] },
  { id: 'bookings', label: 'Bookings & Availability', icon: CalendarCheck, modules: ['bookings'] },
  { id: 'inventory', label: 'Rooms & Tariffs', icon: BedDouble, modules: ['rooms'] },
  { id: 'offers', label: 'Offers', icon: Percent, modules: ['offers'] },
  { id: 'services', label: 'Services', icon: Sparkles, modules: ['services'] },
  { id: 'menu', label: 'Restaurant Menu', icon: Utensils, modules: ['menu'] },
  { id: 'discover', label: 'Discover', icon: Compass, modules: ['discover'] },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon, modules: ['gallery'] },
  { id: 'feedback', label: 'Guest Feedback', icon: Star, modules: ['feedback'] },
  { id: 'site', label: 'Site Settings', icon: Settings, modules: ['settings'] },
  { id: 'team', label: 'Staff & Roles', icon: ShieldCheck, modules: ['users', 'roles'] },
  { id: 'integrations', label: 'Payments & Extras', icon: CreditCard, modules: ['settings'] },
];

export default function AdminTabs({ tabs, active, onChange, badges = {}, userName, roleName, onReset }) {
  return (
    <div className="bg-white border-b border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto px-6 pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C]">
        <span>
          Signed in as <strong className="text-[#1C1917]">{userName}</strong> · {roleName}
        </span>
        {onReset && (
          <button
            onClick={() =>
              window.confirm('Reset ALL demo data back to the starting sample data?') && onReset()
            }
            className="uppercase tracking-[0.14em] hover:text-red-700"
          >
            Reset demo data
          </button>
        )}
      </div>
      <div className="max-w-7xl mx-auto px-6 flex items-center overflow-x-auto gap-7">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center gap-2 py-4 text-xs uppercase tracking-[0.16em] font-medium border-b-2 whitespace-nowrap transition-colors ${active === id ? 'border-[#9A7B4F] text-[#1C1917]' : 'border-transparent text-[#78716C] hover:text-[#1C1917]'}`}
          >
            <Icon className="w-4 h-4 text-[#9A7B4F]" />
            <span>{label}</span>
            {badges[id] > 0 && (
              <span className="px-1.5 py-0.5 bg-[#9A7B4F] text-white text-[10px] rounded-full">
                {badges[id]}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
