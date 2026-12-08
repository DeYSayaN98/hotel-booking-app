import CrudPanel from './CrudPanel';

export default function OffersTab({ offers, roomCategories, create, update, remove, perms }) {
  const fields = [
    { key: 'title', label: 'Offer Title' },
    { key: 'code', label: 'Promo Code (blank = automatic)', required: false },
    {
      key: 'type',
      label: 'Type',
      type: 'select',
      default: 'percent',
      options: [
        { value: 'percent', label: 'Percent off' },
        { value: 'flat', label: 'Flat ₹ off per night' },
      ],
    },
    { key: 'value', label: 'Value', type: 'number' },
    { key: 'validFrom', label: 'Valid From', type: 'date' },
    { key: 'validTo', label: 'Valid Until', type: 'date' },
    { key: 'minNights', label: 'Min Nights', type: 'number', default: 1 },
    {
      key: 'categoryIds',
      label: 'Applies To (none selected = all)',
      type: 'multiselect',
      options: roomCategories.map((c) => ({ value: c.id, label: c.name })),
    },
  ];
  return (
    <CrudPanel
      perms={perms}
      title="Offers & Discounts"
      hint="Active offers are applied to the prices guests see after checking availability. Inactive offers are ignored."
      items={offers}
      fields={fields}
      validate={(r) =>
        r.type === 'percent' && (r.value <= 0 || r.value > 100) ? 'Percent must be between 1 and 100.' : ''
      }
      onCreate={(r) => create('offers', r)}
      onUpdate={(id, patch) => update('offers', id, patch)}
      onDelete={(id) => remove('offers', id)}
    />
  );
}
