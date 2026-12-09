import { supabase } from '../../lib/supabase';

const TABLE_MAP = {
  categories: 'room_categories',
  rooms: 'rooms',
  bookings: 'bookings',
  enquiries: 'enquiries',
  offers: 'offers',
  services: 'services',
  menuCategories: 'menu_categories',
  dishes: 'dishes',
  discover: 'attractions',
  gallery: 'gallery_items',
  feedback: 'feedback',
  policies: 'policies',
  settings: 'site_settings',
  roles: 'roles',
  users: 'users',
};

const toSnake = (str) => str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
const toCamel = (str) => str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());

const mapKeysToSnake = (obj) => {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [toSnake(k), v === '' ? null : v])
  );
};

const mapKeysToCamel = (obj) => {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [toCamel(k), v])
  );
};

const getTable = (collection) => supabase.from(TABLE_MAP[collection] || collection);

export const createSupabaseAdapter = () => ({
  async list(collection) {
    const { data, error } = await getTable(collection).select('*');
    if (error) throw new Error(`Supabase list (${collection}): ${error.message}`);
    return (data ?? []).map(mapKeysToCamel);
  },

  async create(collection, record) {
    const payload = mapKeysToSnake({
      id: record.id || crypto.randomUUID().slice(0, 12),
      ...record,
    });
    const { data, error } = await getTable(collection)
      .insert([payload])
      .select()
      .single();
    if (error) throw new Error(`Supabase create (${collection}): ${error.message}`);
    return mapKeysToCamel(data);
  },

  async update(collection, id, patch) {
    const payload = mapKeysToSnake(patch);
    const { data, error } = await getTable(collection)
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(`Supabase update (${collection}): ${error.message}`);
    return mapKeysToCamel(data);
  },

  async remove(collection, id) {
    const { error } = await getTable(collection).delete().eq('id', id);
    if (error) throw new Error(`Supabase delete (${collection}): ${error.message}`);
    return true;
  },

  async reset() {
    return true;
  },
});
