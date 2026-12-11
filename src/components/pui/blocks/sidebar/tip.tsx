import { cloneElement, type FocusEvent, type PointerEvent, type ReactElement } from "react";
import { Tooltip } from "../../tooltip/tooltip";

type Trigger = ReactElement<{
  onPointerMove?: (event: PointerEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
}>;

interface TipProps {
  label: string;
  /** Only opens while true, so a full-width row whose label is visible skips its tooltip. */
  enabled?: boolean;
  side?: "top" | "right" | "bottom" | "left";
  children: Trigger;
}

/**
 * pui's Tooltip with an off switch. The tooltip stays mounted either way, so the trigger keeps its focus
 * when the switch flips; while off, the trigger's pointer and focus events are marked handled, and the
 * tooltip, which skips handled events, stays shut.
 */
export function Tip({ label, enabled = true, side = "right", children }: TipProps) {
  const { onPointerMove, onFocus } = children.props;
  const trigger = enabled
    ? children
    : cloneElement(children, {
        onPointerMove: (event: PointerEvent<HTMLElement>) => {
          onPointerMove?.(event);
          event.preventDefault();
        },
        onFocus: (event: FocusEvent<HTMLElement>) => {
          onFocus?.(event);
          event.preventDefault();
        },
      });
  return (
    <Tooltip content={label} side={side}>
      {trigger}
    </Tooltip>
  );
}
