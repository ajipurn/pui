import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { prefersReducedMotion } from "../../lib/use-reduced-motion";
import { EASE, SPRING, SPRING_MS, enter } from "./motion";
import styles from "./import-wizard.module.css";

const STEP = { duration: 450, easing: EASE };
const SHIFT = 28;

interface Leaving {
  key: string;
  node: ReactNode;
  dir: number;
}

/**
 * Shows one step at a time. A new step slides and un-blurs in from the direction of travel while the old
 * one leaves the other way, lifted out of flow; the card springs to the new step's height.
 */
export function StepViewport({ stepKey, dir, children }: { stepKey: string; dir: number; children: ReactNode }) {
  const [shown, setShown] = useState(stepKey);
  const [leaving, setLeaving] = useState<Leaving[]>([]);
  const snapshot = useRef(children);
  if (shown !== stepKey) {
    setLeaving((l) => [...l.filter((p) => p.key !== stepKey), { key: shown, node: snapshot.current, dir }]);
    setShown(stepKey);
  } else snapshot.current = children;

  const viewport = useRef<HTMLDivElement>(null);
  const current = useRef<HTMLDivElement>(null);
  const resize = useRef<Animation | null>(null);
  const measured = useRef(false);

  useLayoutEffect(() => {
    const v = viewport.current;
    const pane = current.current;
    if (!v || !pane) return;
    const fit = () => {
      const h = Math.round(pane.getBoundingClientRect().height);
      const from = v.getBoundingClientRect().height;
      resize.current?.cancel();
      v.style.height = `${h}px`;
      if (!measured.current || prefersReducedMotion() || Math.abs(from - h) < 1) {
        measured.current = true;
        return;
      }
      resize.current = v.animate([{ height: `${from}px` }, { height: `${h}px` }], { duration: SPRING_MS, easing: SPRING });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(pane);
    return () => ro.disconnect();
  }, [shown]);

  return (
    <div ref={viewport} className={styles.viewport}>
      <div className={styles.body}>
        {leaving.map((p) => (
          <Pane key={p.key} dir={p.dir} leaving onGone={() => setLeaving((l) => l.filter((q) => q.key !== p.key))}>
            {p.node}
          </Pane>
        ))}
        <Pane key={shown} dir={dir} paneRef={current} animateIn={leaving.length > 0}>
          {children}
        </Pane>
      </div>
    </div>
  );
}

function Pane({
  dir,
  leaving = false,
  animateIn = false,
  paneRef,
  onGone,
  children,
}: {
  dir: number;
  leaving?: boolean;
  animateIn?: boolean;
  paneRef?: RefObject<HTMLDivElement | null>;
  onGone?: () => void;
  children: ReactNode;
}) {
  const own = useRef<HTMLDivElement>(null);
  const el = paneRef ?? own;
  const [fromAnimate] = useState(animateIn);
  useLayoutEffect(() => {
    if (fromAnimate) enter(el.current, { opacity: 0, filter: "blur(4px)", transform: `translateX(${SHIFT * dir}px)` }, STEP);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const node = el.current;
    if (!leaving || !node) return;
    if (prefersReducedMotion()) {
      onGone?.();
      return;
    }
    const a = node.animate([{ opacity: 0, filter: "blur(4px)", transform: `translateX(${-SHIFT * dir}px)` }], { ...STEP, fill: "forwards" });
    a.finished.then(() => onGone?.(), () => {});
    return () => a.cancel();
  }, [leaving]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={el} className={leaving ? styles.leaving : undefined} inert={leaving || undefined}>
      {children}
    </div>
  );
}
