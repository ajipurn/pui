"use client";

import { useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState,
  type ComponentPropsWithRef, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { DismissableLayer } from "@radix-ui/react-dismissable-layer";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import { overlayScrollbars } from "../lib/overlay-scrollbars";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { createPortal } from "react-dom";
import { autoUpdate, flip, offset, shift, size as fit, useFloating } from "@floating-ui/react-dom";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { IconButton } from "../button/button";
import { Input } from "../input/input";
import type { ControlSize } from "../lib/field";
import { useControllable } from "../lib/use-controllable";
import { usePuiPortalProps } from "../theme/theme";
import "../lib/pui-foundation.css";
import s from "./combobox.module.css";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
  keywords?: string[];
}
export interface ComboboxOptionState { active: boolean; selected: boolean }
export type ComboboxSize = ControlSize;
export interface ComboboxProps<T extends ComboboxOption = ComboboxOption>
  extends Omit<ComponentPropsWithRef<"input">, "value" | "defaultValue" | "onChange" | "size"> {
  label: string;
  options: readonly T[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  description?: string;
  emptyMessage?: string;
  hideLabel?: boolean;
  error?: string;
  size?: ComboboxSize;
  clearLabel?: string;
  rootClassName?: string;
  contentClassName?: string;
  renderOption?: (option: T, state: ComboboxOptionState) => ReactNode;
}

function OptionsPanel({ children, viewport, onScroll, ...props }: ComponentPropsWithRef<typeof DismissableLayer> & {
  viewport: RefObject<HTMLDivElement | null>;
}) {
  const present = useIsPresent();
  const reduced = useReducedMotion();
  // The viewport keeps native scrolling, which the virtual list reads.
  useEffect(() => overlayScrollbars(viewport.current), [viewport]);
  // Keep the outgoing results still and inaccessible while the field resets.
  return (
    <DismissableLayer {...props} asChild inert={!present}>
      <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : motionTokens.duration.exit, ease: motionTokens.ease.exit }}>
        <div ref={viewport} className={s.viewport} onScroll={onScroll} data-slot="combobox-viewport">{children}</div>
      </motion.div>
    </DismissableLayer>
  );
}

const middleware = [
  offset(5), flip({ padding: 8 }), shift({ padding: 8 }),
  fit({ padding: 8, apply({ elements, rects, availableHeight, availableWidth }) {
    elements.floating.style.width = Math.min(rects.reference.width, availableWidth) + "px";
    elements.floating.style.setProperty("--_max-height", Math.max(0, availableHeight) + "px");
  } }),
];

