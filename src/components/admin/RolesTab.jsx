import { useState } from 'react';
import { ACTIONS, ACTION_LABELS, MODULES, setPermission } from '../../lib/permissions';

export default function RolesTab({ roles, users, create, update, remove, perms }) {
  const [selectedId, setSelectedId] = useState(roles[0]?.id);
  const [newName, setNewName] = useState('');
  const role = roles.find((r) => r.id === selectedId) || roles[0];
  if (!role) return null;
  const locked = role.isSystem || !perms.update;
  const holders = users.filter((u) => u.roleId === role.id).length;

  const toggle = (moduleId, action, on) =>
    update('roles', role.id, { permissions: setPermission(role.permissions, moduleId, action, on) });
  const toggleRow = (m) => {
    const allOn = m.actions.every((a) => role.permissions[m.id]?.[a]);
    const next = m.actions.reduce((p, a) => setPermission(p, m.id, a, !allOn), role.permissions);
    update('roles', role.id, { permissions: next });
  };

  const addRole = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const saved = await create('roles', {
      name: newName.trim(),
      description: '',
      isSystem: false,
      permissions: {},
    });
    setNewName('');
    setSelectedId(saved.id);
  };
  const removeRole = () => {
    if (role.isSystem) return window.alert('The Owner role cannot be deleted.');
    if (holders)
      return window.alert(
        `${holders} staff account(s) still use this role. Move them to another role first.`,
      );
    if (window.confirm(`Delete the role "${role.name}"?`)) {
      remove('roles', role.id);
      setSelectedId(roles[0].id);
    }
  };

  return (
    <div className="bg-white border border-[#E7E2D8]">
      <div className="p-6 border-b border-[#E7E2D8]">
        <h2 className="font-serif text-2xl text-[#1C1917]">Roles & Permissions</h2>
        <p className="text-xs text-[#78716C] mt-0.5">
          Pick a role, then tick what it may do in each area. Changes apply to signed-in staff immediately.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr]">
        <div className="p-5 border-b lg:border-b-0 lg:border-r border-[#E7E2D8] bg-[#FCFAF6] space-y-2">
          {roles.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedId(r.id)}
              className={`w-full text-left px-3 py-2.5 border text-xs ${r.id === role.id ? 'bg-[#1C1917] text-white border-[#1C1917]' : 'bg-white border-[#E7E2D8] hover:border-[#9A7B4F]'}`}
            >
              {r.name} <span className="opacity-60">({users.filter((u) => u.roleId === r.id).length})</span>
            </button>
          ))}
          {perms.create && (
            <form onSubmit={addRole} className="pt-3 flex gap-2">
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="New role name"
                className="min-w-0 flex-1 bg-white border border-[#E7E2D8] px-2.5 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none"
              />
              <button className="px-3 bg-[#9A7B4F] text-white text-[10px] uppercase tracking-[0.14em]">
                Add
              </button>
            </form>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div className="flex-1 min-w-[220px]">
              <input
                key={role.id + 'n'}
                defaultValue={role.name}
                disabled={locked}
                onBlur={(e) =>
                  e.target.value.trim() &&
                  e.target.value !== role.name &&
                  update('roles', role.id, { name: e.target.value.trim() })
                }
                className="font-serif text-xl text-[#1C1917] bg-transparent border-b border-transparent hover:border-[#E7E2D8] focus:border-[#9A7B4F] focus:outline-none w-full"
              />
              <input
                key={role.id + 'd'}
                defaultValue={role.description}
                disabled={locked}
                placeholder="What is this role for?"
                onBlur={(e) =>
                  e.target.value !== role.description &&
                  update('roles', role.id, { description: e.target.value })
                }
                className="text-xs text-[#78716C] bg-transparent border-b border-transparent hover:border-[#E7E2D8] focus:border-[#9A7B4F] focus:outline-none w-full mt-1"
              />
            </div>
            {perms.delete && !role.isSystem && (
              <button
                onClick={removeRole}
                className="px-4 py-2 border border-[#E7E2D8] hover:border-red-400 hover:text-red-700 text-[10px] uppercase tracking-[0.14em]"
              >
                Delete role
              </button>
            )}
          </div>
          {role.isSystem && (
            <p className="text-[11px] text-[#9A7B4F] mb-4">
              Owner always has full access so the lodge can never be locked out.
            </p>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#E7E2D8] text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
                  <th className="py-3 pr-4">Area</th>
                  {ACTIONS.map((a) => (
                    <th key={a} className="py-3 px-3 text-center">
                      {ACTION_LABELS[a]}
                      {a === 'create' ? ' (write)' : ''}
                    </th>
                  ))}
                  <th className="py-3 pl-3 text-center">All</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D8]">
                {MODULES.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3 pr-4 text-[#1C1917]">{m.label}</td>
                    {ACTIONS.map((a) => (
                      <td key={a} className="py-3 px-3 text-center">
                        {m.actions.includes(a) ? (
                          <input
                            type="checkbox"
                            aria-label={`${role.name} ${a} ${m.label}`}
                            disabled={locked}
                            checked={!!role.permissions[m.id]?.[a]}
                            onChange={(e) => toggle(m.id, a, e.target.checked)}
                          />
                        ) : (
                          <span className="text-stone-300">–</span>
                        )}
                      </td>
                    ))}
                    <td className="py-3 pl-3 text-center">
                      <button
                        disabled={locked}
                        onClick={() => toggleRow(m)}
                        className="text-[10px] uppercase tracking-[0.12em] text-[#9A7B4F] underline disabled:opacity-40 disabled:no-underline"
                      >
                        Toggle
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
