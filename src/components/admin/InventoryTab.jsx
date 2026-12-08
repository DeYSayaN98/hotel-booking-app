import CrudPanel from './CrudPanel';
import { ROOM_STATUSES } from '../../config/constants';
import { PHOTOS } from '../../data/photos';

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export default function InventoryTab({ roomCategories, physicalRooms, create, update, remove, perms }) {
  const inService = physicalRooms.filter((r) => r.isActive);
  const maintenance = inService.filter((r) => r.status === 'Maintenance').length;
  const inactive = physicalRooms.length - inService.length;
  const catName = (id) => roomCategories.find((c) => c.id === id)?.name ?? id;

  const categoryFields = [
    { key: 'name', label: 'Category Name' },
    { key: 'badge', label: 'Badge Text' },
    { key: 'basePrice', label: 'Nightly Tariff (₹)', type: 'number' },
    { key: 'maxGuests', label: 'Max Guests', type: 'number' },
    { key: 'sizeSqft', label: 'Size (sq.ft.)', type: 'number', inTable: false },
    { key: 'bedType', label: 'Bed Type', inTable: false },
    { key: 'view', label: 'View', inTable: false },
    { key: 'isAc', label: 'Air Conditioned', type: 'checkbox' },
    { key: 'image', label: 'Image URL', inTable: false, required: false },
    { key: 'shortDesc', label: 'Short Description', type: 'textarea', inTable: false },
  ];
  const roomFields = [
    { key: 'roomNumber', label: 'Room Number' },
    {
      key: 'categoryId',
      label: 'Category',
      type: 'select',
      options: roomCategories.map((c) => ({ value: c.id, label: c.name })),
    },
    { key: 'floor', label: 'Floor' },
    {
      key: 'status',
      label: 'Condition',
      type: 'select',
      default: 'Available',
      options: ROOM_STATUSES.map((s) => ({ value: s, label: s })),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E7E2D8] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl text-[#1C1917]">Room Condition Board</h2>
            <p className="text-xs text-[#78716C] mt-0.5">
              Click a room to switch it between In Service and Maintenance. Guest bookings are on the Bookings
              tab.
            </p>
          </div>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-600 inline-block" /> In Service (
              {inService.length - maintenance})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-600 inline-block" /> Maintenance ({maintenance})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-stone-400 inline-block" /> Inactive ({inactive})
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {physicalRooms.map((room) => (
            <button
              key={room.id}
              disabled={!room.isActive || !perms.update}
              onClick={() =>
                update('rooms', room.id, {
                  status: room.status === 'Maintenance' ? 'Available' : 'Maintenance',
                })
              }
              className={`p-4 border text-left transition-all ${!room.isActive ? 'bg-stone-100 border-stone-200 opacity-50' : room.status === 'Maintenance' ? 'bg-amber-50/60 border-amber-200 hover:border-amber-500' : 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-500'}`}
            >
              <span className="font-serif text-lg font-medium block">{room.roomNumber}</span>
              <span className="text-[11px] text-[#57534E] block">{catName(room.categoryId)}</span>
              <span className="text-[10px] text-[#78716C]">
                {room.floor} ·{' '}
                {room.isActive ? (room.status === 'Maintenance' ? 'Maintenance' : 'In Service') : 'Inactive'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <CrudPanel
        perms={perms}
        title="Room Categories & Tariffs"
        hint="Changes show on the public Rooms section straight away. Mark a category Inactive to hide it."
        items={roomCategories}
        fields={categoryFields}
        newItem={{ amenities: [], gallery: [] }}
        canDelete={(c) =>
          physicalRooms.some((r) => r.categoryId === c.id)
            ? 'This category still has rooms. Delete or move them first, or mark it Inactive.'
            : ''
        }
        onCreate={(r) =>
          create('categories', { ...r, slug: slugify(r.name), image: r.image || PHOTOS.classicRoom })
        }
        onUpdate={(id, patch) => update('categories', id, patch)}
        onDelete={(id) => remove('categories', id)}
      />

      <CrudPanel
        perms={perms}
        title="Physical Rooms"
        hint="Add a new room, rename it, set it to Maintenance, or take it out of use."
        items={physicalRooms}
        fields={roomFields}
        validate={(r, editingId) =>
          !editingId && physicalRooms.some((x) => x.roomNumber === r.roomNumber)
            ? 'That room number already exists.'
            : ''
        }
        onCreate={(r) => create('rooms', { ...r, id: r.roomNumber })}
        onUpdate={(id, patch) => update('rooms', id, patch)}
        onDelete={(id) => remove('rooms', id)}
      />
    </div>
  );
}
