import { API_BASE_URL } from '../../config/constants';

/**
 * Real backend adapter (PHP / Node / Laravel, anything). Same methods as the local adapter.
 * Expected REST routes per collection (categories, rooms, bookings, enquiries, offers, services):
 *   GET /api/<collection>          -> [ ... ]
 *   POST /api/<collection>         -> created record
 *   PATCH /api/<collection>/:id    -> updated record
 *   DELETE /api/<collection>/:id
 * Field names are camelCase in JSON; map to the snake_case columns in database/schema.sql on the server.
 */
const call = async (path, options = {}) => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API ${res.status} on ${path}`);
  return res.status === 204 ? null : res.json();
};

export const createApiAdapter = () => ({
  list: (c) => call(`/${c}`),
  create: (c, record) => call(`/${c}`, { method: 'POST', body: JSON.stringify(record) }),
  update: (c, id, patch) => call(`/${c}/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  remove: (c, id) => call(`/${c}/${id}`, { method: 'DELETE' }),
  reset: async () => {},
});
