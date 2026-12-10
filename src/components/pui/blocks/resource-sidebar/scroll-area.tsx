// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the Base UI scroll-area adapter and the scroll-area primitive merged into one file and cut to the vertical, hover-revealed scrollbar the sidebar uses; `fade` takes a CSS colour instead of a Tailwind class, and the Tailwind classes are in scroll-area.module.css.
"use client";

import { useRef, type CSSProperties, type ReactNode, type UIEvent } from "react";
import { ScrollArea as Base } from "@base-ui/react/scroll-area";
import s from "./scroll-area.module.css";

/**
 * `fade` turns on the top-edge scroll fade: pass the enclosing surface's colour. Each layer ramps 0→1 over the first 24px of
 * scroll; opacity sits on the layers, never the overlay, so the backdrop blur keeps working. Under a sticky header, set
 * `--scroll-fade-top` on the root to its height so the fade starts below it.
 */
function ScrollArea({ className, fade, children }: { className?: string; fade?: string; children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const onScroll = fade ? (event: UIEvent<HTMLDivElement>) => overlay.current?.style.setProperty("--fade", String(Math.min(event.currentTarget.scrollTop / 24, 1))) : undefined;

  return (
    <Base.Root data-slot="scroll-area" className={className ? `${s.root} ${className}` : s.root}>
      <Base.Viewport data-slot="scroll-area-viewport" onScroll={onScroll} className={s.viewport}>
        {/* Base UI sets `min-width: fit-content`, which stops truncated rows (a sidebar's long names) from truncating. */}
        <Base.Content data-slot="scroll-area-content" style={{ minWidth: 0 }}>
          {children}
        </Base.Content>
      </Base.Viewport>
      {fade ? (
        <div ref={overlay} aria-hidden className={s.fade} style={{ "--fade-from": fade } as CSSProperties}>
          <div className={s.blurSoft} />
          <div className={s.blurStrong} />
          <div className={s.tint} />
        </div>
      ) : null}
      {/* `data-visible` while hovered or scrolling, which Base UI doesn't report on its own. */}
      <Base.Scrollbar
        data-slot="scroll-area-scrollbar"
        orientation="vertical"
        className={s.scrollbar}
        render={(props, state) => <div {...props} data-visible={state.hovering || state.scrolling ? "" : undefined} />}
      >
        <Base.Thumb data-slot="scroll-area-thumb" className={s.thumb} />
      </Base.Scrollbar>
    </Base.Root>
  );
}

export { ScrollArea };
