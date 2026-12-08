// DEMO ONLY. Hashing in the browser keeps plain passwords out of storage, but real login
// must happen on a server (bcrypt/argon2 + sessions or JWT) with permissions checked there too.
const SALT = 'shivam-lodge:';

export async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) throw new Error('Login needs https or localhost.');
  const bytes = new TextEncoder().encode(SALT + password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