export function Combobox<T extends ComboboxOption = ComboboxOption>({
  ref, label, options, value, defaultValue = "", onValueChange, size = "md", renderOption,
  placeholder = "Search or select…", emptyMessage = "No matches found", clearLabel = "Clear selection",
  contentClassName, onKeyDown, onFocus, onBlur, onClick, disabled, readOnly, name, ...props
}: ComboboxProps<T>) {
  const [choice, select] = useControllable(value, defaultValue, onValueChange);
  const [search, setSearch] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const [scroll, setScroll] = useState(0);
  const [height, setHeight] = useState(36);
  const [viewport, setViewport] = useState(280);
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const uid = useId();
  const open = search !== null && !disabled && !readOnly;
  const portal = usePuiPortalProps();
  const { refs, elements, floatingStyles, placement } = useFloating({
    open, strategy: "fixed", placement: "bottom-start", middleware, whileElementsMounted: autoUpdate,
  });
  const list = elements.floating;
  const host = elements.reference && elements.reference instanceof Element
    ? elements.reference.closest('[role="dialog"], [role="alertdialog"]') : null;
  const index = useMemo(() => options.map((option) =>
    [option.label, ...(option.keywords ?? [])].join(" ").toLowerCase()), [options]);
  const query = search?.trim().toLowerCase();
  const matches = useMemo(() => query ? options.filter((_, i) => index[i].includes(query)) : options,
    [index, options, query]);
  const selected = options.findIndex((option) => option.value === choice);
  const current = options[selected];
  const windowed = matches.length > 60;
  const start = windowed ? Math.max(0, Math.floor(scroll / height) - 5) : 0;
  const end = windowed ? Math.min(matches.length, Math.ceil((scroll + viewport) / height) + 5) : matches.length;
  const optionId = (i: number) => uid + "-option-" + i;

  useLayoutEffect(() => {
    refs.setReference(input.current);
  }, [refs]);
  useLayoutEffect(() => {
    const view = scroller.current;
    if (!open || !list || !view) return;
    const row = view.querySelector<HTMLElement>('[role="option"]');
    const measure = () => {
      if (row?.offsetHeight) setHeight(row.getBoundingClientRect().height);
      if (view.clientHeight) setViewport(view.clientHeight);
    };
    const observer = new ResizeObserver(measure);
    if (row) observer.observe(row);
    observer.observe(view);
    measure();
    return () => observer.disconnect();
  }, [open, list, start, matches]);

  // Center a previous choice on open. Keep the active option mounted for aria-activedescendant.
  useLayoutEffect(() => {
    const view = scroller.current;
    if (!open || !list || !view) return;
    if (active === -1) {
      view.scrollTop = !query && selected >= 0 ? Math.max(0, selected - Math.floor(viewport / height / 2)) * height : 0;
    } else {
      const top = active * height;
      if (top < view.scrollTop) view.scrollTop = top;
      if (top + height > view.scrollTop + viewport - 8) view.scrollTop = top + height - viewport + 8;
    }
    setScroll(view.scrollTop);
  }, [open, active, height, list, query, selected, viewport]);

  useEffect(() => {
    if (disabled || readOnly) setSearch(null);
  }, [disabled, readOnly]);
  useEffect(() => {
    const form = input.current?.form;
    if (!form || value !== undefined) return;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (!event.defaultPrevented) { select(defaultValue); setSearch(null); }
      });
    }
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [props.form, value, select, defaultValue]);

  function edit(text: string) {
    if (readOnly || disabled) return;
    setActive(-1);
    setScroll(0);
    setSearch(text);
  }
  function choose(option: T) {
    if (option.disabled) return;
    select(option.value);
    setSearch(null);
  }
  function keydown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled || readOnly || event.nativeEvent.isComposing) return;
    if (open && event.key === "Escape") {
      event.stopPropagation();
      event.preventDefault();
      setSearch(null);
      return;
    }
    if (open && event.key === "Enter" && active >= start && active < end && matches[active]) {
      event.preventDefault();
      choose(matches[active]);
      return;
    }
    const paging = event.key === "PageDown" || event.key === "PageUp";
    if (!paging && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) { edit(""); return; }
    const sign = event.key.endsWith("Down") ? 1 : -1;
    const enabled = matches.flatMap((option, i) => option.disabled ? [] : [i]);
    if (!enabled.length) return;
    const at = enabled.indexOf(active);
    if (paging) {
      const step = Math.max(1, Math.floor(viewport / height) - 1);
      setActive(enabled[Math.max(0, Math.min(enabled.length - 1, at + sign * step))]);
    } else if (at === -1) {
      setActive(!query && current && !current.disabled ? selected : enabled[sign === 1 ? 0 : enabled.length - 1]);
    } else setActive(enabled[(at + sign + enabled.length) % enabled.length]);
  }
  return (
    <>
      <Input {...props} ref={input} size={size} label={label} role="combobox" type="text" disabled={disabled}
        className={[s.field, props.className].filter(Boolean).join(" ")}
        readOnly={readOnly} value={open ? search : current?.label ?? ""} placeholder={current?.label ?? placeholder}
        aria-autocomplete="list" aria-expanded={open} aria-controls={open ? uid : undefined}
        aria-activedescendant={open && active >= start && active < end ? optionId(active) : undefined}
        onFocus={(event) => { onFocus?.(event); if (!event.defaultPrevented) edit(""); }}
        onClick={(event) => { onClick?.(event); if (!event.defaultPrevented && !open) edit(""); }}
        onBlur={(event) => { onBlur?.(event); setSearch(null); }}
        onChange={(event) => edit(event.currentTarget.value)} onKeyDown={keydown}
        startAdornment={<Search aria-hidden size="1.1em" onMouseDown={(e) => { e.preventDefault(); input.current?.focus(); }} />}
        endAdornment={current && !disabled && !readOnly ?
          <IconButton size="xs" variant="ghost" aria-label={clearLabel} onMouseDown={(e) => e.preventDefault()}
            onClick={() => { select(""); input.current?.focus(); edit(""); }}>
            <X size="1.1em" aria-hidden />
          </IconButton> :
          <ChevronsUpDown aria-hidden size="1.1em" onMouseDown={(e) => { e.preventDefault(); input.current?.focus(); edit(""); }} />}
      />
      {name && <input type="hidden" name={name} form={props.form} value={choice} disabled={disabled} />}
      {elements.reference && createPortal(
        <AnimatePresence>
          {open && <OptionsPanel {...portal} ref={refs.setFloating} viewport={scroller} style={{ ...floatingStyles, ...portal.style }}
            data-slot="combobox-popup" data-side={placement.split("-")[0]} className={[s.popup, contentClassName].filter(Boolean).join(" ")}
            onScroll={(event) => setScroll(event.currentTarget.scrollTop)}
            onMouseDown={(event) => event.preventDefault()}>
            <div id={uid} role="listbox" aria-label={label + " options"}
              style={{ paddingBlockStart: start * height, paddingBlockEnd: (matches.length - end) * height }}>
              {matches.slice(start, end).map((option, offset) => {
                const i = start + offset;
                const state = { active: active === i, selected: choice === option.value };
                return (
                  <div role="option" key={option.value} id={optionId(i)} data-slot="option"
                    aria-selected={state.selected} aria-disabled={option.disabled || undefined} data-active={state.active || undefined}
                    aria-setsize={matches.length} aria-posinset={i + 1} className={s.option}
                    onPointerMove={(event) => {
                      if (!option.disabled && event.pointerType !== "touch") setActive(i);
                    }}
                    onClick={() => choose(option)}>
                    <span>{renderOption ? renderOption(option, state) : option.label}</span>
                    {state.selected && <Check size="1.1em" aria-hidden />}
                  </div>
                );
              })}
            </div>
            {!matches.length && <div className={s.empty} role="status">{emptyMessage}</div>}
          </OptionsPanel>}
        </AnimatePresence>, host ?? document.body)}
    </>
  );
}
