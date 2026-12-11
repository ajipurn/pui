// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the stylesheet gives the trigger its surroundings' tracking and its own keyboard focus outline, and the portal menu Arc's body type.
// pui adds a custom trigger (any button-like element in place of label and icon), the side, align and modal props, and the current item.
// pui adds checkbox items, radio groups, group labels, submenus, two-line rows (description, accessory) and the open/defaultOpen/onOpenChange trio.
"use client";

import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, ReactElement, ReactNode, RefObject } from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./dropdown-menu.module.css";

export interface DropdownItem {
  /** pui: optional on a plain item; the other entry kinds name theirs. */
  type?: "item";
  label: string;
  /** pui: a muted second line under the label. The row grows to two lines and reads it as the item's description. */
  description?: ReactNode;
  /** pui: content at the row's end, before any check: a tag, a shortcut, a count. */
  accessory?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  /** The leading icon. In a two-line row it may be a larger mark, such as an avatar or a logo. */
  icon?: ReactNode;
  destructive?: boolean;
  separatorBefore?: boolean;
  /** pui: the item in effect, like the page you are on: it gets `aria-current` and a check at the end of the row. */
  current?: boolean;
}

/** pui: a `menuitemcheckbox` row with a check at its end when on. Toggling it keeps the menu open. */
export interface DropdownCheckboxItem {
  type: "checkbox";
  label: string;
  description?: ReactNode;
  accessory?: ReactNode;
  icon?: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  separatorBefore?: boolean;
}

/** pui: one option of a radio group. */
export interface DropdownRadioOption {
  value: string;
  label: string;
  description?: ReactNode;
  accessory?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

/** pui: a group of `menuitemradio` rows; the one whose value matches has a check at its end. Picking one closes the menu and
 *  then calls `onValueChange`, after focus is back on the trigger. */
export interface DropdownRadioGroup {
  type: "radio";
  /** A heading over the options, which also names the group. */
  label?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly DropdownRadioOption[];
  separatorBefore?: boolean;
}

/** pui: a heading row that is not an item: a group title, or a header with a mark and a second line (an account's name and email). */
export interface DropdownLabel {
  type: "label";
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  separatorBefore?: boolean;
}

/** pui: a row that opens another menu beside it, holding its own entries. */
export interface DropdownSubmenu {
  type: "submenu";
  label: string;
  description?: ReactNode;
  /** Content before the chevron, such as the submenu's current choice. */
  accessory?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  separatorBefore?: boolean;
  items: DropdownEntry[];
}

/** pui: any row of the menu. A plain object without `type` is an item. */
export type DropdownEntry =
  | DropdownItem
  | DropdownCheckboxItem
  | DropdownRadioGroup
  | DropdownLabel
  | DropdownSubmenu;

export type DropdownMenuProps = {
  items: DropdownEntry[];
  /** pui: the side of the trigger the menu opens on. Radix flips it when there is no room. */
  side?: "top" | "right" | "bottom" | "left";
  /** pui: how the menu lines up with the trigger along that side. */
  align?: "start" | "center" | "end";
  /** pui: `false` keeps the rest of the page live while the menu is open (hover, tooltips, scrolling, and a click outside lands as it closes the menu). */
  modal?: boolean;
  /** pui: whether the menu is open (controlled); pair it with `onOpenChange`. */
  open?: boolean;
  /** pui: whether the menu starts open (uncontrolled). */
  defaultOpen?: boolean;
  /** pui: called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
} & (
  | { label: string; icon?: ReactNode; trigger?: never }
  | {
      /** pui: your own trigger in place of Arc's labelled one: a Button, an IconButton, or any element that forwards its ref and props to a focusable DOM element. */
      trigger: ReactElement;
      label?: never;
      icon?: never;
    }
);

type Highlight = {
  top: number;
  height: number;
  danger: boolean;
  glide: boolean;
};

