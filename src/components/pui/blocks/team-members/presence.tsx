import { useEffect, useLayoutEffect, useReducer, useRef, type HTMLAttributes, type ReactNode } from "react";
import { EASE_OUT, ENTER, SPRING } from "./motion";

interface Entry<T> {
  key: string;
  item: T;
  leaving: boolean;
}

/**
 * Keeps removed items in the list, at the place they left, until their exit finishes. Returns the entries to
 * render and the callback a row calls once its exit is done.
 */
export function usePresence<T>(items: T[], keyOf: (item: T) => string) {
  const last = useRef<Entry<T>[]>([]);
  const gone = useRef(new Set<string>());
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const next: Entry<T>[] = items.map((item) => ({ key: keyOf(item), item, leaving: false }));
  const keys = new Set(next.map((e) => e.key));
  for (const key of keys) gone.current.delete(key);
  last.current.forEach((entry, at) => {
    if (keys.has(entry.key) || gone.current.has(entry.key)) return;
    let anchor = -1;
    for (let j = at - 1; j >= 0 && anchor < 0; j--) anchor = next.findIndex((e) => e.key === last.current[j].key);
    next.splice(anchor + 1, 0, { ...entry, leaving: true });
    keys.add(entry.key);
  });
  useLayoutEffect(() => {
    last.current = next;
  });
  const finish = (key: string) => {
    gone.current.add(key);
    rerender();
  };
  return [next, finish] as const;
}

/** True after the first commit, so rows that render with the list do not play an entrance. */
export function useMounted() {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  return mounted;
}

interface PresenceRowProps extends HTMLAttributes<HTMLLIElement> {
  leaving: boolean;
  appear: boolean;
  reduced: boolean;
  onGone: () => void;
  children: ReactNode;
}

/**
 * A list row that grows open from nothing when it arrives and folds shut when it leaves: the height rides the
 * spring while the row fades quickly, so neighbours glide rather than jump. A leaving row is inert.
 */
export function PresenceRow({ leaving, appear, reduced, onGone, children, ...rest }: PresenceRowProps) {
  const li = useRef<HTMLLIElement>(null);
  const anims = useRef<Animation[]>([]);
  const onGoneRef = useRef(onGone);
  onGoneRef.current = onGone;

  const stop = () => {
    for (const a of anims.current) a.cancel();
    anims.current = [];
  };

  useLayoutEffect(() => {
    const el = li.current;
    if (!el || !appear || reduced) return;
    const h = el.offsetHeight;
    anims.current = [
      el.animate([{ height: "0px" }, { height: `${h}px` }], ENTER),
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: EASE_OUT }),
    ];
    // Cancelling on cleanup lets StrictMode's second mount measure the real height, not the animated zero.
    return stop;
    // The entrance plays once, on mount.
  }, []);

  const exiting = useRef(false);
  useLayoutEffect(() => {
    const el = li.current;
    if (!el || leaving === exiting.current) return;
    exiting.current = leaving;
    if (leaving && reduced) {
      onGoneRef.current();
      return;
    }
    // Leaving folds the row shut from where it stands; coming back before that finishes grows it open again.
    const from = el.getBoundingClientRect().height;
    const opacity = getComputedStyle(el).opacity;
    stop();
    if (!leaving) {
      const h = el.offsetHeight;
      anims.current = [
        el.animate([{ height: `${from}px` }, { height: `${h}px` }], SPRING),
        el.animate([{ opacity }, { opacity: 1 }], { duration: 160, easing: EASE_OUT }),
      ];
      return;
    }
    const height = el.animate([{ height: `${from}px` }, { height: "0px" }], { ...SPRING, fill: "forwards" });
    anims.current = [height, el.animate([{ opacity }, { opacity: 0 }], { duration: 130, easing: EASE_OUT, fill: "forwards" })];
    height.onfinish = () => onGoneRef.current();
  }, [leaving, reduced]);

  // Content that changes height in place (a confirmation that wraps, a narrower block) morphs instead of jumping.
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  useLayoutEffect(() => {
    const el = li.current;
    const inner = el?.firstElementChild;
    if (!el || !inner) return;
    let height = inner.getBoundingClientRect().height;
    let morph: Animation | null = null;
    const ro = new ResizeObserver(() => {
      const next = inner.getBoundingClientRect().height;
      if (Math.abs(next - height) < 0.5) return;
      const from = morph?.playState === "running" ? el.getBoundingClientRect().height : height;
      height = next;
      morph?.cancel();
      morph = null;
      const busy = exiting.current || anims.current.some((a) => a.playState === "running");
      if (reducedRef.current || busy) return;
      morph = el.animate([{ height: `${from}px` }, { height: `${next}px` }], SPRING);
    });
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <li ref={li} inert={leaving || undefined} aria-hidden={leaving || undefined} {...rest}>
      {children}
    </li>
  );
}
