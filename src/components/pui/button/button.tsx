// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui adds IconButton, a square icon-only Button, and a keyboard focus outline in the stylesheet.
// pui adds the xs size, buttonClass (the Button's look as a class list) and ButtonLink (the provider's link with the Button's look and press).
// pui: the ghost-danger variant, and type="button" by default, so a Button inside a form submits only when given type="submit".
"use client";

import {
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import type {
  ButtonHTMLAttributes,
  PointerEvent,
  ReactNode,
  Ref,
  RefObject,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import type { TargetAndTransition, Transition, Variants } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import { PuiLink, type PuiLinkProps } from "../lib/pui-provider";
import styles from "./button.module.css";

/** pui: `ghost-danger` is a ghost button in the danger color, for a destructive action in a toolbar or menu row. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "danger"
  | "ghost-danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart"
> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

/** Icon buttons press a little deeper, wide buttons a little less, so every size reads as the same push. */
const pressScale = (width: number) =>
  width > 220 ? 0.985 : width && width <= 48 ? 0.96 : 0.97;
const pressIn: Transition = {
  duration: motionTokens.duration.instant,
  ease: [...motionTokens.ease.standard],
};
const pressVariants: Variants = {
  pressed: (button: RefObject<HTMLButtonElement | null>) => ({
    scale: pressScale(button.current?.offsetWidth ?? 0),
    transition: pressIn,
  }),
};

/** pui: the Button's class list, for anything that should look like one: a router link, a download anchor, a file input's label.
 *  It carries the look and the color press feedback; ButtonLink adds the press scale. */
export function buttonClass({
  variant = "primary",
  size = "md",
  icon = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Square, as wide as it is tall, for content that is only an icon. */
  icon?: boolean;
  className?: string;
} = {}) {
  return [
    styles.button,
    styles[variant],
    styles[size],
    icon && styles.icon,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

const rest: TargetAndTransition = { opacity: 1, y: 0, scale: 1 };
/** One clean crossfade: the new label rises 2px as it fades in, the outgoing one fades out faster. No blur. */
const textIn: TargetAndTransition = { opacity: 0, y: 2 };
const textOut: TargetAndTransition = {
  opacity: 0,
  transition: {
    duration: motionTokens.duration.instant,
    ease: [...motionTokens.ease.standard],
  },
};
const iconIn: TargetAndTransition = { opacity: 0, scale: 0.85 };
const iconOut: TargetAndTransition = {
  opacity: 0,
  transition: {
    duration: motionTokens.duration.instant,
    ease: [...motionTokens.ease.standard],
  },
};
const fadeIn: TargetAndTransition = { ...rest, opacity: 0 };
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};
/** Scale rides the spring; opacity tweens. */
const iconEnter = {
  ...motionTokens.spring.snappy,
  opacity: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.enter],
  },
} as const;

/** A key for the label content: text plus element names, so a new label or icon crossfades while prop-only updates stay in place. */
function labelKey(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (
    typeof node === "string" ||
    typeof node === "number" ||
    typeof node === "bigint"
  )
    return String(node);
  if (Array.isArray(node)) return node.map(labelKey).join("");
  if (!isValidElement(node)) return "";
  const type = node.type as string | { displayName?: string; name?: string };
  return `<${typeof type === "string" ? type : (type?.displayName ?? type?.name ?? "")}>${labelKey((node.props as { children?: ReactNode }).children)}`;
}

/** Springs the slot to the natural width of the incoming label when it changes, so a new label never snaps the button's size.
 *  The outgoing label is popped out of flow at once, so it never holds the old width. Other resizes (a late web font, a parent reflow) jump straight to the new width, so nothing wobbles on first paint. */
function useMorphWidth(
  content: RefObject<HTMLElement | null>,
  key: string,
  reduced: boolean,
) {
  const width = useMotionValue<number | "auto">("auto");
  const lastKey = useRef(key),
    armedUntil = useRef(0);
  useLayoutEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    armedUntil.current = performance.now() + 700;
  }, [key]);
  useEffect(() => {
    const node = content.current,
      slot = node?.parentElement;
    if (!node || !slot || typeof ResizeObserver === "undefined") return;
    let measured = false;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const next = entry.contentRect.width;
      if (
        !next ||
        !measured ||
        reduced ||
        performance.now() > armedUntil.current
      ) {
        measured = next > 0;
        width.jump(next || "auto");
        delete slot.dataset.morphing;
        return;
      }
      slot.dataset.morphing = "";
      animate(width, next, {
        ...motionTokens.spring.morph,
        onComplete: () => {
          delete slot.dataset.morphing;
        },
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [content, reduced, width]);
  return width;
}

function LabelPhase({
  children,
  icon,
  reduced,
  ref,
}: {
  children: ReactNode;
  icon: boolean;
  reduced: boolean;
  ref?: Ref<HTMLSpanElement>;
}) {
  const present = useIsPresent();
  return (
    <motion.span
      ref={ref}
      className={styles.labelPhase}
      aria-hidden={present ? undefined : true}
      initial={reduced ? fadeIn : icon ? iconIn : textIn}
      animate={rest}
      exit={reduced ? fadeOut : icon ? iconOut : textOut}
      transition={
        reduced
          ? { duration: motionTokens.duration.instant }
          : icon
            ? iconEnter
            : {
                duration: motionTokens.duration.standard,
                ease: [...motionTokens.ease.enter],
              }
      }
    >
      {children}
    </motion.span>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      onClick,
      ...props
    },
    ref,
  ) {
    const reduceMotion = useReducedMotion() ?? false;
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const contentRef = useRef<HTMLSpanElement>(null);
    const key = labelKey(children);
    const width = useMorphWidth(contentRef, key, reduceMotion);
    const setRefs = useCallback(
      (node: HTMLButtonElement | null) => {
        buttonRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    // A trigger that anchors a menu, popover, or dialog keeps its rect still while pressed, so the layer never measures a scaled anchor.
    // Radix triggers (asChild) pass aria-haspopup or data-state through; the stylesheet repeats the guard.
    const popup = props["aria-haspopup"];
    const anchorsLayer =
      (popup !== undefined && popup !== false && popup !== "false") ||
      props.role === "combobox" ||
      (props as Record<string, unknown>)["data-state"] !== undefined;
    const inert =
      disabled ||
      loading ||
      props["aria-disabled"] === true ||
      props["aria-disabled"] === "true";
    const classes = buttonClass({ variant, size, className });

    return (
      <motion.button
        ref={setRefs}
        type="button"
        tabIndex={props.tabIndex ?? 0}
        className={classes}
        disabled={disabled}
        aria-busy={loading || undefined}
        custom={buttonRef}
        variants={pressVariants}
        whileTap={reduceMotion || anchorsLayer || inert ? undefined : "pressed"}
        transition={motionTokens.spring.snappy}
        {...props}
        // Loading keeps the button focusable (a disabled button would drop keyboard focus mid-action) and swallows presses instead.
        aria-disabled={loading || props["aria-disabled"] || undefined}
        onClick={loading ? (event) => event.preventDefault() : onClick}
      >
        <AnimatePresence initial={false}>
          {loading ? (
            <motion.span
              key="loader"
              className={styles.loader}
              aria-hidden="true"
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? fadeOut : { ...iconOut, scale: 0.8 }}
              transition={
                reduceMotion
                  ? { duration: motionTokens.duration.instant }
                  : iconEnter
              }
            >
              <span className={styles.spinner} />
            </motion.span>
          ) : null}
        </AnimatePresence>
        <motion.span
          className={[styles.labelSlot, loading ? styles.loadingLabel : ""]
            .filter(Boolean)
            .join(" ")}
          style={{ width }}
        >
          <span ref={contentRef} className={styles.labelContent}>
            <AnimatePresence mode="popLayout" initial={false}>
              <LabelPhase
                key={key}
                icon={!/\S/.test(key.replace(/<[^>]*>/g, ""))}
                reduced={reduceMotion}
              >
                {children}
              </LabelPhase>
            </AnimatePresence>
          </span>
        </motion.span>
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export interface IconButtonProps extends ButtonProps {
  /** An icon-only button needs an accessible name. */
  "aria-label": string;
}

/** A square Button that holds only an icon: as wide as it is tall at every size. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ className, ...props }, ref) {
    return (
      <Button
        ref={ref}
        className={[styles.icon, className].filter(Boolean).join(" ")}
        {...props}
      />
    );
  },
);

IconButton.displayName = "IconButton";

export interface ButtonLinkProps extends PuiLinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Square, for a link that holds only an icon. Give it an aria-label. */
  icon?: boolean;
}

/** pui: a link that looks and presses like a Button. It renders the link component from the nearest PuiProvider
 *  (a router's Link, say), or a plain anchor, and scales on press the way Button does. */
export function ButtonLink({
  variant,
  size,
  icon,
  className,
  onPointerDown,
  ...props
}: ButtonLinkProps) {
  const reduceMotion = useReducedMotion() ?? false;
  // Motion's whileTap needs a motion element, and the provider's link is not one, so the press runs on the anchor directly.
  const press = (event: PointerEvent<HTMLAnchorElement>) => {
    onPointerDown?.(event);
    if (reduceMotion || event.button !== 0 || event.defaultPrevented) return;
    const link = event.currentTarget;
    animate(link, { scale: pressScale(link.offsetWidth) }, pressIn);
    const released = new AbortController();
    const release = () => {
      released.abort();
      animate(link, { scale: 1 }, motionTokens.spring.snappy);
    };
    window.addEventListener("pointerup", release, { signal: released.signal });
    window.addEventListener("pointercancel", release, {
      signal: released.signal,
    });
  };
  return (
    <PuiLink
      {...props}
      className={buttonClass({ variant, size, icon, className })}
      onPointerDown={press}
    />
  );
}

export default Button;
