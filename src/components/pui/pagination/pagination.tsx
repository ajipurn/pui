"use client";

import { motion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, type LucideIcon } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "../button/button";
import { Select } from "../select/select";
import { useScrollStrip } from "../lib/scroll-strip";
import "../lib/pui-foundation.css";
import s from "./pagination.module.css";

const PageButton = motion.create(Button);
const JUMP = 5;
const PAGE_SIZES = [10, 25, 50, 100];

type Slot = { page: number } | { gap: "start" | "end" };

/** Every page up to seven; past that the first, the last and a window around the current page,
 *  with a gap for each run of hidden pages. Always seven slots, so the strip keeps its width. */
function slots(page: number, count: number): Slot[] {
  const pages = count <= 7 ? Array.from({ length: count }, (_, i) => i + 1)
    : page <= 4 ? [1, 2, 3, 4, 5, count]
    : page >= count - 3 ? [1, count - 4, count - 3, count - 2, count - 1, count]
    : [1, page - 1, page, page + 1, count];
  return pages.flatMap((number, i): Slot[] => i > 0 && number - pages[i - 1] > 1
    ? [{ gap: pages[i - 1] === 1 ? "start" : "end" }, { page: number }]
    : [{ page: number }]);
}

interface PaginationBaseProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
  messages?: {
    previous?: string;
    next?: string;
    back?: string;
    forward?: string;
    page?: (number: number) => string;
    pageSize?: string;
    perPage?: (size: number) => string;
  };
}

/** Rows per page appear only with both the size and its handler. */
type PageSizeProps =
  | { pageSize?: never; pageSizes?: never; onPageSizeChange?: never }
  | { pageSize: number; pageSizes?: readonly number[]; onPageSizeChange: (size: number) => void };

export type PaginationProps = PaginationBaseProps & PageSizeProps;

export function Pagination({ page, pageCount, onPageChange, label = "Pagination", size = "sm", disabled, className, messages,
  pageSize, pageSizes = PAGE_SIZES, onPageSizeChange }: PaginationProps) {
  const reduced = useReducedMotion();
  const total = Number.isFinite(pageCount) ? Math.max(0, Math.floor(pageCount)) : 0;
  const strip = useScrollStrip(total > 0);
  const active = Number.isFinite(page) ? Math.max(1, Math.min(total, Math.floor(page))) : 1;
  const step = (by: number, name: string, Icon: LucideIcon) => {
    const target = Math.max(1, Math.min(total, active + by));
    return (
      <IconButton variant="ghost" size={size} aria-label={name} disabled={disabled || target === active}
        className={Math.abs(by) === JUMP ? s.jump : undefined}
        onClick={() => onPageChange(target)}><Icon size="1.2em" /></IconButton>
    );
  };
  // Keep the first row of the current page in view at the new size.
  const resize = (next: number) => {
    if (!pageSize || !onPageSizeChange || next === pageSize) return;
    const first = (active - 1) * pageSize;
    onPageSizeChange(next);
    onPageChange(Math.floor(first / next) + 1);
  };
  const perPage = messages?.perPage ?? ((rows: number) => rows + " per page");
  return (
    <nav className={[s.nav, className].filter(Boolean).join(" ")} aria-label={label} data-slot="pagination">
      {total > 0 && <>
        {pageSize !== undefined && (
          <Select variant="quiet" size={size} label={messages?.pageSize ?? "Rows per page"} hideLabel disabled={disabled}
            rootClassName={s.size} value={String(pageSize)} onValueChange={(next) => resize(Number(next))}
            options={[...new Set([...pageSizes, pageSize])].sort((a, b) => a - b)
              .map((rows) => ({ value: String(rows), label: perPage(rows) }))} />
        )}
        <div className={s.pager}>
          {step(-JUMP, messages?.back ?? "Back " + JUMP + " pages", ChevronsLeft)}
          {step(-1, messages?.previous ?? "Previous page", ChevronLeft)}
          <motion.div layoutScroll className={s.numbers} ref={strip}>
            {slots(active, total).map((slot, i) => "gap" in slot
              ? <motion.span layout={reduced ? false : "position"} layoutDependency={i}
                  transition={motionTokens.spring.morph} key={slot.gap} aria-hidden className={s.gap}>…</motion.span>
              : <PageButton layout={reduced ? false : "position"} layoutDependency={i}
                  transition={motionTokens.spring.morph}
                  variant={slot.page === active ? "primary" : "ghost"} size={size} key={slot.page}
                  aria-current={slot.page === active ? "page" : undefined} className={s.page} disabled={disabled}
                  aria-label={messages?.page?.(slot.page) ?? "Page " + slot.page}
                  onClick={() => { if (slot.page !== active) onPageChange(slot.page); }}>{slot.page}</PageButton>)}
          </motion.div>
          {step(1, messages?.next ?? "Next page", ChevronRight)}
          {step(JUMP, messages?.forward ?? "Forward " + JUMP + " pages", ChevronsRight)}
        </div>
      </>}
    </nav>
  );
}
