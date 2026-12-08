import CrudPanel from './CrudPanel';
import { hashPassword } from '../../lib/auth';

export default function UsersTab({ users, roles, currentUserId, create, update, remove, perms }) {
  const isOwnerRole = (u) => roles.find((r) => r.id === u.roleId)?.isSystem;
  const activeOwners = users.filter((u) => u.isActive && isOwnerRole(u));
  const isLastOwner = (u) => isOwnerRole(u) && u.isActive && activeOwners.length === 1;

  const fields = [
    { key: 'name', label: 'Full Name' },
    { key: 'email', label: 'Login Email', type: 'email' },
    {
      key: 'roleId',
      label: 'Role',
      type: 'select',
      options: roles.map((r) => ({ value: r.id, label: r.name })),
    },
    {
      key: 'password',
      label: 'Password (blank = keep current)',
      type: 'password',
      inTable: false,
      required: false,
    },
  ];

  // Passwords are hashed before saving; the plain text is never stored.
  const prepare = async ({ password, ...rest }) =>
    password ? { ...rest, passwordHash: await hashPassword(password) } : rest;

  const validate = (r, editingId) => {
    if (users.some((u) => u.id !== editingId && u.email.toLowerCase() === r.email.trim().toLowerCase()))
      return 'That email already has an account.';
    if (!editingId && !r.password) return 'Set a password for the new account.';
    if (r.password && r.password.length < 8) return 'Password must be at least 8 characters.';
    const target = users.find((u) => u.id === editingId);
    if (target && isLastOwner(target) && !roles.find((x) => x.id === r.roleId)?.isSystem)
      return 'This is the only active Owner. Make someone else an Owner first.';
    return '';
  };

  const guardedUpdate = async (id, patch) => {
    const target = users.find((u) => u.id === id);
    if (patch.isActive === false && id === currentUserId)
      throw new Error('You cannot deactivate your own account.');
    if (patch.isActive === false && isLastOwner(target))
      throw new Error('This is the only active Owner and cannot be deactivated.');
    await update('users', id, await prepare(patch));
  };

  return (
    <CrudPanel
      title="Staff Accounts"
      hint="Each person signs in with their own email and gets the permissions of their role. Deactivate someone instead of deleting if they may return."
      items={users}
      fields={fields}
      perms={perms}
      activeLabels={['Can sign in', 'Blocked']}
      validate={validate}
      canDelete={(u) =>
        u.id === currentUserId
          ? 'You cannot delete your own account.'
          : isLastOwner(u)
            ? 'This is the only active Owner and cannot be deleted.'
            : ''
      }
      onCreate={async (r) => create('users', await prepare({ ...r, email: r.email.trim() }))}
      onUpdate={guardedUpdate}
      onDelete={(id) => remove('users', id)}
    />
  );
}
