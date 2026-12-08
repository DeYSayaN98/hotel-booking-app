import { useEffect, useState } from 'react';
import CrudPanel from './CrudPanel';
import ImageInput from './ImageInput';

// Each section becomes a card of fields. Add a line here (+ a default in seedContent.js) to expose another setting.
const SECTIONS = [
  {
    title: 'Brand',
    fields: [
      ['brandName', 'Lodge Name'],
      ['tagline', 'Line under the logo'],
    ],
  },
  {
    title: 'Home Page Banner',
    fields: [
      ['heroEyebrow', 'Small line above the headline'],
      ['heroTitle', 'Headline'],
      ['heroSubtitle', 'Intro paragraph', 'textarea'],
      ['heroImage', 'Background photo (blank = default)', 'image'],
    ],
  },
  {
    title: 'Restaurant Intro',
    fields: [
      ['diningEyebrow', 'Small line (e.g. timings)'],
      ['diningTitle', 'Restaurant name'],
      ['diningDescription', 'About the kitchen', 'textarea'],
      ['diningImage', 'Photo (blank = default)', 'image'],
    ],
  },
  {
    title: 'Contact Details',
    fields: [
      ['address', 'Address', 'textarea'],
      ['phoneDisplay', 'Phone numbers as shown to guests'],
      [
        'phoneDigits',
        'Number for Call / WhatsApp buttons (digits only, with country code, e.g. 919832000000)',
      ],
      ['email', 'Reservations email'],
    ],
  },
  { title: 'Footer', fields: [['footerBlurb', 'Short about text', 'textarea']] },
];

const policyFields = [
  { key: 'title', label: 'Policy Title' },
  { key: 'sortOrder', label: 'Display Order', type: 'number', default: 1 },
  { key: 'body', label: 'Policy Text', type: 'textarea' },
];

export default function SettingsTab({ settings, policies, create, update, remove, perms }) {
  const [draft, setDraft] = useState(settings);
  const [message, setMessage] = useState('');
  // Pick up changes saved from elsewhere without remounting (which would hide the 'Saved' message).
  useEffect(() => setDraft(settings), [settings]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const field =
    'w-full bg-white border border-[#E7E2D8] px-3 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none';

  const save = async () => {
    if (!/^\d{10,15}$/.test(draft.phoneDigits))
      return setMessage('Call / WhatsApp number must be digits only, 10 to 15 long (e.g. 919832000000).');
    try {
      await update('settings', 'site', draft);
      setMessage('Saved. The website is updated.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E7E2D8]">
        <div className="p-6 border-b border-[#E7E2D8] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[#1C1917]">Website Text & Contact</h2>
            <p className="text-xs text-[#78716C] mt-0.5">
              Edit what visitors read on the home page, then press Save.
            </p>
          </div>
          {perms.update ? (
            <button
              disabled={!dirty}
              onClick={save}
              className="px-6 py-2.5 bg-[#1C1917] text-white text-[10px] uppercase tracking-[0.18em] hover:bg-[#9A7B4F] disabled:opacity-40"
            >
              {dirty ? 'Save Changes' : 'Saved'}
            </button>
          ) : (
            <span className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1">
              View only
            </span>
          )}
        </div>
        {message && <p className="px-6 pt-4 text-xs text-[#57534E]">{message}</p>}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SECTIONS.map((s) => (
            <fieldset
              key={s.title}
              disabled={!perms.update}
              className="space-y-4 border border-[#E7E2D8] bg-[#FCFAF6] p-5"
            >
              <legend className="px-2 text-[10px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                {s.title}
              </legend>
              {s.fields.map(([key, label, type]) => (
                <label key={key} className="block">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1">
                    {label}
                  </span>
                  {type === 'image' ? (
                    <ImageInput value={draft[key]} onChange={(v) => setDraft({ ...draft, [key]: v })} />
                  ) : type === 'textarea' ? (
                    <textarea
                      rows={3}
                      className={field}
                      value={draft[key] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                    />
                  ) : (
                    <input
                      className={field}
                      value={draft[key] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                    />
                  )}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </div>

      <CrudPanel
        title="Guest Policies"
        hint="Shown as links in the website footer. Guests click one to read it."
        items={[...policies].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))}
        fields={policyFields}
        perms={perms}
        activeLabels={['Shown', 'Hidden']}
        onCreate={(r) => create('policies', r)}
        onUpdate={(id, patch) => update('policies', id, patch)}
        onDelete={(id) => remove('policies', id)}
      />
    </div>
  );
}
