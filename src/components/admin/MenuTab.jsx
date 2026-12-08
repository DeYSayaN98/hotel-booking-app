import CrudPanel from './CrudPanel';

const bySort = (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0);

export default function MenuTab({ menuCategories, dishes, create, update, remove, perms }) {
  const categoryFields = [
    { key: 'name', label: 'Menu Section' },
    { key: 'description', label: 'Short Description', required: false },
    { key: 'sortOrder', label: 'Display Order', type: 'number', default: 1 },
  ];
  const dishFields = [
    { key: 'image', label: 'Dish Photo', type: 'image' },
    { key: 'name', label: 'Dish Name' },
    {
      key: 'categoryId',
      label: 'Menu Section',
      type: 'select',
      options: menuCategories.map((c) => ({ value: c.id, label: c.name })),
    },
    { key: 'price', label: 'Price (₹)', type: 'number' },
    { key: 'isVeg', label: 'Vegetarian', type: 'checkbox' },
    { key: 'tag', label: 'Badge (optional, e.g. Chef’s Special)', required: false },
    { key: 'sortOrder', label: 'Display Order', type: 'number', default: 1 },
    { key: 'description', label: 'Description', type: 'textarea', inTable: false },
  ];
  return (
    <div className="space-y-8">
      <CrudPanel
        title="Menu Sections"
        hint="The tabs guests click on the website. Display Order 1 shows first."
        items={[...menuCategories].sort(bySort)}
        fields={categoryFields}
        perms={perms}
        canDelete={(c) =>
          dishes.some((d) => d.categoryId === c.id)
            ? 'This section still has dishes. Delete them first, or switch the section to Inactive.'
            : ''
        }
        onCreate={(r) => create('menuCategories', r)}
        onUpdate={(id, patch) => update('menuCategories', id, patch)}
        onDelete={(id) => remove('menuCategories', id)}
      />
      <CrudPanel
        title="Dishes"
        hint="Guests see active dishes in a sliding carousel and can tap one for details. Photos upload from your device."
        items={[...dishes].sort(bySort)}
        fields={dishFields}
        perms={perms}
        activeLabels={['Available', 'Unavailable']}
        onCreate={(r) => create('dishes', r)}
        onUpdate={(id, patch) => update('dishes', id, patch)}
        onDelete={(id) => remove('dishes', id)}
      />
    </div>
  );
}
