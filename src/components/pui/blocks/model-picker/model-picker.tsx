import { useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { CheckIcon, ChevronDown, ChevronLeft, ChevronRight, GaugeIcon, LayersIcon } from "./icons";
import { Surface, usePresence } from "./menu";
import { SNAPPY, Spring, Ticker, useMediaQuery, useReducedMotion } from "./motion";
import { EFFORTS, EFFORT_INFO, type Effort, type PickerModel, type PickerProvider } from "./model";
import { Swap } from "./swap";
import "../../lib/pui-foundation.css";
import styles from "./model-picker.module.css";

export type { Effort, MarkProps, PickerMark, PickerModel, PickerProvider } from "./model";

export interface ModelPickerProps {
  /** Every model the picker offers. At least one. */
  models: PickerModel[];
  /** The providers the models belong to; More models groups by them, in this order. */
  providers: PickerProvider[];
  /** Ids of the models listed first, in order. Defaults to the first four models. */
  featured?: string[];
  /** The selected model id (controlled). */
  value?: string;
  /** The model selected at first. Defaults to the first featured model. */
  defaultValue?: string;
  onValueChange?: (id: string, model: PickerModel) => void;
  /** The effort level (controlled). A level the model does not accept shows as the nearest one it does. */
  effort?: Effort;
  /** The effort at first. Defaults to the selected model's default effort. */
  defaultEffort?: Effort;
  onEffortChange?: (effort: Effort) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shows the selected model's description, context, prices and effort under the trigger. */
  showSummary?: boolean;
  /** The line under the summary's facts. */
  note?: ReactNode;
  className?: string;
}

/** Which submenu is open on wide screens, or which page the menu shows on phones. */
type Sub = "effort" | "more";

/** What takes focus after the next render. */
type FocusTarget =
  | { on: "pill"; ring: boolean }
  | { on: "main" | "sub"; target: "menu" | "first" | "checked" | `sub:${Sub}` };

type Input = "keyboard" | "pointer";

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");
const effortWord = (e: Effort) => EFFORT_INFO[e].label.toLowerCase();
const trim = (n: number) => String(Math.round(n * 10) / 10);
const formatTokens = (n: number) => (n >= 1_000_000 ? `${trim(n / 1_000_000)}M tokens` : `${trim(n / 1000)}K tokens`);
const formatPrice = (n: number) => `$${n.toFixed(2)}`;

/** A level the model does not accept moves to the nearest one it does (the lighter one on a tie). */
function snapEffort(effort: Effort, levels: Effort[]): Effort {
  if (levels.includes(effort)) return effort;
  const at = EFFORTS.indexOf(effort);
  return levels.reduce((best, l) => (Math.abs(EFFORTS.indexOf(l) - at) < Math.abs(EFFORTS.indexOf(best) - at) ? l : best), levels[0]);
}

/** A point inside the triangle from where the pointer left a row to the near edge of its submenu. */
function inTriangle(x: number, y: number, [a, b, c]: [number, number][]) {
  const s = (p: [number, number], q: [number, number]) => (x - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (y - q[1]);
  const d1 = s(a, b);
  const d2 = s(b, c);
  const d3 = s(c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

export function ModelPicker({
  models,
  providers,
  featured: featuredProp,
  value: valueProp,
  defaultValue,
  onValueChange,
  effort: effortProp,
  defaultEffort,
  onEffortChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  showSummary = true,
  note = "Prices per million tokens",
  className,
}: ModelPickerProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 639.98px)");

  const byId = useMemo(() => new Map(models.map((m) => [m.id, m])), [models]);
  const providerOf = useMemo(() => new Map(providers.map((p) => [p.id, p])), [providers]);
  const featured = useMemo(() => {
    const ids = featuredProp ?? models.slice(0, 4).map((m) => m.id);
    return ids.map((i) => byId.get(i)).filter((m): m is PickerModel => !!m);
  }, [featuredProp, models, byId]);
  const groups = useMemo(() => {
    const shown = new Set(featured.map((m) => m.id));
    return providers
      .map((p) => ({ provider: p, models: models.filter((m) => m.provider === p.id && !shown.has(m.id)) }))
      .filter((g) => g.models.length);
  }, [providers, models, featured]);

  const [valueState, setValueState] = useState(() => defaultValue ?? featured[0]?.id ?? models[0].id);
  const model = byId.get(valueProp ?? valueState) ?? models[0];
  const [effortState, setEffortState] = useState<Effort>(() => defaultEffort ?? model.effort?.default ?? "medium");
  const effortValue = effortProp ?? effortState;
  const effort = model.effort ? snapEffort(effortValue, model.effort.levels) : undefined;
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const [sub, setSub] = useState<Sub | null>(null);
  const [direction, setDirection] = useState(1);
  const [live, setLive] = useState("");
  const [confirm, setConfirm] = useState<{ n: number; text: string } | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const textBox = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLSpanElement>(null);
  const mainMenu = useRef<HTMLDivElement>(null);
  const subMenu = useRef<HTMLDivElement>(null);
  const pointer = useRef(false);
  const pending = useRef<FocusTarget | null>(defaultOpen ? { on: "main", target: "menu" } : null);
  const grace = useRef<{ area: [number, number][]; until: number } | null>(null);
  const hoverTimer = useRef(0);
  /** The open state this picker last asked for; anything else came from a controlling parent. */
  const requested = useRef(open);
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  /** Focus moves after the render that mounts its target; the re-render makes sure there is one. */
  const focusNext = (target: FocusTarget) => {
    pending.current = target;
    rerender();
  };

  const mainState = usePresence(open, reduced);
  const subState = usePresence(open && !phone && sub !== null, reduced);
  const shownSub = useRef<Sub>("effort");
  if (sub) shownSub.current = sub;

  const triggerId = `${id}-trigger`;
  const menuId = `${id}-menu`;
  const subId = `${id}-sub`;
  const rowId = (s: Sub) => `${id}-row-${s}`;

  const setOpen = (next: boolean, how: Input) => {
    clearTimeout(hoverTimer.current);
    focusNext(next ? { on: "main", target: how === "keyboard" ? "first" : "menu" } : { on: "pill", ring: how === "keyboard" });
    if (!next) setSub(null);
    requested.current = next;
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  const announce = (message: string, text: string) => {
    setLive(message);
    setConfirm((c) => ({ n: (c?.n ?? 0) + 1, text }));
  };
  // The confirmation stays 2.6 s after the last change.
  useEffect(() => {
    if (!confirm) return;
    const t = setTimeout(() => setConfirm(null), 2600);
    return () => clearTimeout(t);
  }, [confirm]);

  const pickModel = (next: PickerModel, how: Input) => {
    setOpen(false, how);
    if (next.id === model.id) return;
    if (valueProp === undefined) setValueState(next.id);
    onValueChange?.(next.id, next);
    let level: Effort | undefined;
    if (next.effort) {
      level = snapEffort(effortValue, next.effort.levels);
      if (level !== effortValue) {
        if (effortProp === undefined) setEffortState(level);
        onEffortChange?.(level);
      }
    }
    announce(`Now using ${next.name}${level ? `, ${effortWord(level)} effort` : ""}`, `Switched from ${model.name}`);
  };

  const pickEffort = (level: Effort, how: Input) => {
    setOpen(false, how);
    if (level === effort) return;
    if (effortProp === undefined) setEffortState(level);
    onEffortChange?.(level);
    announce(`${model.name}, ${effortWord(level)} effort`, `Effort set to ${effortWord(level)}`);
  };

  const openSub = (s: Sub, how: Input) => {
    clearTimeout(hoverTimer.current);
    if (phone) {
      setDirection(1);
      focusNext({ on: "main", target: how === "keyboard" ? "checked" : "menu" });
    } else if (how === "keyboard") {
      focusNext({ on: "sub", target: "first" });
    }
    setSub(s);
  };

  const back = () => {
    if (!sub) return;
    setDirection(-1);
    focusNext({ on: "main", target: `sub:${sub}` });
    setSub(null);
  };

  const activate = (action: string, how: Input) => {
    const [kind, arg] = [action.slice(0, action.indexOf(":")), action.slice(action.indexOf(":") + 1)];
    if (kind === "model") pickModel(byId.get(arg)!, how);
    else if (kind === "effort") pickEffort(arg as Effort, how);
    else if (kind === "sub") openSub(arg as Sub, how);
    else if (kind === "back") back();
  };

  useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    if (p.on === "pill") {
      pending.current = null;
      // A pointer choice does not draw the keyboard focus ring; keyboard use keeps it.
      pill.current?.focus({ preventScroll: true, focusVisible: p.ring } as FocusOptions);
      return;
    }
    const menu = (p.on === "main" ? mainMenu : subMenu).current;
    if (!menu) return;
    pending.current = null;
    // The Back row is never the landing spot: a page opens on its checked row or its first choice.
    const items = menu.querySelectorAll<HTMLElement>('[data-item]:not([data-action="back:"])');
    const el =
      p.target === "menu"
        ? menu
        : p.target === "first"
          ? items[0]
          : p.target === "checked"
            ? (menu.querySelector<HTMLElement>('[data-item][aria-checked="true"]') ?? items[0])
            : menu.querySelector<HTMLElement>(`[data-action="${p.target}"]`);
    el?.focus({ preventScroll: true });
    if (el !== menu) el?.scrollIntoView({ block: "nearest" });
  });

  // A parent that opens or closes the menu itself gets the same focus moves.
  useLayoutEffect(() => {
    if (open === requested.current) return;
    requested.current = open;
    if (open) mainMenu.current?.focus({ preventScroll: true });
    else if (mainMenu.current?.contains(document.activeElement) || subMenu.current?.contains(document.activeElement)) {
      pill.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    }
  }, [open]);

  // A press outside the pill and the menus closes everything.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: globalThis.PointerEvent) => {
      const t = e.target as Node;
      if (pill.current?.contains(t) || mainMenu.current?.contains(t) || subMenu.current?.contains(t)) return;
      setOpen(false, "pointer");
      // The press itself blurs the pill when it lands on nothing focusable; take focus back after it.
      setTimeout(() => {
        if (document.activeElement === document.body) pill.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
      });
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  });

  // The pill's text area springs to the width of the new name; an invisible copy measures it.
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  useLayoutEffect(() => {
    const box = textBox.current!;
    const copy = measure.current!;
    const width = new Spring(0, SNAPPY, 0.05);
    let placed = false;
    const write = () => void (box.style.width = `${width.x}px`);
    const ticker = new Ticker((dt) => {
      width.step(dt);
      write();
      return !width.resting;
    });
    const ro = new ResizeObserver(() => {
      const w = Math.ceil(copy.getBoundingClientRect().width);
      if (!placed || reducedRef.current) {
        placed = true;
        ticker.stop();
        width.snap(w);
        write();
      } else if (w !== width.target) {
        width.target = w;
        ticker.kick();
      }
    });
    ro.observe(copy);
    return () => {
      ro.disconnect();
      ticker.stop();
    };
  }, []);

  const onPillPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || e.ctrlKey) return;
    pointer.current = true;
    if (!open) e.preventDefault();
    setOpen(!open, "pointer");
  };

  const onPillKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "ArrowDown") return;
    e.preventDefault();
    pointer.current = false;
    setOpen(e.key === "ArrowDown" ? true : !open, "keyboard");
  };

  const onMenuKeyDown = (where: "main" | "sub") => (e: KeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-item]")];
    const active = document.activeElement as HTMLElement | null;
    const at = items.indexOf(active!);
    const action = at >= 0 ? active!.dataset.action : undefined;
    const go = (k: number) => {
      const el = items[(k + items.length) % items.length];
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: "nearest" });
    };
    const handled = () => e.preventDefault();
    switch (e.key) {
      case "ArrowDown":
        handled();
        return go(at < 0 ? 0 : at + 1);
      case "ArrowUp":
        handled();
        return go(at < 0 ? items.length - 1 : at - 1);
      case "Home":
        handled();
        return go(0);
      case "End":
        handled();
        return go(items.length - 1);
      case "Tab":
        return handled();
      case "Escape":
        handled();
        return setOpen(false, "keyboard");
      case "ArrowRight":
        if (action?.startsWith("sub:")) {
          handled();
          activate(action, "keyboard");
        }
        return;
      case "ArrowLeft":
        if (where === "sub" || (phone && sub)) {
          handled();
          back();
        }
        return;
      case "Enter":
      case " ":
        if (action) {
          handled();
          activate(action, "keyboard");
        }
        return;
    }
    // Type a letter: the next row whose name starts with it.
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const ch = e.key.toLowerCase();
      const order = [...items.slice(at + 1), ...items.slice(0, at + 1)].filter((el) => el !== active);
      const match = order.find((el) => el.dataset.text?.toLowerCase().startsWith(ch));
      if (match) {
        handled();
        go(items.indexOf(match));
      }
    }
  };

  // Wide screens: hovering a row opens its submenu after a beat; hovering anything else closes it.
  const onMainHover = (item: HTMLElement) => {
    const action = item.dataset.action ?? "";
    if (!action.startsWith("sub:")) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = 0;
      if (sub) setSub(null);
      return;
    }
    const s = action.slice(4) as Sub;
    if (sub === s || hoverTimer.current) return;
    if (sub) setSub(null);
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = 0;
      setSub(s);
    }, 100);
  };

  // Leaving an open row towards its submenu: moves inside the triangle to the submenu are ignored.
  const onRowLeave = (s: Sub) => (e: PointerEvent<HTMLDivElement>) => {
    if (phone || sub !== s || !subMenu.current) return;
    const r = subMenu.current.getBoundingClientRect();
    const near = r.left >= e.clientX ? r.left : r.right;
    const from: [number, number] = [e.clientX + (near > e.clientX ? -5 : 5), e.clientY];
    grace.current = { area: [from, [near, r.top - 8], [near, r.bottom + 8]], until: performance.now() + 300 };
  };
  const inGrace = (e: PointerEvent) => {
    const g = grace.current;
    if (!g) return false;
    if (performance.now() < g.until && inTriangle(e.clientX, e.clientY, g.area)) return true;
    grace.current = null;
    return false;
  };

  // A model without its own mark wears its provider's, in the provider's colour.
  const markOf = (m: PickerModel, className: string) => {
    const p = providerOf.get(m.provider);
    const Mark = m.mark ?? p?.mark;
    const color = m.color ?? (m.mark ? undefined : p?.color);
    return Mark ? <Mark className={className} style={color ? { color } : undefined} /> : null;
  };
  const check = (
    <span className={styles.check} data-state="checked">
      <CheckIcon />
    </span>
  );
  const itemProps = (action: string, text: string) => ({
    "data-item": "",
    "data-action": action,
    "data-text": text,
    tabIndex: -1,
    onClick: (e: { detail: number }) => activate(action, e.detail ? "pointer" : "keyboard"),
  });

  const featuredGroup = (
    <div role="group">
      {featured.map((m, k) => {
        const on = m.id === model.id;
        return (
          <div key={m.id} role="menuitemradio" aria-checked={on} data-state={on ? "checked" : "unchecked"} className={styles.item} style={{ "--i": k } as CSSProperties} {...itemProps(`model:${m.id}`, m.name)}>
            {markOf(m, cx(styles.mark, styles.itemMark))}
            <span className={styles.itemText}>
              <span className={styles.itemName}>{m.name}</span>
              <span className={styles.itemBlurb}>{m.blurb}</span>
            </span>
            {on && check}
          </div>
        );
      })}
    </div>
  );

  const effortGroup = (
    <div role="group">
      {(model.effort?.levels ?? []).map((level) => {
        const on = level === effort;
        return (
          <div key={level} role="menuitemradio" aria-checked={on} data-state={on ? "checked" : "unchecked"} className={cx(styles.item, styles.effortItem)} {...itemProps(`effort:${level}`, EFFORT_INFO[level].label)}>
            <span className={styles.itemText}>
              <span className={styles.itemName}>
                {EFFORT_INFO[level].label}
                {level === model.effort?.default && <span className={styles.default}>Default</span>}
              </span>
              <span className={styles.itemBlurb}>{EFFORT_INFO[level].blurb}</span>
            </span>
            {on && check}
          </div>
        );
      })}
    </div>
  );

  const moreGroup = (
    <div role="group">
      {groups.map((g) => [
        <div key={`label-${g.provider.id}`} className={styles.groupLabel}>
          {g.provider.name}
        </div>,
        ...g.models.map((m) => {
          const on = m.id === model.id;
          return (
            <div key={m.id} role="menuitemradio" aria-checked={on} data-state={on ? "checked" : "unchecked"} className={cx(styles.item, styles.compact)} {...itemProps(`model:${m.id}`, m.name)}>
              {markOf(m, cx(styles.mark, styles.compactMark))}
              <span className={styles.compactName}>{m.name}</span>
              {m.tag && <span className={styles.tag}>{m.tag}</span>}
              {on && check}
            </div>
          );
        }),
      ])}
    </div>
  );

  const moreValue = featured.some((m) => m.id === model.id) ? undefined : model.name;
  const row = (s: Sub, label: string, Icon: typeof GaugeIcon, value?: string) => (
    <div
      role="menuitem"
      id={phone ? undefined : rowId(s)}
      aria-haspopup={phone ? undefined : "menu"}
      aria-expanded={phone ? undefined : sub === s}
      aria-controls={!phone && sub === s ? subId : undefined}
      data-state={phone ? undefined : sub === s ? "open" : "closed"}
      data-row={phone ? s : undefined}
      className={styles.row}
      onPointerLeave={onRowLeave(s)}
      {...itemProps(`sub:${s}`, label)}
    >
      <Icon className={styles.rowIcon} />
      <span className={styles.rowLabel}>{label}</span>
      {value && <span className={styles.rowValue}>{value}</span>}
      <ChevronRight className={styles.rowChevron} />
    </div>
  );

  const backRow = (label: string) => (
    <div role="menuitem" aria-label={`Back to all models, ${label}`} className={cx(styles.row, styles.back)} {...itemProps("back:", label)}>
      <ChevronLeft className={styles.rowIcon} />
      <span className={styles.rowLabel}>{label}</span>
    </div>
  );

  const page: Sub | "main" = phone && sub ? sub : "main";
  const mainContent =
    page === "effort" ? (
      <>
        {backRow("Effort")}
        <div role="separator" aria-orientation="horizontal" className={styles.separator} />
        {effortGroup}
      </>
    ) : page === "more" ? (
      <>
        {backRow("More models")}
        <div role="separator" aria-orientation="horizontal" className={styles.separator} />
        {moreGroup}
      </>
    ) : (
      <>
        {featuredGroup}
        <div role="separator" aria-orientation="horizontal" className={styles.separator} />
        {effort && row("effort", "Effort", GaugeIcon, EFFORT_INFO[effort].label)}
        {row("more", "More models", LayersIcon, moreValue)}
      </>
    );

  const label = `Model: ${model.name}${effort ? `, ${effortWord(effort)} effort` : ""}. Change model`;
  const key = `${model.id}|${effort ?? ""}`;
  const pillText = (
    <>
      <span className={styles.triggerName}>{model.name}</span>
      {effort && <span className={styles.triggerEffort}>{EFFORT_INFO[effort].label}</span>}
    </>
  );
  const facts: [string, string][] = [
    ["Context", formatTokens(model.context)],
    ["Input", formatPrice(model.price.input)],
    ["Output", formatPrice(model.price.output)],
    ["Effort", effort ? EFFORT_INFO[effort].label : "Fixed"],
  ];

  return (
    <div ref={root} className={cx(styles.root, className)}>
      <div className={styles.stage}>
        <button
          ref={pill}
          type="button"
          id={triggerId}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          data-state={open ? "open" : "closed"}
          className={styles.trigger}
          aria-label={label}
          onPointerDown={onPillPointerDown}
          onKeyDown={onPillKeyDown}
        >
          <span className={styles.triggerMark} aria-hidden="true">
            <Swap id={model.id} className={styles.triggerMarkLayer} from="scale(0.9)" reduced={reduced}>
              {markOf(model, styles.mark)}
            </Swap>
          </span>
          <span ref={textBox} className={styles.triggerText}>
            <span ref={measure} data-key={key} className={cx(styles.triggerInner, styles.measure)} aria-hidden="true">
              {pillText}
            </span>
            <Swap id={key} className={styles.triggerInner} from="translateY(3px)" reduced={reduced}>
              {pillText}
            </Swap>
          </span>
          <ChevronDown className={styles.chevron} />
        </button>

        {showSummary && (
          <section className={styles.summary} aria-label="Selected model">
            <div className={styles.descriptionSlot}>
              <Swap id={model.id} as="p" className={styles.description} from="translateY(4px)" reduced={reduced}>
                {model.description}
              </Swap>
            </div>
            <dl className={styles.facts}>
              {facts.map(([name, value]) => (
                <div key={name} className={styles.fact}>
                  <dt>{name}</dt>
                  <dd>
                    <span className={styles.swap}>
                      <Swap id={value} from="translateY(3px)" reduced={reduced}>
                        {value}
                      </Swap>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            {note && <p className={styles.note}>{note}</p>}
            <div className={styles.changeSlot}>
              <Swap id={confirm ? `c${confirm.n}` : "none"} as="p" className={styles.change} from="translateY(4px)" reduced={reduced}>
                {confirm && (
                  <>
                    <CheckIcon />
                    {confirm.text}
                  </>
                )}
              </Swap>
            </div>
          </section>
        )}
      </div>
      <p className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </p>

      {mainState && (
        <Surface
          state={mainState}
          anchor={() => pill.current}
          host={() => root.current}
          menuRef={mainMenu}
          className={styles.menu}
          id={menuId}
          labelledBy={triggerId}
          page={page}
          direction={direction}
          reduced={reduced}
          pointer={pointer}
          ignorePointer={phone ? undefined : inGrace}
          onItemHover={phone ? undefined : onMainHover}
          onKeyDown={onMenuKeyDown("main")}
        >
          {mainContent}
        </Surface>
      )}
      {subState && (
        <Surface
          key={shownSub.current}
          state={subState}
          beside
          anchor={() => mainMenu.current?.querySelector<HTMLElement>(`[data-action="sub:${shownSub.current}"]`) ?? null}
          host={() => root.current}
          menuRef={subMenu}
          className={cx(styles.menu, shownSub.current === "effort" ? styles.effortMenu : styles.moreMenu)}
          id={subId}
          label={shownSub.current === "effort" ? "Effort" : "More models"}
          labelledBy={rowId(shownSub.current)}
          reduced={reduced}
          pointer={pointer}
          onKeyDown={onMenuKeyDown("sub")}
        >
          {shownSub.current === "effort" ? effortGroup : moreGroup}
        </Surface>
      )}
    </div>
  );
}
