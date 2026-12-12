"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { Fragment, useRef, useState, type ReactElement, type ReactNode } from "react";
import { Button } from "../button/button";
import { overlayScrollbars } from "../lib/overlay-scrollbars";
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
const attributes = (row: Row) => ({ className: s.row, disabled: row.disabled, textValue: row.label, "data-slot": "menu-item" });

function Branch({ entry, defer }: { entry: DropdownSubmenu; defer: Defer }) {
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
      <Menu.SubTrigger ref={anchor} {...attributes(entry)}>
        <Caption row={entry}><ChevronRight className={s.arrow} size="1.05em" aria-hidden /></Caption>
      </Menu.SubTrigger>
      <Menu.Portal>
        <Menu.SubContent {...portal} data-slot="submenu" className={s.popup} sideOffset={offset}
          alignOffset={-4} collisionPadding={8} loop>
          <div ref={overlayScrollbars} className={s.viewport}><Entries items={entry.items} defer={defer} /></div>
        </Menu.SubContent>
      </Menu.Portal>
    </Menu.Sub>
  );
}

function Entry({ entry, defer }: { entry: DropdownEntry; defer: Defer }) {
  switch (entry.type) {
    case "label":
      return <Menu.Label className={s.label}><Caption row={entry} /></Menu.Label>;
    case "checkbox":
      return (
        <Menu.CheckboxItem {...attributes(entry)} checked={entry.checked} onSelect={(event) => event.preventDefault()}
          onCheckedChange={entry.onCheckedChange}>
          <Caption row={entry}>{entry.checked && check}</Caption>
        </Menu.CheckboxItem>
      );
    case "radio":
      return (
        <Menu.RadioGroup value={entry.value} aria-label={entry.label}
          onValueChange={(value) => defer(() => entry.onValueChange(value))}>
          {entry.label && <Menu.Label className={s.label}>{entry.label}</Menu.Label>}
          {entry.options.map((choice) => (
            <Menu.RadioItem key={choice.value} {...attributes(choice)} value={choice.value}>
              <Caption row={choice}>{choice.value === entry.value && check}</Caption>
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      );
    case "submenu":
      return <Branch entry={entry} defer={defer} />;
    default:
      return (
        <Menu.Item {...attributes(entry)} data-danger={entry.destructive || undefined} aria-current={entry.current || undefined}
          onSelect={() => { if (entry.onSelect) defer(entry.onSelect); }}>
          <Caption row={entry}>{entry.current && check}</Caption>
        </Menu.Item>
      );
  }
}

function Entries({ items, defer }: { items: DropdownEntry[]; defer: Defer }) {
  return items.map((entry, index) => (
    <Fragment key={index}>
      {index > 0 && entry.separatorBefore && <Menu.Separator className={s.line} />}
      <Entry entry={entry} defer={defer} />
    </Fragment>
  ));
}

export function DropdownMenu({
  items, label, icon, trigger, contentClassName, side = "bottom", align = "end", ...root
}: DropdownMenuProps) {
  const portal = usePuiPortalProps();
  const pending = useRef<(() => void) | null>(null);
  return (
    <Menu.Root {...root}>
      <Menu.Trigger asChild>
        {trigger ?? <Button variant="secondary">{icon}{label}<ChevronDown size="1em" aria-hidden /></Button>}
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
            <Entries items={items} defer={(action) => { pending.current = action; }} />
          </div>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
export default DropdownMenu;
