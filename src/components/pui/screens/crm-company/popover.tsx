// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: as in UI SDK, the trigger gets `data-open` / `data-closed` and names the popup (`aria-labelledby`); no `presentation` prop.
"use client";

import { usePuiPortalProps } from "../../theme/theme";
import * as React from "react";
import { Popover as Base } from "@base-ui/react/popover";

type Side = "top" | "bottom" | "left" | "right" | "start" | "end";
type Container = Base.Portal.Props["container"];

const Ctx = React.createContext<{ present: boolean; container?: Container; triggerId?: string }>({ present: false });

// Base UI's root runs controlled so the content knows when it's mounted (open, or animating out).
function usePresence<D extends { isCanceled: boolean }>(open: boolean | undefined, defaultOpen: boolean | undefined, onOpenChange?: (open: boolean, details: D) => void, onOpenChangeComplete?: (open: boolean) => void) {
  const [own, setOwn] = React.useState(defaultOpen ?? false);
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
      onOpenChangeComplete?.(next);
    },
  };
}

// UI SDK lifts its popups into the top layer without moving them, so they keep inheriting the page's CSS
// (theme and block variables, font and radius). Base UI has to portal: portaling into this span, rendered in
// place only while the popup is mounted, keeps that inheritance, and its z-index lifts the popup above the page.
function InPlace({ when, children }: { when: boolean; children: (container: HTMLElement | null | undefined) => React.ReactNode }) {
  const [host, setHost] = React.useState<HTMLElement | null>(null);
  // Inside a positioned Base UI popup (it has `data-align`), nest as Base UI does, into that popup's portal
  // (`undefined`): in place it would sit under the positioner's transform, and an `overflow-hidden` popup
  // would clip it. Inside a dialog or drawer, which have no transform at rest, it stays in place.
  const nested = !!host?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return (
    <>
      {when && <span ref={setHost} style={{ position: "fixed", zIndex: 50 }} />}
      {children(!when ? null : nested ? undefined : host)}
    </>
  );
}

type PopoverProps = Base.Root.Props & { container?: Container };

function Popover({ container, open, defaultOpen, onOpenChange, onOpenChangeComplete, ...props }: PopoverProps) {
  const state = usePresence(open, defaultOpen, onOpenChange, onOpenChangeComplete);
  const triggerId = React.useId();
  return (
    <Ctx.Provider value={{ present: state.present, container, triggerId }}>
      <Base.Root {...props} open={state.open} onOpenChange={state.onOpenChange} onOpenChangeComplete={state.onOpenChangeComplete} />
    </Ctx.Provider>
  );
}

// UI SDK marks the trigger `data-open` / `data-closed`; Base UI only sets `data-popup-open`. The page never passes `render`.
function PopoverTrigger(props: Omit<Base.Trigger.Props, "render">) {
  const { triggerId } = React.useContext(Ctx);
  return <Base.Trigger data-slot="popover-trigger" id={triggerId} render={(p, state) => <button {...p} data-open={state.open ? "" : undefined} data-closed={state.open ? undefined : ""} />} {...props} />;
}

type PopoverContentProps = Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "sideOffset" | "alignOffset" | "collisionPadding" | "arrowPadding" | "anchor"> & {
    side?: Side;
    container?: Container;
    keepMounted?: boolean;
  };

// UI SDK's defaults: bottom, centered, 4px off the trigger, 8px from the viewport edges.
function PopoverContent({ side = "bottom", align = "center", sideOffset = 4, alignOffset, collisionPadding = 8, arrowPadding, anchor, container, keepMounted, ...props }: PopoverContentProps) {
  const ctx = React.useContext(Ctx);
  const portal = usePuiPortalProps();
  const target = container ?? ctx.container;
  return (
    <InPlace when={!target && (ctx.present || !!keepMounted)}>
      {(host) => (
        <Base.Portal {...portal} container={target ?? host} keepMounted={keepMounted}>
          <Base.Positioner
            side={side === "start" ? "inline-start" : side === "end" ? "inline-end" : side}
            align={align}
            sideOffset={sideOffset}
            alignOffset={alignOffset}
            collisionPadding={collisionPadding}
            arrowPadding={arrowPadding}
            anchor={anchor}
            // Fixed, so an `overflow` ancestor between the content and the page doesn't clip it.
            positionMethod="fixed"
            style={{ zIndex: 50 }}
          >
            {/* UI SDK names the popup by its trigger, which wins over an `aria-label` on the content. */}
            <Base.Popup data-slot="popover-content" aria-labelledby={ctx.triggerId} {...props} />
          </Base.Positioner>
        </Base.Portal>
      )}
    </InPlace>
  );
}

export { Popover, PopoverContent, PopoverTrigger };
