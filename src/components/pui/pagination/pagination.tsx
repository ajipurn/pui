"use client";

import { motion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "../button/button";
import { useScrollStrip } from "../lib/scroll-strip";
import "../lib/pui-foundation.css";
import s from "./pagination.module.css";

const PageButton = motion.create(Button);

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
  size?: ButtonSize;
  className?: string;
  messages?: { previous?: string; next?: string; page?: (number: number) => string };
}

export function Pagination({ page, pageCount, onPageChange, label = "Pagination", size = "sm", className, messages }: PaginationProps) {
  const reduced = useReducedMotion();
  const total = Number.isFinite(pageCount) ? Math.max(0, Math.floor(pageCount)) : 0;
  const strip = useScrollStrip(total > 0);
  const active = Number.isFinite(page) ? Math.max(1, Math.min(total, Math.floor(page))) : 1;
  const first = Math.max(1, Math.min(active - 2, total - 4));
  return (
    <nav className={[s.nav, className].filter(Boolean).join(" ")} aria-label={label} data-slot="pagination">
      {total > 0 && <>
        <IconButton variant="ghost" size={size} aria-label={messages?.previous ?? "Previous page"}
          disabled={active === 1} onClick={() => onPageChange(active - 1)}><ChevronLeft size="1.2em" /></IconButton>
        <motion.div layoutScroll className={s.numbers} ref={strip}>
          {Array.from({ length: Math.min(5, total) }, (_, i) => {
            const number = first + i;
            return (
              <PageButton layout={reduced ? false : "position"} layoutDependency={i}
                transition={motionTokens.spring.morph}
                variant={number === active ? "primary" : "ghost"} size={size} key={number}
                aria-current={number === active ? "page" : undefined} className={s.page}
                aria-label={messages?.page?.(number) ?? "Page " + number}
                onClick={() => { if (number !== active) onPageChange(number); }}>{number}</PageButton>
            );
          })}
        </motion.div>
        <IconButton variant="ghost" size={size} aria-label={messages?.next ?? "Next page"}
          disabled={active === total} onClick={() => onPageChange(active + 1)}><ChevronRight size="1.2em" /></IconButton>
      </>}
    </nav>
  );
}
