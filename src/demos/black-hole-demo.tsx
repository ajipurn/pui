import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BlackHole, type BlackHoleHandle } from "@/components/pui/black-hole/black-hole";
import { springEasing } from "@/components/pui/black-hole/motion";
import { prefersReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import styles from "@/components/pui/black-hole/demo.module.css";
import { INBOX, PRESELECTED, type Mail } from "./black-hole-data";

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** Row heights close and reopen on the spring the original uses (critically damped, ω ≈ 15 rad/s); with reduced motion they switch at once. */
const HEIGHT = springEasing(15);
const TOAST = springEasing(14.5);

function TrashIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

interface RowProps {
  mail: Mail;
  on: boolean;
  disabled: boolean;
  /** Animate the height open when it mounts (an undo puts it back). */
  appear: boolean;
  /** Close the height, then call onLeft. */
  leaving: boolean;
  onToggle: () => void;
  onLeft: () => void;
  register: (el: HTMLLIElement | null) => void;
}

function Row({ mail, on, disabled, appear, leaving, onToggle, onLeft, register }: RowProps) {
  const ref = useRef<HTMLLIElement>(null);
  const left = useRef(onLeft);
  left.current = onLeft;

  // Cleanups cancel, so StrictMode's second run measures the real height instead of the running animation's.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!appear || !el) return;
    if (prefersReducedMotion()) return;
    const anim = el.animate([{ height: "0px" }, { height: `${el.offsetHeight}px` }], { duration: HEIGHT.duration, easing: HEIGHT.easing });
    return () => anim.cancel();
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!leaving || !el) return;
    if (prefersReducedMotion()) return void left.current();
    const anim = el.animate([{ height: `${el.offsetHeight}px` }, { height: "0px" }], { duration: HEIGHT.duration, easing: HEIGHT.easing, fill: "forwards" });
    anim.onfinish = () => left.current();
    return () => anim.cancel();
  }, [leaving]);

  return (
    <li
      ref={(el) => {
        ref.current = el;
        register(el);
      }}
      className={styles.item}
    >
      <button type="button" role="checkbox" aria-checked={on} className={styles.row} data-on={on || undefined} disabled={disabled} onClick={onToggle}>
        <span className={styles.check} aria-hidden="true">
          {on && <CheckIcon />}
        </span>
        <img className={styles.avatar} src={mail.avatar} alt="" width={32} height={32} draggable={false} />
        <span className={styles.text}>
          <span className={styles.name}>{mail.name}</span>
          <span className={styles.subject}>{mail.subject}</span>
        </span>
        <span className={styles.time}>{mail.time}</span>
      </button>
    </li>
  );
}

/** "Delete N": the count crossfades up into place when it changes. */
function DeleteLabel({ count }: { count: number }) {
  const [phases, setPhases] = useState([{ count, key: 0, leaving: false }]);
  const [last, setLast] = useState(count);
  if (count !== last) {
    setLast(count);
    setPhases((list) => [...list.filter((p) => !p.leaving).map((p) => ({ ...p, leaving: true })), { count, key: list[list.length - 1].key + 1, leaving: false }]);
  }
  return (
    <span className={styles.label}>
      {phases.map((p, i) => (
        <LabelPhase key={p.key} count={p.count} leaving={p.leaving} appear={i > 0 || phases.length > 1} onLeft={() => setPhases((list) => list.filter((x) => x.key !== p.key))} />
      ))}
    </span>
  );
}

function LabelPhase({ count, leaving, appear, onLeft }: { count: number; leaving: boolean; appear: boolean; onLeft: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const left = useRef(onLeft);
  left.current = onLeft;
  useLayoutEffect(() => {
    if (!appear || leaving) return;
    const anim = ref.current?.animate([{ opacity: 0, transform: "translateY(2px)" }, { opacity: 1, transform: "none" }], { duration: 230, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    return () => anim?.cancel();
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!leaving || !el) return;
    const anim = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "ease-out", fill: "forwards" });
    anim.onfinish = () => left.current();
    return () => anim.cancel();
  }, [leaving]);
  return (
    <span ref={ref} className={styles.labelPhase} aria-hidden={leaving || undefined}>
      <TrashIcon />
      Delete {count}
    </span>
  );
}

interface Toast {
  ids: string[];
  key: number;
}

