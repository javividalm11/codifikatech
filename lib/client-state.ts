'use client';
import { useCallback, useSyncExternalStore } from 'react';
function subscribeLocation(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}
const getSearch = () => window.location.search;
const getServerSearch = () => '';
export const useLocationSearch = () =>
  useSyncExternalStore(subscribeLocation, getSearch, getServerSearch);
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    [query],
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

type DataConnection = EventTarget & { saveData?: boolean };
function getConnection() {
  return (navigator as Navigator & { connection?: DataConnection }).connection;
}
function subscribeDataPreference(callback: () => void) {
  const connection = getConnection();
  connection?.addEventListener('change', callback);
  return () => connection?.removeEventListener('change', callback);
}
const getSaveData = () => Boolean(getConnection()?.saveData);
export function useSaveData() {
  return useSyncExternalStore(subscribeDataPreference, getSaveData, () => false);
}
