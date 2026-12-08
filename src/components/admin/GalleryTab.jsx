import CrudPanel from './CrudPanel';

const fields = [
  { key: 'url', label: 'Photo', type: 'image' },
  { key: 'title', label: 'Caption' },
  { key: 'category', label: 'Category (same spelling groups photos together)' },
  { key: 'location', label: 'Small Text (optional)', required: false },
  { key: 'sortOrder', label: 'Display Order', type: 'number', default: 1 },
];

export default function GalleryTab({ gallery, create, update, remove, perms }) {
  return (
    <CrudPanel
      title="Photo Gallery"
      hint="Filter buttons on the website are created automatically from the categories you type here."
      items={[...gallery].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))}
      fields={fields}
      perms={perms}
      activeLabels={['Shown', 'Hidden']}
      onCreate={(r) => create('gallery', r)}
      onUpdate={(id, patch) => update('gallery', id, patch)}
      onDelete={(id) => remove('gallery', id)}
    />
  );
}
