import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface Exit<K, V> {
  key: K;
  value: V;
}

/**
 * Keeps the previous item around while it animates out. Returns the exiting items (with the value they last
 * rendered), a callback that drops one once its exit ends, and `appear`, false only while the owner first mounts
 * so the initial item does not animate in.
 */
export function usePresence<K, V>(key: K, value: V) {
  const last = useRef<Exit<K, V>>({ key, value });
  const mounted = useRef(false);
  const [exits, setExits] = useState<Exit<K, V>[]>([]);

  useLayoutEffect(() => {
    const prev = last.current;
    if (prev.key !== key) setExits((list) => [...list.filter((x) => x.key !== prev.key && x.key !== key), prev]);
    last.current = { key, value };
  });
  useEffect(() => {
    mounted.current = true;
  }, []);

  const drop = useCallback((k: K) => setExits((list) => list.filter((x) => x.key !== k)), []);
  return { exits: exits.filter((x) => x.key !== key), drop, appear: mounted.current };
}
