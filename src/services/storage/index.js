// import { DATA_SOURCE } from '../../config/constants';
// import { SEED } from '../../data/seed';
// import { createLocalAdapter } from './localStorageAdapter';
// import { createApiAdapter } from './apiAdapter';

// // The only line to change (or set VITE_DATA_SOURCE=api) when a real database is ready.
// export const db = DATA_SOURCE === 'api' ? createApiAdapter() : createLocalAdapter(SEED);

import { DATA_SOURCE } from '../../config/constants';
import { SEED } from '../../data/seed';
import { createLocalAdapter } from './localStorageAdapter';
import { createApiAdapter } from './apiAdapter';
import { createSupabaseAdapter } from './supabaseAdapter';

const isSupabaseEnabled =
  DATA_SOURCE === 'supabase' || Boolean(import.meta.env.VITE_SUPABASE_URL);

export const db =
  DATA_SOURCE === 'api'
    ? createApiAdapter()
    : isSupabaseEnabled
      ? createSupabaseAdapter(SEED)
      : createLocalAdapter(SEED);
