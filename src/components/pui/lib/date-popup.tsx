"use client";

import { useRef, type ReactNode } from "react";
import { DismissableLayer } from "@radix-ui/react-dismissable-layer";
import { Popover } from "@base-ui/react/popover";
import { usePuiPortalProps } from "../theme/theme";
import s from "./date-popup.module.css";

export function DatePopup({ label, children, boundary, container, className }: {
  label: string; children: ReactNode; boundary?: HTMLElement | null; container?: HTMLElement | null; className?: string;
}) {
  const portal = usePuiPortalProps();
  const panel = useRef<HTMLDivElement>(null);
  return (
    <Popover.Portal container={container ?? undefined} style={{ display: "contents" }}>
      <Popover.Positioner className={s.position} sideOffset={6} align="start" positionMethod="fixed"
        collisionBoundary={boundary ?? undefined} collisionPadding={8}>
        {/* Register above any Radix modal so Escape reaches this popup first. */}
        <DismissableLayer asChild>
          <Popover.Popup {...portal} className={[s.panel, className].filter(Boolean).join(" ")} ref={panel}
            aria-label={label} data-slot="date-popup"
            initialFocus={() => panel.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]') ?? true}>
            {children}
          </Popover.Popup>
        </DismissableLayer>
      </Popover.Positioner>
    </Popover.Portal>
  );
}
