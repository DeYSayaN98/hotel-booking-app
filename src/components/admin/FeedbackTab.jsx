import CrudPanel from './CrudPanel';

const fields = [
  { key: 'guestName', label: 'Guest Name' },
  { key: 'location', label: 'City (optional)', required: false },
  {
    key: 'rating',
    label: 'Rating',
    type: 'select',
    default: '5',
    options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: '★'.repeat(n) })),
  },
  { key: 'comment', label: 'Feedback', type: 'textarea' },
];

export default function FeedbackTab({ feedback, create, update, remove, perms }) {
  const waiting = feedback.filter((f) => !f.isActive).length;
  // Awaiting-approval reviews first so nothing is missed.
  const items = [...feedback].sort(
    (a, b) => Number(a.isActive) - Number(b.isActive) || String(b.id).localeCompare(String(a.id)),
  );
  return (
    <CrudPanel
      title="Guest Feedback"
      hint={`Reviews sent from the website arrive as Hidden. Switch one to Published to show it. ${waiting} waiting for approval.`}
      items={items}
      fields={fields}
      perms={perms}
      activeLabels={['Published', 'Hidden']}
      onCreate={(r) =>
        create('feedback', {
          ...r,
          rating: Number(r.rating),
          createdAt: new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        })
      }
      onUpdate={(id, patch) =>
        update('feedback', id, patch.rating ? { ...patch, rating: Number(patch.rating) } : patch)
      }
      onDelete={(id) => remove('feedback', id)}
    />
  );
}
