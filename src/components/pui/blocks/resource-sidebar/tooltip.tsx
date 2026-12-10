// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the Base UI tooltip adapter and the tooltip primitive merged into one file and cut to the parts the sidebar uses; it portals into the sidebar's popup layer instead of a span in place, and the Tailwind classes are in tooltip.module.css.
"use client";

import { useContext, type ReactElement, type ReactNode } from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { PopupLayer } from "./popup-layer";
import s from "./tooltip.module.css";

type Side = "top" | "bottom" | "left" | "right";

function Tooltip({ children }: { children: ReactNode }) {
  return <Base.Root>{children}</Base.Root>;
}

// The child becomes the trigger and keeps its own content. Tooltips open at once (no delay).
function TooltipTrigger({ children }: { children: ReactElement<{ children?: ReactNode }> }) {
  return (
    <Base.Trigger data-slot="tooltip-trigger" delay={0} render={children}>
      {children.props.children}
    </Base.Trigger>
  );
}

// Above by default, centered, 4px off the trigger, 8px from the viewport edges.
function TooltipContent({ side = "top", children }: { side?: Side; children: ReactNode }) {
  const layer = useContext(PopupLayer);
  return (
    <Base.Portal container={layer}>
      <Base.Positioner
        side={side}
        align="center"
        sideOffset={4}
        collisionPadding={8}
        // Fixed, so an `overflow` ancestor between the content and the page (a scrolling sidebar) doesn't clip it.
        positionMethod="fixed"
        style={{ zIndex: 50 }}
      >
        <Base.Popup data-slot="tooltip-content" className={s.content}>
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipTrigger };
