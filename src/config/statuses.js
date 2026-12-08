// Pure constants (no Vite env), so tests can import them in plain Node.
export const BOOKING_STATUSES = ['Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled'];
// Only these statuses block inventory. Cancelled / Checked-Out free the room.
export const BLOCKING_STATUSES = ['Confirmed', 'Checked-In'];
export const ROOM_STATUSES = ['Available', 'Maintenance'];
