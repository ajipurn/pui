// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: adds aria-modal, focus return for dialogs opened from state, DialogContent's `width` and `footer`, and ConfirmDialog; the stylesheet adds Arc's body type, and the close button's reset and focus outline.
"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Children, createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Transition } from "motion/react";
import { X } from "lucide-react";
import { Button } from "../button/button";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./dialog.module.css";

/** Mirrors the open state so the content can stay mounted while it animates out, and retarget mid-flight if it is reopened or closed early. */
const OpenContext = createContext<boolean | null>(null);
/* pui: whether the root is modal, so the panel can say so with aria-modal (Radix hides the rest of the page but leaves the attribute off). */
const ModalContext = createContext(true);

export function Dialog({ open: openProp, defaultOpen = false, onOpenChange, ...props }: ComponentPropsWithoutRef<typeof DialogPrimitive.Root>) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = useCallback((next: boolean) => { if (openProp === undefined) setUncontrolled(next); onOpenChange?.(next); }, [openProp, onOpenChange]);
  return <OpenContext.Provider value={open}><ModalContext.Provider value={props.modal ?? true}><DialogPrimitive.Root {...props} open={open} onOpenChange={setOpen}/></ModalContext.Provider></OpenContext.Provider>;
}

export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export interface DialogContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  title: string;
  description?: string;
  /* pui: optional, so a dialog can be all header and footer, like ConfirmDialog. */
  children?: ReactNode;
  /** pui: actions under the body, right-aligned. The header and footer stay put and the body scrolls between them. */
  footer?: ReactNode;
  /** pui: the panel's width, any CSS length (a number is px). Default 440px; it never grows past the viewport minus a gutter. */
  width?: number | string;
}

const fade: Transition = { duration: motionTokens.duration.instant };
const leave: Transition = { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] };

