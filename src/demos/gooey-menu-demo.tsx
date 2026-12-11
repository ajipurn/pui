import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { GooeyMenu, type GooeyMenuItem } from "@/components/pui/gooey-menu/gooey-menu";
import { MORPH_EASING } from "@/components/pui/gooey-menu/motion";
import { useReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import styles from "@/components/pui/gooey-menu/demo.module.css";

const icon = (children: ReactNode) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS = {
  note: icon(
    <>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>,
  ),
  task: icon(
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="m16 9-5.5 5.5L8 12" />
    </>,
  ),
  photo: icon(
    <>
      <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
      <circle cx="12" cy="13" r="3" />
    </>,
  ),
  voice: icon(
    <>
      <path d="M12 19v3" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <rect x="9" y="2" width="6" height="13" rx="3" />
    </>,
  ),
};

type Kind = keyof typeof ICONS;

/** What each action creates on the board. */
const CREATES: Record<Kind, { label: string; title: string }> = {
  note: { label: "Note", title: "Standup notes" },
  task: { label: "Task", title: "Review launch checklist" },
  photo: { label: "Photo", title: "Whiteboard sketch" },
  voice: { label: "Voice memo", title: "Voice memo, 0:42" },
};

interface Row {
  id: number;
  kind: Kind;
  title: string;
  meta: string;
  /** Created here: its icon takes the accent. */
  fresh?: boolean;
  leaving?: boolean;
}

const START: Row[] = [
  { id: 1, kind: "task", title: "Review launch checklist", meta: "9:40" },
  { id: 2, kind: "note", title: "Standup notes", meta: "9:05" },
];

const MAX_ROWS = 4;

/**
 * The board's list. A new row drops in from 10px above out of a 2px blur while the rows below glide down on the
 * morph spring; a row pushed past four fades out where it was. Reduced motion swaps rows at once.
 */
function ActivityList({ rows, onDropped, reduced }: { rows: Row[]; onDropped: (id: number) => void; reduced: boolean }) {
  const list = useRef<HTMLUListElement>(null);
  const els = useRef(new Map<number, HTMLLIElement>());
  const tops = useRef(new Map<number, number>());

  useLayoutEffect(() => {
    const next = new Map<number, number>();
    for (const row of rows) {
      const el = els.current.get(row.id);
      if (!el) continue;
      const before = tops.current.get(row.id);
      if (row.leaving) {
        if (el.dataset.leaving) continue;
        el.dataset.leaving = "true";
        // Pop the leaving row out of flow where it stood, then fade it.
        Object.assign(el.style, { position: "absolute", left: "0", right: "0", top: `${before ?? el.offsetTop}px` });
        const fadeOut = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced ? 0 : 140, easing: "ease-out", fill: "forwards" });
        fadeOut.onfinish = () => onDropped(row.id);
        continue;
      }
      const top = el.offsetTop;
      next.set(row.id, top);
      if (reduced) continue;
      if (before === undefined && tops.current.size > 0) {
        el.animate([{ opacity: 0, filter: "blur(2px)", transform: "translateY(-10px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: 550, easing: MORPH_EASING });
      } else if (before !== undefined && before !== top) {
        el.animate([{ transform: `translateY(${before - top}px)` }, { transform: "none" }], { duration: 550, easing: MORPH_EASING });
      }
    }
    tops.current = next;
  }, [rows, reduced, onDropped]);

  return (
    <ul ref={list} className={styles.list} aria-live="polite">
      {rows.map((row) => (
        <li
          key={row.id}
          ref={(el) => {
            if (el) els.current.set(row.id, el);
            else els.current.delete(row.id);
          }}
          className={styles.row}
          aria-hidden={row.leaving || undefined}
        >
          <span className={styles.rowIcon} data-fresh={row.fresh || undefined} aria-hidden="true">
            {ICONS[row.kind]}
          </span>
          <span className={styles.rowTitle}>{row.title}</span>
          <span className={styles.rowMeta}>{row.meta}</span>
        </li>
      ))}
    </ul>
  );
}

/** The docs preview at its own width: a "Today" board whose gooey menu adds items to the list. */
export function GooeyMenuDemo() {
  const reduced = useReducedMotion();
  const [rows, setRows] = useState<Row[]>(START);
  const nextId = useRef(START.length + 1);

  const create = (kind: Kind) =>
    setRows((all) => {
      const live = [{ id: nextId.current++, kind, title: CREATES[kind].title, meta: "Just now", fresh: true }, ...all.filter((r) => !r.leaving)];
      return [...live.slice(0, MAX_ROWS), ...live.slice(MAX_ROWS).map((r) => ({ ...r, leaving: true })), ...all.filter((r) => r.leaving)];
    });
  const dropped = useRef((id: number) => setRows((all) => all.filter((r) => r.id !== id))).current;

  const items: GooeyMenuItem[] = (Object.keys(CREATES) as Kind[]).map((kind) => ({ label: CREATES[kind].label, icon: ICONS[kind], onSelect: () => create(kind) }));

  return (
    <div className={styles.demo}>
      <div className={styles.board}>
        <h3 className={styles.heading}>Today</h3>
        <ActivityList rows={rows} onDropped={dropped} reduced={reduced} />
        <div className={styles.fab}>
          <GooeyMenu items={items} />
        </div>
      </div>
    </div>
  );
}
