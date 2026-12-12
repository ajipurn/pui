"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import { motion } from "motion/react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { motionTokens } from "../lib/motion-tokens";
import { overlayScrollbars } from "../lib/overlay-scrollbars";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { usePuiPortalProps } from "../theme/theme";
import "../lib/pui-foundation.css";
import s from "./dropdown-menu.module.css";

interface Row {
  label: string;
  description?: ReactNode;
  icon?: ReactNode;
  accessory?: ReactNode;
  disabled?: boolean;
}
interface Divided { separatorBefore?: boolean }
export interface DropdownItem extends Row, Divided {
  type?: "item";
  onSelect?: () => void;
  destructive?: boolean;
  current?: boolean;
}
export interface DropdownCheckboxItem extends Row, Divided {
  type: "checkbox";
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}
export interface DropdownRadioOption extends Row { value: string }
export interface DropdownRadioGroup extends Divided {
  type: "radio";
  label?: string;
  options: readonly DropdownRadioOption[];
  value: string;
  onValueChange: (value: string) => void;
}
export interface DropdownLabel extends Divided {
  type: "label";
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}
export interface DropdownSubmenu extends Row, Divided {
  type: "submenu";
  items: DropdownEntry[];
}
export type DropdownEntry = DropdownItem | DropdownCheckboxItem | DropdownRadioGroup | DropdownLabel | DropdownSubmenu;
export type DropdownMenuProps = {
  items: DropdownEntry[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "left" | "right" | "bottom" | "top";
  align?: "start" | "center" | "end";
  modal?: boolean;
  contentClassName?: string;
  dir?: "ltr" | "rtl";
} & ({ trigger: ReactElement; label?: never; icon?: never } | { label: string; icon?: ReactNode; trigger?: never });

function Caption({ row, children }: { row: Row | DropdownLabel; children?: ReactNode }) {
  return (
    <>
      {row.icon != null && <span aria-hidden className={s.icon}>{row.icon}</span>}
      <span className={s.copy}>
        <span>{row.label}</span>
        {row.description != null && <span className={s.detail}>{row.description}</span>}
      </span>
      {"accessory" in row && row.accessory != null && <span className={s.end}>{row.accessory}</span>}
      {children}
    </>
  );
}

const check = <Check size="1.05em" aria-hidden className={s.checked} />;
type Defer = (action: () => void) => void;
const attributes = (row: Row, order: number) => ({
  className: s.row, disabled: row.disabled, textValue: row.label, "data-slot": "menu-item", style: { "--i": order } as CSSProperties,
});

function Branch({ entry, order, defer }: { entry: DropdownSubmenu; order: number; defer: Defer }) {
  const anchor = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(4);
  const portal = usePuiPortalProps();
  return (
    <Menu.Sub onOpenChange={(open) => {
      if (!open || !anchor.current) return;
      const rect = anchor.current.getBoundingClientRect();
      // On narrow screens let the submenu cover part of its parent.
      setOffset(Math.max(rect.left, window.innerWidth - rect.right) < 216 ? -rect.width + 12 : 4);
    }}>
      <Menu.SubTrigger ref={anchor} {...attributes(entry, order)}>
        <Caption row={entry}><ChevronRight className={s.arrow} size="1.05em" aria-hidden /></Caption>
      </Menu.SubTrigger>
      <Menu.Portal>
        <Menu.SubContent {...portal} data-slot="submenu" className={s.popup} sideOffset={offset}
          alignOffset={-5} collisionPadding={8} loop>
          <div ref={overlayScrollbars} className={s.viewport}><List items={entry.items} defer={defer} /></div>
        </Menu.SubContent>
      </Menu.Portal>
    </Menu.Sub>
  );
}

function Entry({ entry, order, defer }: { entry: DropdownEntry; order: number; defer: Defer }) {
  switch (entry.type) {
    case "label":
      return <Menu.Label className={s.label}><Caption row={entry} /></Menu.Label>;
    case "checkbox":
      return (
        <Menu.CheckboxItem {...attributes(entry, order)} checked={entry.checked} onSelect={(event) => event.preventDefault()}
          onCheckedChange={entry.onCheckedChange}>
          <Caption row={entry}>{entry.checked && check}</Caption>
        </Menu.CheckboxItem>
      );
    case "radio":
      return (
        <Menu.RadioGroup value={entry.value} aria-label={entry.label}
          onValueChange={(value) => defer(() => entry.onValueChange(value))}>
          {entry.label && <Menu.Label className={s.label}>{entry.label}</Menu.Label>}
          {entry.options.map((choice, index) => (
            <Menu.RadioItem key={choice.value} {...attributes(choice, order + index)} value={choice.value}>
              <Caption row={choice}>{choice.value === entry.value && check}</Caption>
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      );
    case "submenu":
      return <Branch entry={entry} order={order} defer={defer} />;
    default:
      return (
        <Menu.Item {...attributes(entry, order)} data-danger={entry.destructive || undefined} aria-current={entry.current || undefined}
          onSelect={() => { if (entry.onSelect) defer(entry.onSelect); }}>
          <Caption row={entry}>{entry.current && check}</Caption>
        </Menu.Item>
      );
  }
}

type Glide = { top: number; height: number; danger: boolean; glide: boolean };

/**
 * The entries over one highlight that glides to whichever row Radix focuses. It glides when the pointer moves it and jumps
 * for the keyboard, and a short grace keeps it gliding across separators instead of blinking out.
 */
function List({ items, defer }: { items: DropdownEntry[]; defer: Defer }) {
  const reduced = useReducedMotion();
  const [box, setBox] = useState<Glide | null>(null);
  const pointer = useRef(false);
  const grace = useRef(0);
  useEffect(() => () => window.clearTimeout(grace.current), []);
  // Submenus render through a portal, so their events reach this list through React but not through the DOM.
  const row = (list: HTMLElement, node: EventTarget | null) =>
    node instanceof HTMLElement && list.contains(node) ? node.closest<HTMLElement>('[data-slot="menu-item"]') : null;
  return (
    <div className={s.list} onPointerMoveCapture={() => { pointer.current = true; }}
      onKeyDownCapture={() => { pointer.current = false; }}
      onFocus={(event) => {
        const item = row(event.currentTarget, event.target);
        if (!item) return;
        window.clearTimeout(grace.current);
        const next = { top: item.offsetTop, height: item.offsetHeight, danger: item.hasAttribute("data-danger") };
        setBox((current) => ({ ...next, glide: pointer.current && current !== null }));
      }}
      onBlur={(event) => {
        if (!row(event.currentTarget, event.target) || row(event.currentTarget, event.relatedTarget)) return;
        window.clearTimeout(grace.current);
        grace.current = window.setTimeout(() => setBox(null), pointer.current ? 70 : 0);
      }}>
      <motion.span aria-hidden className={s.highlight} data-tone={box?.danger ? "danger" : undefined} initial={false}
        animate={box ? { y: box.top, height: box.height, opacity: 1 } : { opacity: 0 }}
        transition={{
          default: box?.glide && !reduced ? motionTokens.spring.morph : { duration: 0 },
          opacity: { duration: reduced ? 0 : motionTokens.duration.instant },
        }} />
      {items.map((entry, index) => (
        <Fragment key={index}>
          {index > 0 && entry.separatorBefore && <Menu.Separator className={s.line} />}
          <Entry entry={entry} order={index} defer={defer} />
        </Fragment>
      ))}
    </div>
  );
}

export function DropdownMenu({
  items, label, icon, trigger, contentClassName, side = "bottom", align = "end", ...root
}: DropdownMenuProps) {
  const portal = usePuiPortalProps();
  const pending = useRef<(() => void) | null>(null);
  return (
    <Menu.Root {...root}>
      <Menu.Trigger asChild>
        {trigger ?? (
          <button type="button" className={s.trigger}>
            {icon != null && <span aria-hidden className={s.triggerIcon}>{icon}</span>}
            <span className={s.triggerLabel}>{label}</span>
            <ChevronDown size={15} strokeWidth={1.8} aria-hidden className={s.chevron} />
          </button>
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content {...portal} className={[s.popup, contentClassName].filter(Boolean).join(" ")}
          data-slot="menu" side={side} align={align} sideOffset={6} collisionPadding={8} loop
          onCloseAutoFocus={() => {
            // Radix restores focus synchronously after this callback. Dialogs can then capture it.
            const action = pending.current;
            pending.current = null;
            if (action) queueMicrotask(action);
          }}>
          <div ref={overlayScrollbars} className={s.viewport}>
            <List items={items} defer={(action) => { pending.current = action; }} />
          </div>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
export default DropdownMenu;
