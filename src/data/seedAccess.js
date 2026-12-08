import { fullAccess, grantMap } from '../lib/permissions';

// Demo staff accounts. All use the password "shivam2026" (stored only as a hash).
const PASSWORD_HASH = '54665628f113094be06863d0e70d76162d778d1e1ca5025bd7b386f50f5d2a5f';

export const ACCESS_SEED = {
  roles: [
    {
      id: 'role-owner',
      name: 'Owner',
      description: 'Full access. Cannot be edited or deleted, so nobody gets locked out.',
      isSystem: true,
      permissions: fullAccess(),
    },
    {
      id: 'role-manager',
      name: 'Manager',
      description: 'Runs the lodge day to day. Can see staff but not change accounts or roles.',
      isSystem: false,
      permissions: grantMap({
        overview: ['read'],
        enquiries: ['read', 'update'],
        bookings: ['read', 'create', 'update', 'delete'],
        rooms: ['read', 'create', 'update', 'delete'],
        offers: ['read', 'create', 'update', 'delete'],
        services: ['read', 'create', 'update', 'delete'],
        menu: ['read', 'create', 'update', 'delete'],
        discover: ['read', 'create', 'update', 'delete'],
        gallery: ['read', 'create', 'update', 'delete'],
        feedback: ['read', 'create', 'update', 'delete'],
        settings: ['read', 'update'],
        users: ['read'],
      }),
    },
    {
      id: 'role-frontdesk',
      name: 'Front Desk',
      description: 'Handles enquiries and bookings. Read-only elsewhere.',
      isSystem: false,
      permissions: grantMap({
        overview: ['read'],
        enquiries: ['read', 'update'],
        bookings: ['read', 'create', 'update'],
        rooms: ['read'],
        offers: ['read'],
        services: ['read'],
      }),
    },
    {
      id: 'role-editor',
      name: 'Content Editor',
      description: 'Edits website content only: menu, Discover, gallery, feedback, text.',
      isSystem: false,
      permissions: grantMap({
        overview: ['read'],
        menu: ['read', 'create', 'update', 'delete'],
        discover: ['read', 'create', 'update', 'delete'],
        gallery: ['read', 'create', 'update', 'delete'],
        feedback: ['read', 'update', 'delete'],
        settings: ['read', 'update'],
      }),
    },
  ],

  users: [
    {
      id: 'user-1001',
      name: 'Owner (Demo)',
      email: 'admin@shivamlodge.in',
      roleId: 'role-owner',
      passwordHash: PASSWORD_HASH,
      isActive: true,
    },
    {
      id: 'user-1002',
      name: 'Manager (Demo)',
      email: 'manager@shivamlodge.in',
      roleId: 'role-manager',
      passwordHash: PASSWORD_HASH,
      isActive: true,
    },
    {
      id: 'user-1003',
      name: 'Front Desk (Demo)',
      email: 'frontdesk@shivamlodge.in',
      roleId: 'role-frontdesk',
      passwordHash: PASSWORD_HASH,
      isActive: true,
    },
    {
      id: 'user-1004',
      name: 'Content Editor (Demo)',
      email: 'editor@shivamlodge.in',
      roleId: 'role-editor',
      passwordHash: PASSWORD_HASH,
      isActive: true,
    },
  ],
};
