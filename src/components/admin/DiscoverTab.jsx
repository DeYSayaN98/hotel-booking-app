import CrudPanel from './CrudPanel';

const fields = [
  { key: 'image', label: 'Photo', type: 'image' },
  { key: 'title', label: 'Place Name' },
  { key: 'distance', label: 'Distance / Travel Time (e.g. 10 Mins • 7 km)' },
  { key: 'mapUrl', label: 'Google Maps Link (optional)', required: false, inTable: false },
  { key: 'sortOrder', label: 'Display Order', type: 'number', default: 1 },
  { key: 'description', label: 'Description', type: 'textarea', inTable: false },
];

export default function DiscoverTab({ attractions, create, update, remove, perms }) {
  return (
    <CrudPanel
      title="Discover Mukutmanipur & Bankura"
      hint="Nearby places shown on the website. Add, edit, reorder, or hide any of them."
      items={[...attractions].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))}
      fields={fields}
      perms={perms}
      activeLabels={['Shown', 'Hidden']}
      onCreate={(r) => create('attractions', r)}
      onUpdate={(id, patch) => update('attractions', id, patch)}
      onDelete={(id) => remove('attractions', id)}
    />
  );
}
