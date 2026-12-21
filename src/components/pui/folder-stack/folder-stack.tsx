"use client";

import { isComposing } from "@ui-sdk/core";
import { groupIndex } from "../lib/keyboard";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { FolderEngine, type CardTarget } from "./engine";
import { EASE_IN, EASE_OUT } from "./motion";
import { ANCHOR_RISE, TRIGGER_RISE, fanPose, folderPose, previewPose, previewTitleTop, type Stage } from "./poses";
import "../lib/pui-foundation.css";
import styles from "./folder-stack.module.css";

export interface FolderStackItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

export interface FolderStackProps {
  /** Files in the folder. The first maxVisible are fanned; the label counts all of them. */
  items: FolderStackItem[];
  /** Folder name, shown under the folder and used for its accessible name. */
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  /** Called when hover, click, or Escape asks to open or close. */
  onOpenChange?: (open: boolean) => void;
  /** Opens while a mouse rests on the folder and closes when it leaves, unless the folder was clicked open. */
  openOnHover?: boolean;
  /** Called with the file that opened as a preview, and with null when the preview closes. */
  onPreview?: (item: FolderStackItem | null) => void;
  maxVisible?: number;
  /** Extra class on the stage. Set --folder-stack-height to change its height (default 400px). */
  className?: string;
}

const CLOSE_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const nameOf = (item: FolderStackItem) => item.title ?? item.alt;

const DEFAULT_STAGE: Stage = { w: 520, h: 400 };

/**
 * A folder with photos peeking over the rim. Hover or click and the front flap falls open while the files rise into a
 * fanned hand; click a file to fly it into a preview, and close the folder to tuck every file back in.
 */
