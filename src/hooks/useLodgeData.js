import { useCallback, useEffect, useState } from 'react';
import { db } from '../services/storage';

// One entry per table. Add a name here (+ seed data + schema.sql) to introduce a new module.
const COLLECTIONS = [
  'categories',
  'rooms',
  'bookings',
  'enquiries',
  'offers',
  'services',
  'menuCategories',
  'dishes',
  'attractions',
  'gallery',
  'feedback',
  'policies',
  'settings',
  'roles',
  'users',
];
const HAS_ACTIVE = [
  'categories',
  'rooms',
  'offers',
  'services',
  'menuCategories',
  'dishes',
  'attractions',
  'gallery',
  'feedback',
  'policies',
  'users',
];
const ID_PREFIX = {
  bookings: 'BK',
  enquiries: 'ENQ',
  categories: 'cat',
  rooms: 'room',
  offers: 'off',
  services: 'svc',
  menuCategories: 'mc',
  dishes: 'dish',
  attractions: 'att',
  gallery: 'gal',
  feedback: 'fb',
  policies: 'pol',
  roles: 'role',
  users: 'user',
  settings: 'set',
};
const nextId = (prefix, list) =>
  `${prefix}-${Math.max(1000, ...list.map((r) => Number(String(r.id).split('-')[1]) || 0)) + 1}`;

/** One place that talks to the database. Components only call these actions. */
export function useLodgeData() {
  const [data, setData] = useState(() => Object.fromEntries(COLLECTIONS.map((c) => [c, []])));
  const [ready, setReady] = useState(false);

  const load = useCallback(async () => {
    const lists = await Promise.all(COLLECTIONS.map((c) => db.list(c)));
    setData(Object.fromEntries(COLLECTIONS.map((c, i) => [c, lists[i]])));
    setReady(true);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  // Each action saves first, then updates the screen, so a failed save never leaves the UI out of sync.
  const create = async (collection, record) => {
    const base = {
      id: nextId(ID_PREFIX[collection], data[collection]),
      ...(HAS_ACTIVE.includes(collection) && { isActive: true }),
    };
    const saved = await db.create(collection, { ...base, ...record });
    setData((d) => ({ ...d, [collection]: [...d[collection], saved] }));
    return saved;
  };
  const update = async (collection, id, patch) => {
    await db.update(collection, id, patch);
    setData((d) => ({
      ...d,
      [collection]: d[collection].map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  };
  const remove = async (collection, id) => {
    await db.remove(collection, id);
    setData((d) => ({ ...d, [collection]: d[collection].filter((r) => r.id !== id) }));
  };
  const resetDemo = async () => {
    await db.reset();
    await load();
  };

  return { ...data, ready, create, update, remove, resetDemo };
}
