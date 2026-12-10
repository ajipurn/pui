// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: like UI SDK's, the tooltip stays mounted with `role="tooltip"`, and the trigger is described by it.
"use client";

import * as React from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";

type Side = "top" | "bottom" | "left" | "right" | "start" | "end";
type Container = Base.Portal.Props["container"];

const Ctx = React.createContext<{ id?: string; container?: Container; delay?: number; closeDelay?: number }>({});

// UI SDK lifts its popups into the top layer without moving them, so they keep inheriting the page's CSS
// (theme and block variables, font and radius). Base UI has to portal: portaling into this span, rendered in
// place, keeps that inheritance, and its z-index lifts the tooltip above the page.
function InPlace({ children }: { children: (container: HTMLElement | null | undefined) => React.ReactNode }) {
  const [host, setHost] = React.useState<HTMLElement | null>(null);
  // Inside a positioned Base UI popup (it has `data-align`), nest as Base UI does, into that popup's portal
  // (`undefined`): in place it would sit under the positioner's transform, and an `overflow-hidden` popup
  // would clip it. Inside a dialog or drawer, which have no transform at rest, it stays in place.
  const nested = !!host?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return (
    <>
      <span ref={setHost} style={{ position: "fixed", zIndex: 50 }} />
      {children(nested ? undefined : host)}
    </>
  );
}

type TooltipProps = Base.Root.Props & {
  container?: Container;
  // UI SDK sets the delays on the root; Base UI reads them from the trigger.
  delay?: number;
  closeDelay?: number;
};

// The content stays mounted (hidden while closed), so the trigger is always described by it, as in UI SDK.
function Tooltip({ container, delay, closeDelay, ...props }: TooltipProps) {
  const id = React.useId();
  return (
    <Ctx.Provider value={{ id, container, delay, closeDelay }}>
      <Base.Root {...props} />
    </Ctx.Provider>
  );
}

function TooltipTrigger(props: Base.Trigger.Props) {
  const { id, delay, closeDelay } = React.useContext(Ctx);
  return <Base.Trigger data-slot="tooltip-trigger" aria-describedby={id} delay={delay} closeDelay={closeDelay} {...props} />;
}

type TooltipContentProps = Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "sideOffset" | "alignOffset" | "collisionPadding" | "arrowPadding" | "anchor"> & {
    side?: Side;
    container?: Container;
  };

// UI SDK's defaults: above, centered, 4px off the trigger, 8px from the viewport edges.
function TooltipContent({ side = "top", align = "center", sideOffset = 4, alignOffset, collisionPadding = 8, arrowPadding, anchor, container, ...props }: TooltipContentProps) {
  const ctx = React.useContext(Ctx);
  const target = container ?? ctx.container;
  return (
    <InPlace>
      {(host) => (
        <Base.Portal container={target ?? host} keepMounted>
          <Base.Positioner
            side={side === "start" ? "inline-start" : side === "end" ? "inline-end" : side}
            align={align}
            sideOffset={sideOffset}
            alignOffset={alignOffset}
            collisionPadding={collisionPadding}
            arrowPadding={arrowPadding}
            anchor={anchor}
            // Fixed, so an `overflow` ancestor between the content and the page (a scrolling sidebar) doesn't clip it.
            positionMethod="fixed"
            style={{ zIndex: 50 }}
          >
            <Base.Popup data-slot="tooltip-content" id={ctx.id} role="tooltip" {...props} />
          </Base.Positioner>
        </Base.Portal>
      )}
    </InPlace>
  );
}

export { Tooltip, TooltipContent, TooltipTrigger };