export function FolderStack({
  items,
  label,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  openOnHover = true,
  onPreview,
  maxVisible = 5,
  className,
}: FolderStackProps) {
  const reduced = useReducedMotion();
  const listId = useId();
  const titleId = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const [preview, setPreview] = useState<number | null>(null);
  // The previewed file the dialog shows, kept through the dialog's exit fade.
  const [shown, setShown] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  // Measured before the first paint; files are placed once it is known.
  const [measured, setMeasured] = useState<Stage | null>(null);
  const stage = measured ?? DEFAULT_STAGE;

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const engine = useRef<FolderEngine>(null);
  engine.current ??= new FolderEngine();
  // Clicked open (or a preview was opened), so the pointer leaving does not close it.
  const pinned = useRef(defaultOpen);
  // Clicked shut under the pointer: hovering does not reopen it until the pointer leaves the stage.
  const hoverBlocked = useRef(false);
  const pointerInside = useRef(false);

  const visible = items.slice(0, Math.max(0, maxVisible));
  const mid = (visible.length - 1) / 2;
  const lift = open && preview === null ? (hovered ?? focused) : null;

  const setOpen = (next: boolean) => {
    if (next === open) return;
    if (openProp === undefined) setOpenState(next);
    if (!next) setHovered(null);
    onOpenChange?.(next);
  };

  // A controlled close also ends any preview.
  if (!open && preview !== null) setPreview(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setMeasured((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!measured) return;
    const targets: CardTarget[] = visible.map((_, i) => {
      const offset = i - mid;
      if (preview === i) return { offset, place: "preview", pose: previewPose(stage) };
      if (open && preview === null) return { offset, place: "fan", pose: fanPose(offset, lift === null ? null : lift - mid, stage) };
      return { offset, place: "folder", pose: folderPose(offset) };
    });
    engine.current!.update(targets, open, reduced);
  });

  useEffect(() => () => engine.current?.stop(), []);

  // The scrim and the dialog fade in together, the dialog a beat later; on close both fade out and then unmount.
  const dialogUp = shown !== null;
  useLayoutEffect(() => {
    const scrim = scrimRef.current;
    const dialog = dialogRef.current;
    if (!scrim || !dialog) return;
    for (const a of [...scrim.getAnimations(), ...dialog.getAnimations()]) a.cancel();
    const fade = (el: HTMLElement, to: number, options: KeyframeAnimationOptions) => el.animate([{ opacity: 1 - to }, { opacity: to }], options);
    if (preview !== null) {
      fade(scrim, 1, { duration: reduced ? 100 : 200, easing: EASE_OUT, fill: "both" });
      fade(dialog, 1, { duration: 200, delay: reduced ? 0 : 100, easing: EASE_OUT, fill: "both" });
      return;
    }
    fade(dialog, 0, { duration: 100, easing: EASE_IN, fill: "forwards" });
    fade(scrim, 0, { duration: reduced ? 100 : 200, easing: EASE_OUT, fill: "forwards" }).onfinish = () => setShown(null);
  }, [preview, dialogUp, reduced]);

  // Focus moves to the close button when a preview opens and back to its file once it has closed, so the file lifts
  // on that focus. A file focused or entered while the preview was up stays put, as in the original.
  const returnTo = useRef<number | null>(null);
  useEffect(() => {
    if (preview !== null) closeRef.current?.focus();
    else if (returnTo.current !== null) engine.current!.cards[returnTo.current]?.focus();
    returnTo.current = null;
  }, [preview]);

  const openPreview = (i: number) => {
    pinned.current = true;
    setPreview(i);
    setShown(i);
    onPreview?.(visible[i]);
  };

  const closePreview = () => {
    if (preview === null) return;
    returnTo.current = preview;
    setPreview(null);
    onPreview?.(null);
  };

  const onTriggerClick = () => {
    if (open && pinned.current) {
      pinned.current = false;
      hoverBlocked.current = pointerInside.current;
      setOpen(false);
    } else {
      pinned.current = true;
      setOpen(true);
    }
  };

  const onTriggerEnter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !openOnHover || hoverBlocked.current || open) return;
    pinned.current = false;
    setOpen(true);
  };

  const onRootLeave = (e: PointerEvent) => {
    pointerInside.current = false;
    hoverBlocked.current = false;
    setHovered(null);
    if (e.pointerType === "mouse" && open && !pinned.current && preview === null) setOpen(false);
  };

  const onRootKeyDown = (e: KeyboardEvent) => {
    if (isComposing(e)) return;
    if (e.key !== "Escape") return;
    if (preview !== null) {
      e.preventDefault();
      closePreview();
    } else if (open) {
      e.preventDefault();
      pinned.current = false;
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const onCardKeyDown = (e: KeyboardEvent, i: number) => {
    const next = groupIndex(e, i, visible.length);
    if (next < 0) return;
    e.preventDefault();
    engine.current!.cards[next]?.focus();
  };

  const count = `${items.length} ${items.length === 1 ? "file" : "files"}`;
  const shownItem = shown === null ? null : visible[shown];

  return (
    <div
      ref={rootRef}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-open={open ? "" : undefined}
      data-preview={preview !== null ? "" : undefined}
      onPointerEnter={() => (pointerInside.current = true)}
      onPointerLeave={onRootLeave}
      onKeyDown={onRootKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        style={{ top: stage.h - TRIGGER_RISE, height: 126 }}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}, ${count}`}
        onClick={onTriggerClick}
        onPointerEnter={onTriggerEnter}
      />
      <div className={styles.anchor} style={{ top: stage.h - ANCHOR_RISE }}>
        <div ref={(el) => void (engine.current!.back = el)} className={styles.back} aria-hidden="true" />
        <ul id={listId} className={styles.files} aria-label={`${label} files`} inert={!open}>
          {visible.map((item, i) => (
            <li key={item.id} className={styles.file}>
              <button
                ref={(el) => void (engine.current!.cards[i] = el)}
                type="button"
                className={styles.card}
                aria-label={`Preview ${nameOf(item)}`}
                tabIndex={preview === null ? 0 : -1}
                onClick={() => (preview === i ? closePreview() : openPreview(i))}
                onKeyDown={(e) => onCardKeyDown(e, i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && preview === null && setHovered(i)}
                onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
                onFocus={() => preview === null && setFocused(i)}
                onBlur={() => setFocused((f) => (f === i ? null : f))}
              >
                <img className={styles.image} src={item.src} alt="" draggable={false} decoding="async" />
              </button>
            </li>
          ))}
        </ul>
        <div ref={(el) => void (engine.current!.front = el)} className={styles.front} aria-hidden="true" />
      </div>
      <p className={styles.label} aria-hidden="true">
        <span className={styles.name}>{label}</span>
        <span className={styles.count}>{count}</span>
      </p>
      {shownItem && (
        <>
          <div ref={scrimRef} className={styles.scrim} data-leaving={preview === null ? "" : undefined} onClick={closePreview} />
          <div ref={dialogRef} className={styles.preview} role="dialog" aria-labelledby={titleId} data-leaving={preview === null ? "" : undefined}>
            <p id={titleId} className={styles.previewTitle} style={{ top: previewTitleTop(stage) }}>
              {nameOf(shownItem)}
            </p>
            <button ref={closeRef} type="button" className={styles.close} aria-label="Close preview" onClick={closePreview}>
              {CLOSE_ICON}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
