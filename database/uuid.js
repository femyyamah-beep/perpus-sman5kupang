const crypto = require('crypto');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Menghasilkan UUID v4 acak kriptografis menggunakan crypto bawaan Node.js.
 */
function newUuid() {
  return crypto.randomUUID();
}

/**
 * Menghasilkan UUID v4 deterministik dari namespace dan ID lama agar relasi data
 * bawaan tetap konsisten di setiap instance serverless sekaligus tidak dapat ditebak.
 */
function deterministicUuid(namespace, legacyId) {
  const hash = crypto
    .createHash('sha256')
    .update(`sman5-perpus-uuid-v1:${namespace}:${String(legacyId)}`)
    .digest();

  // Atur bit versi 4 (0100) dan varian RFC 4122 (10xx)
  hash[6] = (hash[6] & 0x0f) | 0x40;
  hash[8] = (hash[8] & 0x3f) | 0x80;

  const hex = hash.toString('hex').slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function isUuid(value) {
  return typeof value === 'string' && UUID_REGEX.test(value.trim());
}

function sameId(a, b) {
  if (a === undefined || a === null || b === undefined || b === null) return false;
  return String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
}

module.exports = {
  newUuid,
  deterministicUuid,
  isUuid,
  sameId
};
