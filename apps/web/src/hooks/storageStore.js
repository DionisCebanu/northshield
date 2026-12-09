// Shared synchronous snapshots for this browser tab. Storage writes are outside React render.
const stores = new Map();
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const matches = (value, sample) => {
  if (Array.isArray(sample)) return Array.isArray(value) && (sample.length === 0 || value.every(item => typeof item === typeof sample[0] && item !== null));
  if (object(sample)) return object(value) && Object.keys(sample).every(key => matches(value[key], sample[key]));
  return typeof value === typeof sample && value !== null;
};
const valid = (key, value, initial) => {
  if (key === 'northshield_theme') return ['light', 'dark'].includes(value);
  if (key === 'northshield_language') return ['en', 'fr'].includes(value);
  if (!matches(value, initial)) return false;
  if (key === 'northshield_accounts') return value.every(a => typeof a.id === 'string' && Number.isFinite(a.currentBalance) && Number.isFinite(a.availableBalance) && typeof a.accountType === 'string' && typeof a.accountNumber === 'string');
  if (key === 'northshield_transactions') return value.every(t => typeof t.id === 'string' && typeof t.merchant === 'string' && Number.isFinite(t.amount) && typeof t.date === 'string' && Number.isFinite(Date.parse(t.date)));
  if (key === 'northshield_notifications') return value.every(n => typeof n.id === 'string' && typeof n.date === 'string' && Number.isFinite(Date.parse(n.date)));
  if (Array.isArray(initial)) return value.every(item => object(item) && typeof item.id === 'string');
  return true;
};
export function getStorageStore(key, initial, storage = () => window.localStorage) {
  if (stores.has(key)) return stores.get(key);
  const listeners = new Set();
  function decode(raw) {
    if (raw === null) return initial;
    try {
      const value = JSON.parse(raw);
      if (valid(key, value, initial)) return value;
    } catch { /* Preserve malformed original data until the user explicitly writes. */ }
    console.warn(`Ignoring incompatible saved data for ${key}`);
    return initial;
  }
  let snapshot = initial;
  try { snapshot = decode(storage().getItem(key)); } catch { /* Storage may be unavailable. */ }
  const notify = () => listeners.forEach(fn => fn());
  const store = {
    getSnapshot: () => snapshot,
    subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn); },
    set: update => {
      const next = typeof update === 'function' ? update(snapshot) : update;
      if (Object.is(snapshot, next)) return;
      if (!valid(key, next, initial)) throw new TypeError(`Invalid data for ${key}`);
      snapshot = next;
      try { storage().setItem(key, JSON.stringify(next)); } catch (error) { console.warn(`Unable to persist ${key}`, error); }
      notify();
    },
    remove: () => {
      try { storage().removeItem(key); } catch (error) { console.warn(`Unable to remove ${key}`, error); }
      snapshot = initial;
      notify();
    },
    refresh: raw => { snapshot = decode(raw); notify(); },
  };
  stores.set(key, store);
  return store;
}
if (typeof window !== 'undefined') window.addEventListener('storage', event => {
  if (event.storageArea !== window.localStorage) return;
  if (event.key === null) stores.forEach(store => store.refresh(null));
  else stores.get(event.key)?.refresh(event.newValue);
});
