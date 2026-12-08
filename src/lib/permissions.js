// Role-based access control. A role is { permissions: { <moduleId>: { read, create, update, delete } } }.
// "create" is the "write" permission. This file is pure logic so it is easy to test and to mirror on the server.
export const ACTIONS = ['read', 'create', 'update', 'delete'];
export const ACTION_LABELS = { read: 'Read', create: 'Create', update: 'Update', delete: 'Delete' };

const ALL = ACTIONS;
export const MODULES = [
  { id: 'overview', label: 'Dashboard Overview', actions: ['read'] },
  { id: 'enquiries', label: 'Guest Enquiries', actions: ['read', 'update'] },
  { id: 'bookings', label: 'Bookings & Availability', actions: ALL },
  { id: 'rooms', label: 'Rooms & Tariffs', actions: ALL },
  { id: 'offers', label: 'Offers & Discounts', actions: ALL },
  { id: 'services', label: 'Guest Services', actions: ALL },
  { id: 'menu', label: 'Restaurant Menu', actions: ALL },
  { id: 'discover', label: 'Discover / Attractions', actions: ALL },
  { id: 'gallery', label: 'Photo Gallery', actions: ALL },
  { id: 'feedback', label: 'Guest Feedback', actions: ALL },
  { id: 'settings', label: 'Site Settings & Policies', actions: ALL },
  { id: 'users', label: 'Staff Accounts', actions: ALL },
  { id: 'roles', label: 'Roles & Permissions', actions: ALL },
];

export const can = (role, moduleId, action = 'read') => !!role?.permissions?.[moduleId]?.[action];

export const permissionsFor = (role, moduleId) =>
  Object.fromEntries(ACTIONS.map((a) => [a, can(role, moduleId, a)]));

/** Build a permissions object from { moduleId: ['read', 'update'] }. */
export const grantMap = (map) =>
  Object.fromEntries(
    MODULES.map((m) => [m.id, Object.fromEntries(m.actions.map((a) => [a, (map[m.id] || []).includes(a)]))]),
  );
export const fullAccess = () => grantMap(Object.fromEntries(MODULES.map((m) => [m.id, m.actions])));

/** Turning on create/update/delete also turns on read. Turning off read turns everything off. */
export function setPermission(perms, moduleId, action, on) {
  const next = { ...(perms[moduleId] || {}) };
  if (action === 'read' && !on) ACTIONS.forEach((a) => (next[a] = false));
  else {
    next[action] = on;
    if (on) next.read = true;
  }
  return { ...perms, [moduleId]: next };
}