/** When the title or description changes while open, the new copy rises in and the old copy leaves upward. */
function SwapText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return <AnimatePresence mode="popLayout" initial={false}>
    <motion.span key={text} className={styles.swap} initial={reduced ? false : { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${motionTokens.blur.subtle}px)`, transition: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } }} transition={{ duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] }}>{text}</motion.span>
  </AnimatePresence>;
}

export function DialogContent({ title, description, children, className, onPointerDownOutside, footer, width, style, onCloseAutoFocus, ...props }: DialogContentProps) {
  const open = useContext(OpenContext);
  const modal = useContext(ModalContext);
  const reduced = useReducedMotion();
  // When the open state last changed. Radix waits for the click before treating a press as outside, and a press on the trigger
  // while the dialog leaves reopens it first, so that press must not close it again.
  const change = useRef({ open, at: 0 });
  useLayoutEffect(() => { change.current = { open, at: performance.now() }; }, [open]);
  const pressOutside: DialogContentProps["onPointerDownOutside"] = event => {
    onPointerDownOutside?.(event);
    if (open !== null && (!change.current.open || event.detail.originalEvent.timeStamp < change.current.at)) event.preventDefault();
  };
  /* pui: Radix returns focus to a DialogTrigger only. A dialog opened from state (a menu item, a table row) gives focus back to
     whatever held it before it opened, once Radix has had its turn and left focus on the page body. */
  const before = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => { if (open) before.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; }, [open]);
  const returnFocus: DialogContentProps["onCloseAutoFocus"] = event => {
    onCloseAutoFocus?.(event);
    if (event.defaultPrevented) return;
    const target = before.current;
    queueMicrotask(() => { if ((!document.activeElement || document.activeElement === document.body) && target?.isConnected) target.focus(); });
  };
  /* pui: without a description, tell Radix there is none, so it does not warn about a missing one. */
  const a11y = { "aria-modal": modal || undefined, ...(description ? null : { "aria-describedby": undefined }) };
  const sized = width === undefined ? style : { ...style, "--dialog-width": typeof width === "number" ? `${width}px` : width } as CSSProperties;
  const classes = [styles.content, footer ? styles.pinned : "", className].filter(Boolean).join(" ");
  const inner = <>
    <div className={styles.header}><div><DialogPrimitive.Title className={styles.title}><SwapText text={title}/></DialogPrimitive.Title>{description ? <DialogPrimitive.Description className={styles.description}><SwapText text={description}/></DialogPrimitive.Description> : null}</div><DialogPrimitive.Close className={styles.close} aria-label="Close dialog"><X size={16} strokeWidth={1.75} aria-hidden="true"/></DialogPrimitive.Close></div>
    {Children.toArray(children).length ? <div className={styles.body}>{children}</div> : null}
    {footer ? <div className={styles.footer}>{footer}</div> : null}
  </>;
  // Under a bare Radix root the open state is unknown here, so CSS keyframes keyed off data-state animate the layers instead.
  if (open === null) return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className={`${styles.overlay} ${styles.keyframes}`}/>
    <DialogPrimitive.Content {...a11y} {...props} style={sized} onCloseAutoFocus={returnFocus} onPointerDownOutside={pressOutside} className={`${classes} ${styles.keyframes}`}>{inner}</DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
  // The overlay fades while the dialog rises 8px and scales up on a spring. Closing is shorter and quieter, and starts from wherever the entrance is.
  return <AnimatePresence>
    {open && <DialogPrimitive.Portal key="dialog" forceMount>
      <DialogPrimitive.Overlay asChild forceMount><motion.div className={styles.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: reduced ? fade : leave }} transition={reduced ? fade : { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] }}/></DialogPrimitive.Overlay>
      <DialogPrimitive.Content {...a11y} {...props} style={sized} onCloseAutoFocus={returnFocus} onPointerDownOutside={pressOutside} asChild forceMount>
        <motion.div className={classes} initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? { opacity: 0, transition: fade } : { opacity: 0, y: 4, scale: .98, transition: leave }} transition={reduced ? fade : { default: motionTokens.spring.smooth, opacity: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.enter] } }}>{inner}</motion.div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>}
  </AnimatePresence>;
}

/* pui: everything below is pui's addition. */

export interface ConfirmDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  /** The confirm button's label. */
  confirmLabel?: string;
  cancelLabel?: string;
  /** "danger" draws the confirm button in the danger style, for an action that destroys something. */
  tone?: "default" | "danger";
  /** Work tracked outside onConfirm. While true the confirm button spins and the dialog cannot be dismissed. */
  pending?: boolean;
  /**
   * Runs on confirm. Return nothing and the dialog closes at once. Return a promise and the dialog stays open and pending until it
   * settles: it closes when the promise fulfils and stays open for a retry or a cancel when it rejects (show the error yourself).
   */
  onConfirm: () => void | PromiseLike<unknown>;
  /** Rendered inside the root: put a DialogTrigger here to open the dialog without managing `open`. */
  children?: ReactNode;
}

/**
 * Asks before something that cannot be undone. An alertdialog: focus starts on Cancel, Escape and Cancel dismiss it, a click outside
 * does not, and nothing dismisses it while the confirmation is pending.
 */
export function ConfirmDialog({ open: openProp, defaultOpen = false, onOpenChange, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "default", pending = false, onConfirm, children }: ConfirmDialogProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const [running, setRunning] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);
  const open = openProp ?? uncontrolled;
  const busy = pending || running;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  };
  const confirm = () => {
    const result = onConfirm();
    if (!result) {
      setOpen(false);
      return;
    }
    setRunning(true);
    Promise.resolve(result).then(() => { setRunning(false); setOpen(false); }, () => setRunning(false));
  };
  return <Dialog open={open} onOpenChange={next => { if (next || !busy) setOpen(next); }}>
    {children}
    <DialogContent
      role="alertdialog"
      title={title}
      description={description}
      onOpenAutoFocus={event => { event.preventDefault(); cancel.current?.focus(); }}
      onInteractOutside={event => event.preventDefault()}
      footer={<>
        <Button ref={cancel} variant="secondary" disabled={busy} onClick={() => setOpen(false)}>{cancelLabel}</Button>
        <Button variant={tone === "danger" ? "danger" : "primary"} loading={busy} onClick={confirm}>{confirmLabel}</Button>
      </>}
    />
  </Dialog>;
}
