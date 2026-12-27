import { useSyncExternalStore } from "react";

import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/local-store";

const noop = () => () => {};

/** Tarayıcıda veriler okunduktan sonra true olur. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useAuth() {
  const store = useStore();
  const ready = useHydrated();
  const user = store.users.find((u) => u.id === store.sessionUserId) ?? null;
  return { user, ready, store };
}