function UndoToast({ toast, leaving, onUndo, onLeft }: { toast: Toast; leaving: boolean; onUndo: () => void; onLeft: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const left = useRef(onLeft);
  left.current = onLeft;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const anim = prefersReducedMotion()
      ? el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 })
      : el.animate([{ opacity: 0, filter: "blur(4px)", transform: "translateY(6px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: TOAST.duration, easing: TOAST.easing });
    return () => anim.cancel();
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!leaving || !el) return;
    const anim = el.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, prefersReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" }], { duration: 250, easing: "ease-out", fill: "forwards" });
    anim.onfinish = () => left.current();
    return () => anim.cancel();
  }, [leaving]);
  const n = toast.ids.length;
  return (
    <div ref={ref} className={styles.toast}>
      <span role="status">
        {n} conversation{n === 1 ? "" : "s"} deleted
      </span>
      <button type="button" className={cx(styles.button, styles.ghost)} onClick={onUndo}>
        Undo
      </button>
    </div>
  );
}

export function BlackHoleDemo() {
  const hole = useRef<BlackHoleHandle>(null);
  const rows = useRef(new Map<string, HTMLLIElement>());
  const mounted = useRef(false);
  const [items, setItems] = useState(() => INBOX.map((m) => m.id));
  const [leaving, setLeaving] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>(PRESELECTED);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [leavingToast, setLeavingToast] = useState<Toast | null>(null);
  const restoring = useRef<string[] | null>(null);

  useEffect(() => {
    mounted.current = true;
  }, []);

  async function remove() {
    if (busy || !selected.length || !hole.current) return;
    const ids = INBOX.filter((m) => selected.includes(m.id)).map((m) => m.id);
    setBusy(true);
    await hole.current.swallow(ids.map((id) => rows.current.get(id)).filter((el): el is HTMLLIElement => !!el));
    setLeaving(ids);
    setItems((list) => list.filter((id) => !ids.includes(id)));
    setSelected([]);
    setToast({ ids, key: Date.now() });
    setBusy(false);
  }

  function undo() {
    if (!toast || busy) return;
    restoring.current = toast.ids;
    setLeavingToast(toast);
    setToast(null);
    setLeaving((list) => list.filter((id) => !toast.ids.includes(id)));
    setItems((list) => INBOX.filter((m) => list.includes(m.id) || toast.ids.includes(m.id)).map((m) => m.id));
    setBusy(true);
  }

  // The restored rows are back in the DOM: hide them before paint and let the hole release them once they have room.
  useLayoutEffect(() => {
    const ids = restoring.current;
    if (!ids || !hole.current) return;
    restoring.current = null;
    void hole.current.release(ids.map((id) => rows.current.get(id)).filter((el): el is HTMLLIElement => !!el)).then(() => setBusy(false));
  }, [items]);

  const shown = INBOX.filter((m) => items.includes(m.id) || leaving.includes(m.id));

  return (
    <div className={styles.demo} data-inbox="true">
      <div className={styles.panel}>
        <div className={styles.head}>
          <span className={styles.title}>Inbox</span>
          {selected.length > 0 && (
            <div>
              <button type="button" className={cx(styles.button, styles.secondary)} disabled={busy} onClick={() => void remove()}>
                <DeleteLabel count={selected.length} />
              </button>
            </div>
          )}
        </div>
        <BlackHole ref={hole}>
          <ul
            className={styles.list}
            onKeyDown={(e) => {
              if (e.key !== "Delete" && e.key !== "Backspace") return;
              e.preventDefault();
              void remove();
            }}
          >
            {shown.map((mail) => (
              <Row
                key={mail.id}
                mail={mail}
                on={selected.includes(mail.id)}
                disabled={busy}
                appear={mounted.current}
                leaving={leaving.includes(mail.id)}
                onToggle={() => setSelected((list) => (list.includes(mail.id) ? list.filter((id) => id !== mail.id) : [...list, mail.id]))}
                onLeft={() => setLeaving((list) => list.filter((id) => id !== mail.id))}
                register={(el) => {
                  if (el) rows.current.set(mail.id, el);
                  else rows.current.delete(mail.id);
                }}
              />
            ))}
          </ul>
        </BlackHole>
      </div>
      <div className={styles.status}>
        {leavingToast && <UndoToast key={leavingToast.key} toast={leavingToast} leaving onUndo={() => {}} onLeft={() => setLeavingToast(null)} />}
        {toast && <UndoToast key={toast.key} toast={toast} leaving={false} onUndo={undo} onLeft={() => {}} />}
      </div>
    </div>
  );
}
