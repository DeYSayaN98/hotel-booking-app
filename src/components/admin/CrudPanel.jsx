import { useState } from 'react';
import ImageInput from './ImageInput';

const input =
  'w-full bg-white border border-[#E7E2D8] px-3 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none';
const FULL_ACCESS = { read: true, create: true, update: true, delete: true };

const coerce = (field, value) => (field.type === 'number' ? Number(value) : value);
const optionLabel = (field, v) => field.options?.find((o) => String(o.value) === String(v))?.label ?? v;

const blankForField = (f) => {
  if (f.type === 'checkbox') return !!f.default;
  if (f.type === 'multiselect') return Array.isArray(f.default) ? f.default : [];
  return f.default ?? '';
};

function show(field, value) {
  if (field.type === 'checkbox') return value ? 'Yes' : 'No';
  if (field.type === 'select') return optionLabel(field, value);
  if (field.type === 'multiselect')
    return Array.isArray(value) && value.length
      ? value.map((v) => optionLabel(field, v)).join(', ')
      : 'All';
  if (field.type === 'image') {
    return value ? (
      <img src={value} alt="" className="h-10 w-14 object-cover border border-[#E7E2D8]" />
    ) : (
      '—'
    );
  }
  return value === '' || value == null ? '—' : String(value);
}

/**
 * Generic Create / Read / Update / Delete + Active toggle for any list.
 * Describe the columns in `fields`; the panel does the rest.
 *   field: { key, label, type: text|number|date|email|password|select|checkbox|textarea|multiselect|image,
 *            options?, inTable?, required?, default? }
 *   perms: { read, create, update, delete } from the signed-in staff member's role.
 *   activeLabels: wording of the on/off switch, e.g. ['Published', 'Hidden'].
 */
export default function CrudPanel({
  title,
  hint,
  items,
  fields,
  onCreate,
  onUpdate,
  onDelete,
  validate,
  canDelete,
  activeToggle = true,
  newItem = {},
  perms = FULL_ACCESS,
  activeLabels = ['Active', 'Inactive'],
}) {
  const blank = () => Object.fromEntries(fields.map((f) => [f.key, blankForField(f)]));
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const reset = () => {
    setForm(blank());
    setEditingId(null);
    setError('');
  };
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const guard =
    (fn) =>
    async (...args) => {
      try {
        await fn(...args);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      }
    };

  const submit = guard(async (e) => {
    e.preventDefault();
    setError('');
    const record = Object.fromEntries(fields.map((f) => [f.key, coerce(f, form[f.key])]));
    const problem = validate?.(record, editingId);
    if (problem) return setError(problem);
    if (editingId) await onUpdate(editingId, record);
    else await onCreate({ ...newItem, ...record });
    reset();
  });

  const remove = guard(async (item) => {
    const problem = canDelete?.(item);
    if (problem) return window.alert(problem);
    if (window.confirm('Delete this permanently? Use the switch to just hide it.')) await onDelete(item.id);
  });

  const toggle = guard((item) => onUpdate(item.id, { isActive: !item.isActive }));
  const tableFields = fields.filter((f) => f.inTable !== false);
  const showForm = perms.create || editingId;
  const showManage = perms.update || perms.delete;
  const totalCols = tableFields.length + (activeToggle ? 1 : 0) + (showManage ? 1 : 0);

  return (
    <div className="bg-white border border-[#E7E2D8]">
      <div className="p-6 border-b border-[#E7E2D8]">
        <h2 className="font-serif text-2xl text-[#1C1917]">{title}</h2>
        {hint && <p className="text-xs text-[#78716C] mt-0.5">{hint}</p>}
        {!perms.create && !perms.update && !perms.delete && (
          <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 inline-block px-2.5 py-1 mt-3">
            View only: your role cannot change this list.
          </p>
        )}
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          className="p-6 bg-[#FCFAF6] border-b border-[#E7E2D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          {fields.map((f) => (
            <label
              key={f.key}
              className={f.type === 'textarea' || f.type === 'image' ? 'sm:col-span-2' : ''}
            >
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#57534E] mb-1">
                {f.label}
              </span>
              {f.type === 'image' ? (
                <ImageInput value={form[f.key]} onChange={(v) => set(f.key, v)} />
              ) : f.type === 'textarea' ? (
                <textarea
                  rows={2}
                  className={input}
                  value={form[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  required={f.required !== false}
                />
              ) : f.type === 'checkbox' ? (
                <input
                  type="checkbox"
                  checked={!!form[f.key]}
                  onChange={(e) => set(f.key, e.target.checked)}
                />
              ) : f.type === 'select' || f.type === 'multiselect' ? (
                <select
                  multiple={f.type === 'multiselect'}
                  className={input}
                  value={form[f.key]}
                  onChange={(e) =>
                    set(
                      f.key,
                      f.type === 'multiselect'
                        ? [...e.target.selectedOptions].map((o) => o.value)
                        : e.target.value,
                    )
                  }
                >
                  {f.type === 'select' && <option value="">Select…</option>}
                  {(f.options || []).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={f.type || 'text'}
                  className={input}
                  value={form[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  required={f.required !== false && f.type !== 'date'}
                />
              )}
            </label>
          ))}
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1C1917] text-white text-[10px] uppercase tracking-[0.18em] hover:bg-[#9A7B4F]"
            >
              {editingId ? 'Save Changes' : 'Add New'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="px-4 py-2.5 border border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em]"
              >
                Cancel
              </button>
            )}
          </div>
          {error && <p className="col-span-full text-xs text-red-700">{error}</p>}
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em] text-[#78716C]">
              {tableFields.map((f) => (
                <th key={f.key} className="py-3 px-4">
                  {f.label}
                </th>
              ))}
              {activeToggle && <th className="py-3 px-4">Status</th>}
              {showManage && <th className="py-3 px-4 text-right">Manage</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E2D8]">
            {items.length === 0 && (
              <tr>
                <td colSpan={Math.max(1, totalCols)} className="py-6 px-4 text-[#78716C]">
                  Nothing here yet.
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={item.id} className={item.isActive === false ? 'opacity-60' : ''}>
                {tableFields.map((f) => (
                  <td key={f.key} className="py-3 px-4 max-w-xs">
                    {show(f, item[f.key])}
                  </td>
                ))}
                {activeToggle && (
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      disabled={!perms.update}
                      onClick={() => toggle(item)}
                      className={`px-2.5 py-1 border text-[11px] disabled:cursor-not-allowed ${
                        item.isActive
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-stone-100 text-stone-600 border-stone-200'
                      }`}
                    >
                      {item.isActive ? activeLabels[0] : activeLabels[1]}
                    </button>
                  </td>
                )}
                {showManage && (
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    {perms.update && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setForm(
                            Object.fromEntries(
                              fields.map((f) => [
                                f.key,
                                item[f.key] ??
                                  (f.type === 'checkbox' ? false : f.type === 'multiselect' ? [] : ''),
                              ]),
                            ),
                          );
                          setError('');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-3 py-1.5 border border-[#E7E2D8] hover:border-[#9A7B4F] text-[10px] uppercase tracking-[0.14em]"
                      >
                        Edit
                      </button>
                    )}
                    {perms.delete && (
                      <button
                        type="button"
                        onClick={() => remove(item)}
                        className="px-3 py-1.5 border border-[#E7E2D8] hover:border-red-400 hover:text-red-700 text-[10px] uppercase tracking-[0.14em]"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
