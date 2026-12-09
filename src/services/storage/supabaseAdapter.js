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
  attractions: 'attractions',
  discover: 'attractions',
  gallery: 'gallery_items',
  feedback: 'feedback',
  policies: 'policies',
  settings: 'site_settings',
  roles: 'roles',
  users: 'users',
};

const ID_PREFIX_MAP = {
  enquiries: 'ENQ',
  bookings: 'BK',
  categories: 'CAT',
  rooms: 'RM',
  offers: 'OFR',
  services: 'SRV',
  dishes: 'DSH',
  attractions: 'ATT',
  discover: 'ATT',
  gallery: 'GAL',
  feedback: 'FBK',
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;

const toSnake = (str) => str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
const toCamel = (str) => str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());

// const normalizeStatus = (value) => {
//   if (typeof value !== 'string' || !value.trim()) return value;
//   const trimmed = value.trim();
//   return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
// };
const normalizeStatus = (value) => {
  if (typeof value !== 'string' || !value.trim()) return value;
  return value
    .trim()
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('-');
};


const normalizeRecord = (collection, record, isCreate = false) => {
  const copy = { ...record };

  if (isCreate) {
    const prefix = ID_PREFIX_MAP[collection] || collection.slice(0, 3).toUpperCase();
    const fallbackId = `${prefix}-${Date.now().toString().slice(-6)}`;
    if (!copy.id || typeof copy.id !== 'string' || copy.id.length > 20) {
      copy.id = fallbackId;
    }
  }

  // Unify frontend image aliases (image, url) into database column imageUrl -> image_url
  if ('image' in copy || 'url' in copy || 'imageUrl' in copy) {
    const resolved = copy.imageUrl || copy.image || copy.url || null;
    copy.imageUrl = resolved;
    delete copy.image;
    delete copy.url;
  }

  // Convert non-ISO date placeholders like 'Flexible' or '' to null for DATE columns
  for (const dateField of ['checkIn', 'checkOut', 'validFrom', 'validTo']) {
    if (dateField in copy) {
      const val = copy[dateField];
      copy[dateField] = typeof val === 'string' && ISO_DATE_RE.test(val.trim()) ? val.trim() : null;
    }
  }

  // Let PostgreSQL DEFAULT CURRENT_TIMESTAMP handle createdAt/updatedAt unless valid ISO timestamp
  for (const tsField of ['createdAt', 'updatedAt', 'lastLoginAt']) {
    if (tsField in copy) {
      const val = copy[tsField];
      if (!val || typeof val !== 'string' || !ISO_TIMESTAMP_RE.test(val.trim())) {
        delete copy[tsField];
      }
    }
  }

  if (typeof copy.status === 'string') {
    copy.status = normalizeStatus(copy.status);
  }

  return copy;
};

const mapKeysToSnake = (obj) => {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [toSnake(k), v === '' ? null : v])
  );
};

const mapKeysToCamel = (obj) => {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  const mapped = Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [toCamel(k), v])
  );

  // Expose image_url across all frontend aliases (imageUrl, image, url)
  if ('imageUrl' in mapped) {
    mapped.image = mapped.imageUrl;
    mapped.url = mapped.imageUrl;
  }

  return mapped;
};

const getTable = (collection) => supabase.from(TABLE_MAP[collection] || collection);

export const createSupabaseAdapter = () => ({
  async list(collection) {
    const { data, error } = await getTable(collection).select('*');
    if (error) {
      throw new Error(`Supabase list (${collection}): ${error.message}`);
    }
    return (data ?? []).map(mapKeysToCamel);
  },

  async create(collection, record) {
    const normalized = normalizeRecord(collection, record, true);
    const payload = mapKeysToSnake(normalized);

    const { data, error } = await getTable(collection)
      .insert([payload])
      .select()
      .single();

    if (error) {
      throw new Error(`Supabase create (${collection}): ${error.message}`);
    }
    return mapKeysToCamel(data);
  },

  async update(collection, id, patch) {
    const normalized = normalizeRecord(collection, patch, false);
    const payload = mapKeysToSnake(normalized);

    const { data, error } = await getTable(collection)
      .update(payload)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Supabase update (${collection}): ${error.message}`);
    }
    return mapKeysToCamel(data);
  },

  async remove(collection, id) {
    const { error } = await getTable(collection)
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Supabase delete (${collection}): ${error.message}`);
    }
    return true;
  },

  async reset() {
    return true;
  },
});
