import CrudPanel from './CrudPanel';

const fields = [
  { key: 'name', label: 'Service Name' },
  { key: 'description', label: 'Description', required: false },
  { key: 'price', label: 'Price (₹)', type: 'number' },
  { key: 'unit', label: 'Charged', default: 'per night' },
];

export default function ServicesTab({ services, create, update, remove, perms }) {
  return (
    <CrudPanel
      perms={perms}
      title="Guest Services"
      hint="Active services are listed on the public website. Switch one to Inactive to hide it without deleting."
      items={services}
      fields={fields}
      onCreate={(r) => create('services', r)}
      onUpdate={(id, patch) => update('services', id, patch)}
      onDelete={(id) => remove('services', id)}
    />
  );
}
