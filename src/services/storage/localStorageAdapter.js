import { STORAGE_KEY } from '../../config/constants';

/**
 * Demo database that lives in the browser (no server needed, works on Netlify).
 * Every method is async and returns plain objects, exactly like apiAdapter.js,
 * so the rest of the app never knows which one is in use.
 */
const read = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
const write = (db) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    throw new Error('Browser storage is full. Use smaller photos, or paste image links instead.');
  }
};

export const createLocalAdapter = (seed) => {
  // Safe upgrade: add any collection introduced by a newer version, never touch existing data.
  const existing = read() || {};
  const missing = Object.keys(seed).filter((k) => !(k in existing));
  if (missing.length) write({ ...existing, ...Object.fromEntries(missing.map((k) => [k, seed[k]])) });

  return {
    async list(collection) {
      return read()[collection] || [];
    },
    async create(collection, record) {
      const db = read();
      db[collection] = [...(db[collection] || []), record];
      write(db);
      return record;
    },
    async update(collection, id, patch) {
      const db = read();
      db[collection] = db[collection].map((r) => (r.id === id ? { ...r, ...patch } : r));
      write(db);
      return db[collection].find((r) => r.id === id);
    },
    async remove(collection, id) {
      const db = read();
      db[collection] = db[collection].filter((r) => r.id !== id);
      write(db);
    },
    async reset() {
      write(seed);
    },
  };
};
