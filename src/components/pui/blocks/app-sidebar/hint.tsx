import { usePuiPortalProps } from "../../theme/theme";
import { Menu } from "@base-ui/react/menu";
import { Tooltip } from "@base-ui/react/tooltip";
import { useId, type ReactElement } from "react";
import p from "./popup.module.css";
import theme from "./theme.module.css";

/**
 * A label to the right of its trigger that opens at once on hover or keyboard focus. As in Panelo, the trigger is also
 * described by the label, through a hidden copy, since Base UI only mounts the popup while it is open.
 */
export function Hint({ label, children }: { label: string; children: ReactElement }) {
  const portal = usePuiPortalProps();
  const id = useId();
  return (
    <Tooltip.Root>
      <Tooltip.Trigger delay={0} render={children} aria-describedby={id} />
      <span id={id} hidden>
        {label}
      </span>
      <Tooltip.Portal {...portal}>
        <Tooltip.Positioner side="right" sideOffset={4} className={p.positioner}>
          <Tooltip.Popup role="tooltip" className={`${theme.theme} ${p.tooltip}`}>
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export type DropdownEntry = { label: string; onSelect?: () => void } | "separator";

interface DropdownProps {
  /** The button that opens the menu. */
  trigger: ReactElement;
  /** Shown beside the trigger while the menu is closed. */
  hint?: string;
  entries: readonly DropdownEntry[];
  side: "bottom" | "right";
  align: "start" | "end";
  width: number;
}

/** A small menu of plain items, opened from `trigger`. */
export function Dropdown({ trigger, hint, entries, side, align, width }: DropdownProps) {
  const portal = usePuiPortalProps();
  const opener = <Menu.Trigger render={trigger} />;
  return (
    <Menu.Root>
      {hint ? <Hint label={hint}>{opener}</Hint> : opener}
      <Menu.Portal {...portal}>
        <Menu.Positioner side={side} align={align} sideOffset={4} className={p.positioner}>
          <Menu.Popup className={`${theme.theme} ${p.menu}`} style={{ width }}>
            {entries.map((entry, i) =>
              entry === "separator" ? (
                <Menu.Separator key={i} className={p.separator} />
              ) : (
                <Menu.Item key={i} className={p.item} onClick={entry.onSelect}>
                  {entry.label}
                </Menu.Item>
              ),
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
