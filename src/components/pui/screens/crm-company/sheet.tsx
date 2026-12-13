// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the sheet and its drawer adapter in one file, trimmed to what this page uses; it covers its `container` (the screen), not the viewport;
// opening focuses the first control, and it moves on UI SDK's springs (see sheet.module.css), as the preview does.
"use client";

import { usePuiPortalProps } from "../../theme/theme";
import * as React from "react";
import { Drawer as Base } from "@base-ui/react/drawer";
import s from "./sheet.module.css";

type Side = "left" | "right";
type Container = HTMLElement | null;

const Ctx = React.createContext<{ present: boolean; container: Container; side: Side }>({ present: false, container: null, side: "right" });

// Base UI's root runs controlled so the backdrop and content know when it's mounted (open, or animating out).
function usePresence<D extends { isCanceled: boolean }>(open: boolean | undefined, onOpenChange?: (open: boolean, details: D) => void) {
  const [own, setOwn] = React.useState(false);
  const current = open ?? own;
  const [present, setPresent] = React.useState(current);
  if (current && !present) setPresent(true);
  return {
    open: current,
    present,
    onOpenChange(next: boolean, details: D) {
      onOpenChange?.(next, details);
      if (!details.isCanceled) setOwn(next);
    },
    onOpenChangeComplete(next: boolean) {
      if (!next) setPresent(false);
    },
  };
}

type SheetProps = Omit<Base.Root.Props, "swipeDirection"> & {
  /** The edge it slides in from. */
  side?: Side;
  /** The element the sheet and its backdrop cover; it needs `position: relative`. */
  container: Container;
};

// A sheet on the primitive's drawer: focus trap, Escape, swipe-to-close and scroll lock come built in.
function Sheet({ side = "right", container, open, onOpenChange, ...props }: SheetProps) {
  const state = usePresence(open, onOpenChange);
  return (
    <Ctx.Provider value={{ present: state.present, container, side }}>
      <Base.Root swipeDirection={side} {...props} open={state.open} onOpenChange={state.onOpenChange} onOpenChangeComplete={state.onOpenChangeComplete} />
    </Ctx.Provider>
  );
}

const join = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

// The backdrop mounts only while the sheet does; the content sits in a viewport that lays it against its edge.
// A swipe moves the content by Base UI's own inline transform, and its release speed sets the exit's length.
// UI SDK focuses the sheet's first control on open; Base UI's drawer focuses the popup unless told otherwise.
function SheetContent({ className, initialFocus = true, ...props }: Base.Popup.Props & { className?: string }) {
  const portal = usePuiPortalProps();
  const { present, container, side } = React.useContext(Ctx);
  if (!present) return null;
  return (
    <>
      <span className={s.layer} data-side={side}>
        <Base.Backdrop data-slot="drawer-backdrop" className={s.backdrop} />
      </span>
      <Base.Portal {...portal} container={container}>
        <Base.Viewport data-slot="drawer-viewport" data-side={side} className={s.viewport}>
          <Base.Popup data-slot="drawer-content" data-side={side} initialFocus={initialFocus} className={join(s.popup, className)} {...props} />
        </Base.Viewport>
      </Base.Portal>
    </>
  );
}

function SheetTitle({ className, ...props }: Base.Title.Props & { className?: string }) {
  return <Base.Title data-slot="drawer-title" className={join(s.title, className)} {...props} />;
}

export { Sheet, SheetContent, SheetTitle };
