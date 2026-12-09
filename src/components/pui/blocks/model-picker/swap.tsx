import { useLayoutEffect, useReducer, useRef, type ReactNode } from "react";
import { EASE } from "./motion";

type Phase = "enter" | "idle" | "exit";

interface Layer {
  id: string;
  node: ReactNode;
  phase: Phase;
  /** Set once the layer's animation has started, so a re-render never restarts it. */
  started: boolean;
}

interface SwapProps {
  /** Content identity: a new id crossfades the old content out and the new one in. */
  id: string;
  children: ReactNode;
  as?: "span" | "p";
  className?: string;
  /** Where the entering content starts, e.g. "translateY(3px)". */
  from: string;
  reduced: boolean;
}

/**
 * Crossfades content in place. The outgoing layer stays mounted (marked data-phase="exit" so CSS can
 * take it out of flow or stack it) while it fades in 100 ms; the incoming one fades in over 150 ms
 * and settles from `from`. Layers with no content render nothing.
 */
export function Swap({ id, children, as: Tag = "span", className, from, reduced }: SwapProps) {
  const layers = useRef<Layer[]>([{ id, node: children, phase: "idle", started: true }]);
  const els = useRef(new Map<string, HTMLElement>());
  const [, rerender] = useReducer((n: number) => n + 1, 0);

  const top = layers.current[layers.current.length - 1];
  if (top.id !== id) {
    const leaving = layers.current
      .filter((l) => l.id !== id && l.node != null)
      .map((l) => (l.phase === "exit" ? l : { ...l, phase: "exit" as const, started: false }));
    layers.current = reduced ? [{ id, node: children, phase: "idle", started: true }] : [...leaving, { id, node: children, phase: "enter", started: false }];
  } else {
    top.node = children;
  }

  useLayoutEffect(() => {
    for (const layer of layers.current) {
      const el = els.current.get(layer.id);
      if (layer.started || !el) continue;
      layer.started = true;
      const opacity = getComputedStyle(el).opacity;
      for (const a of el.getAnimations()) a.cancel();
      if (layer.phase === "enter") {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: EASE });
        el.animate([{ transform: from }, { transform: "none" }], { duration: 180, easing: EASE });
        layer.phase = "idle";
      } else if (layer.phase === "exit") {
        el.animate([{ opacity }, { opacity: 0 }], { duration: 100, easing: EASE, fill: "forwards" }).onfinish = () => {
          layers.current = layers.current.filter((l) => l !== layer);
          rerender();
        };
      }
    }
  });

  return (
    <>
      {layers.current.map((layer, k) => {
        const current = k === layers.current.length - 1;
        const node = current ? children : layer.node;
        if (node == null) return null;
        return (
          <Tag
            key={layer.id}
            ref={(el: HTMLElement | null) => void (el ? els.current.set(layer.id, el) : els.current.delete(layer.id))}
            className={className}
            data-phase={current ? undefined : "exit"}
            aria-hidden={current ? undefined : true}
          >
            {node}
          </Tag>
        );
      })}
    </>
  );
}
