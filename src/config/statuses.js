// Pure constants (no Vite env), so tests can import them in plain Node.
export const BOOKING_STATUSES = Object.freeze(['Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled']);
// Only these statuses block inventory. Cancelled / Checked-Out free the room.
export const BLOCKING_STATUSES = Object.freeze(['Confirmed', 'Checked-In']);
export const ROOM_STATUSES = Object.freeze(['Available', 'Maintenance']);
export const ENQUIRY_STATUSES = Object.freeze(['New', 'Contacted', 'Quoted', 'Confirmed']);