/** A new trigger label rises in while the old one leaves, and the trigger width springs to the measured text instead of snapping. */
function TriggerLabel({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const measure = useRef<HTMLSpanElement>(null);
  const measured = useRef<string | null>(null);
  const [size, setSize] = useState<{
    width: number | "auto";
    animate: boolean;
  }>({ width: "auto", animate: false });
  useLayoutEffect(() => {
    const node = measure.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const current = node.textContent;
      // Only a text change morphs; the first measure and font swaps settle instantly.
      const animate = measured.current !== null && measured.current !== current;
      measured.current = current;
      setSize({
        width: Math.ceil(
          entry.borderBoxSize?.[0]?.inlineSize ?? node.offsetWidth,
        ),
        animate,
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <motion.span
      className={styles.label}
      initial={false}
      animate={{ width: size.width }}
      transition={
        size.animate && !reduced ? motionTokens.spring.morph : { duration: 0 }
      }
    >
      <span ref={measure} className={styles.labelMeasure} aria-hidden="true">
        {text}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          className={styles.labelText}
          initial={
            reduced
              ? false
              : {
                  opacity: 0,
                  y: "0.3em",
                  filter: `blur(${motionTokens.blur.soft}px)`,
                }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0 } }
              : {
                  opacity: 0,
                  y: "-0.3em",
                  filter: `blur(${motionTokens.blur.subtle}px)`,
                  transition: {
                    duration: motionTokens.duration.fast,
                    ease: [...motionTokens.ease.standard],
                  },
                }
          }
          transition={{
            duration: motionTokens.duration.standard,
            ease: [...motionTokens.ease.enter],
          }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

/** One highlight per menu panel: it glides between items for the pointer and jumps for the keyboard. */
function useHighlight(pointer: RefObject<boolean>) {
  const [highlight, setHighlight] = useState<Highlight | null>(null);
  const clearTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(clearTimer.current), []);
  // Radix focuses the highlighted item (pointer or keyboard) and the content when the pointer leaves an item.
  function onFocus(event: FocusEvent<HTMLDivElement>) {
    // pui: a submenu's focus bubbles here through React's tree from its own portal; only this panel's rows move this highlight.
    if (
      event.target instanceof Node &&
      !event.currentTarget.contains(event.target)
    )
      return;
    const item =
      event.target instanceof HTMLElement
        ? event.target.closest<HTMLElement>('[role^="menuitem"]')
        : null;
    window.clearTimeout(clearTimer.current);
    if (!item) {
      // A short grace period keeps the highlight gliding across separators and item gaps.
      clearTimer.current = window.setTimeout(
        () => setHighlight(null),
        pointer.current ? 70 : 0,
      );
      return;
    }
    const next = {
      top: item.offsetTop,
      height: item.offsetHeight,
      danger: item.dataset.tone === "danger",
    };
    const glide = pointer.current;
    setHighlight((current) => ({ ...next, glide: glide && current !== null }));
  }
  function reset() {
    window.clearTimeout(clearTimer.current);
    setHighlight(null);
  }
  return { highlight, onFocus, reset };
}

function HighlightBar({
  highlight,
  reduced,
}: {
  highlight: Highlight | null;
  reduced: boolean | null;
}) {
  return (
    <motion.span
      className={styles.highlight}
      data-tone={highlight?.danger ? "danger" : undefined}
      aria-hidden="true"
      initial={false}
      animate={
        highlight
          ? { y: highlight.top, height: highlight.height, opacity: 1 }
          : { opacity: 0 }
      }
      transition={{
        default:
          highlight?.glide && !reduced
            ? motionTokens.spring.morph
            : { duration: 0 },
        opacity: {
          duration: reduced ? 0 : motionTokens.duration.instant,
        },
      }}
    />
  );
}

/** What every panel of one menu shares. */
interface MenuContext {
  /** The picked item's action, run after the menu closes and the trigger has focus again. */
  selected: RefObject<(() => void) | null>;
  /** True while the last input was the pointer. */
  pointer: RefObject<boolean>;
  reduced: boolean | null;
}

const check = (
  <Check
    className={styles.current}
    size={16}
    strokeWidth={1.75}
    aria-hidden="true"
  />
);

/** pui: the inside of a row. Without a description or accessory it is Arc's row: the icon, then the label as text. */
function RowBody({
  id,
  icon,
  label,
  description,
  accessory,
  end,
}: {
  id: string;
  icon?: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  accessory?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {description != null ? (
        <span className={styles.text}>
          <span id={`${id}-label`} className={styles.textLabel}>
            {label}
          </span>
          <span id={`${id}-description`} className={styles.description}>
            {description}
          </span>
        </span>
      ) : (
        label
      )}
      {accessory != null && (
        <span className={styles.accessory}>{accessory}</span>
      )}
      {end}
    </>
  );
}

/** Props every focusable row shares: Arc's item class and stagger index, and the pui two-line naming. */
function rowProps(
  id: string,
  index: number,
  row: { label: string; description?: ReactNode; disabled?: boolean },
) {
  const described = row.description != null;
  return {
    className: styles.item,
    style: { "--i": index } as CSSProperties,
    disabled: row.disabled,
    textValue: row.label,
    "data-described": described || undefined,
    "aria-labelledby": described ? `${id}-label` : undefined,
    "aria-describedby": described ? `${id}-description` : undefined,
  };
}

function Entries({
  entries,
  context,
  prefix,
}: {
  entries: DropdownEntry[];
  context: MenuContext;
  prefix: string;
}) {
  // The open stagger counts rows, so a group's options keep stepping after the rows before it.
  let row = 0;
  const rowIndex = () => row++;
  return entries.map((entry, index) => {
    const id = `${prefix}-${index}`;
    const separator = entry.separatorBefore && (
      <DropdownPrimitive.Separator className={styles.separator} />
    );
    if (entry.type === "label") {
      return (
        <Fragment key={index}>
          {separator}
          <DropdownPrimitive.Label
            className={styles.groupLabel}
            data-described={entry.description != null || undefined}
          >
            <RowBody
              id={id}
              icon={entry.icon}
              label={entry.label}
              description={entry.description}
            />
          </DropdownPrimitive.Label>
        </Fragment>
      );
    }
    if (entry.type === "checkbox") {
      return (
        <Fragment key={index}>
          {separator}
          <DropdownPrimitive.CheckboxItem
            {...rowProps(id, rowIndex(), entry)}
            checked={entry.checked}
            onCheckedChange={entry.onCheckedChange}
            // Toggling keeps the menu open, so several options can change in one visit.
            onSelect={(event) => event.preventDefault()}
          >
            <RowBody
              id={id}
              icon={entry.icon}
              label={entry.label}
              description={entry.description}
              accessory={entry.accessory}
              end={
                <DropdownPrimitive.ItemIndicator className={styles.indicator}>
                  {check}
                </DropdownPrimitive.ItemIndicator>
              }
            />
          </DropdownPrimitive.CheckboxItem>
        </Fragment>
      );
    }
    if (entry.type === "radio") {
      const group = entry;
      return (
        <Fragment key={index}>
          {separator}
          <DropdownPrimitive.RadioGroup
            value={group.value}
            aria-label={group.label}
          >
            {group.label && (
              <DropdownPrimitive.Label
                className={styles.groupLabel}
                aria-hidden="true"
              >
                {group.label}
              </DropdownPrimitive.Label>
            )}
            {group.options.map((option, k) => {
              const optionId = `${id}-${k}`;
              return (
                <DropdownPrimitive.RadioItem
                  key={option.value}
                  value={option.value}
                  {...rowProps(optionId, rowIndex(), option)}
                  onSelect={() => {
                    context.selected.current =
                      option.value === group.value
                        ? null
                        : () => group.onValueChange(option.value);
                  }}
                >
                  <RowBody
                    id={optionId}
                    icon={option.icon}
                    label={option.label}
                    description={option.description}
                    accessory={option.accessory}
                    end={
                      <DropdownPrimitive.ItemIndicator
                        className={styles.indicator}
                      >
                        {check}
                      </DropdownPrimitive.ItemIndicator>
                    }
                  />
                </DropdownPrimitive.RadioItem>
              );
            })}
          </DropdownPrimitive.RadioGroup>
        </Fragment>
      );
    }
    if (entry.type === "submenu") {
      return (
        <Fragment key={index}>
          {separator}
          <Submenu entry={entry} id={id} index={rowIndex()} context={context} />
        </Fragment>
      );
    }
    const item = entry;
    return (
      <Fragment key={index}>
        {separator}
        <DropdownPrimitive.Item
          {...rowProps(id, rowIndex(), item)}
          className={[styles.item, item.destructive ? styles.destructive : ""]
            .filter(Boolean)
            .join(" ")}
          data-tone={item.destructive ? "danger" : undefined}
          aria-current={item.current || undefined}
          onSelect={() => {
            context.selected.current = item.onSelect ?? null;
          }}
        >
          <RowBody
            id={id}
            icon={item.icon}
            label={item.label}
            description={item.description}
            accessory={item.accessory}
            end={item.current && check}
          />
        </DropdownPrimitive.Item>
      </Fragment>
    );
  });
}

/** The width below which a submenu no longer fits beside its row: the panel's 12rem minimum. */
const SUBMENU_MIN = 192;
const EDGE = 12;

/** pui: a row that opens a panel beside it. Where neither side has room for the panel (a phone), the panel opens over the
 *  menu instead, under its row and 12px from the screen's edges, because Radix only places submenus to the side. */
function Submenu({
  entry,
  id,
  index,
  context,
}: {
  entry: DropdownSubmenu;
  id: string;
  index: number;
  context: MenuContext;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [overlap, setOverlap] = useState<{ side: number; align: number } | null>(null);
  function place(open: boolean) {
    const node = row.current;
    if (!open || !node) return;
    const box = node.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const fits = (room: number) => room - 4 >= SUBMENU_MIN;
    setOverlap(
      fits(width - EDGE - box.right) || fits(box.left - EDGE)
        ? null
        : { side: EDGE - box.right, align: box.height - 1 },
    );
  }
  return (
    <DropdownPrimitive.Sub onOpenChange={place}>
      <DropdownPrimitive.SubTrigger ref={row} {...rowProps(id, index, entry)}>
        <RowBody
          id={id}
          icon={entry.icon}
          label={entry.label}
          description={entry.description}
          accessory={entry.accessory}
          end={
            <ChevronRight
              className={styles.subChevron}
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          }
        />
      </DropdownPrimitive.SubTrigger>
      <DropdownPrimitive.Portal>
        <SubPanel entries={entry.items} context={context} overlap={overlap} />
      </DropdownPrimitive.Portal>
    </DropdownPrimitive.Sub>
  );
}

/** pui: a submenu's panel, with its own highlight. It opens beside its row, the first item level with it. */
function SubPanel({
  entries,
  context,
  overlap,
}: {
  entries: DropdownEntry[];
  context: MenuContext;
  overlap: { side: number; align: number } | null;
}) {
  const prefix = useId();
  const panel = useHighlight(context.pointer);
  return (
    <DropdownPrimitive.SubContent
      className={styles.menu}
      sideOffset={overlap ? overlap.side : 4}
      alignOffset={overlap ? overlap.align : -5}
      collisionPadding={EDGE}
      data-overlap={overlap ? "" : undefined}
      loop
      onFocus={panel.onFocus}
    >
      <HighlightBar highlight={panel.highlight} reduced={context.reduced} />
      <Entries entries={entries} context={context} prefix={prefix} />
    </DropdownPrimitive.SubContent>
  );
}

export function DropdownMenu({
  label,
  items,
  icon,
  trigger,
  side = "bottom",
  align = "end",
  modal = true,
  open,
  defaultOpen,
  onOpenChange,
}: DropdownMenuProps) {
  const reduced = useReducedMotion();
  const prefix = useId();
  const pointer = useRef(false);
  const main = useHighlight(pointer);
  /* pui: an item's onSelect runs once the menu has closed and Radix has focused the trigger again. A dialog it opens then takes
     focus from the trigger and gives it back there, instead of the menu pulling focus to a trigger the dialog already hid. */
  const selected = useRef<(() => void) | null>(null);
  const context: MenuContext = { selected, pointer, reduced };
  return (
    <DropdownPrimitive.Root
      modal={modal}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        if (next) main.reset();
        onOpenChange?.(next);
      }}
    >
      {trigger ? (
        <DropdownPrimitive.Trigger asChild>{trigger}</DropdownPrimitive.Trigger>
      ) : (
        <DropdownPrimitive.Trigger className={styles.trigger} type="button">
          {icon && (
            <span className={styles.triggerIcon} aria-hidden="true">
              {icon}
            </span>
          )}
          <TriggerLabel text={label} />
          <ChevronDown
            className={styles.chevron}
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </DropdownPrimitive.Trigger>
      )}
      <DropdownPrimitive.Portal>
        <DropdownPrimitive.Content
          className={styles.menu}
          side={side}
          sideOffset={6}
          align={align}
          collisionPadding={12}
          loop
          onFocus={main.onFocus}
          onCloseAutoFocus={() => {
            const run = selected.current;
            selected.current = null;
            // Radix focuses the trigger right after this handler; the item's action runs after that.
            if (run) queueMicrotask(run);
          }}
          onPointerMoveCapture={() => {
            pointer.current = true;
          }}
          onKeyDownCapture={() => {
            pointer.current = false;
          }}
        >
          {/* One highlight glides between items for the pointer and jumps instantly for the keyboard. */}
          <HighlightBar highlight={main.highlight} reduced={reduced} />
          <Entries entries={items} context={context} prefix={prefix} />
        </DropdownPrimitive.Content>
      </DropdownPrimitive.Portal>
    </DropdownPrimitive.Root>
  );
}

export default DropdownMenu;
