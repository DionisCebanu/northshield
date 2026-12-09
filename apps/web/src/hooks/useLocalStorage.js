import { useSyncExternalStore } from 'react';
import { getStorageStore } from './storageStore.js';

export function useLocalStorage(key, initialValue) {
  const store = getStorageStore(key, initialValue);
  return [useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot), store.set, store.remove];
}
