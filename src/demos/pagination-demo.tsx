import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { Pagination } from "@/components/pui/pagination/pagination";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./pagination-demo.module.css";

const PAGE_SIZE = 10;
const PAGE_COUNT = 6;

// New numbers rise in from below (or drop in from above when going back) and the old ones leave the other way.
const rangeMotion: Variants = {
  enter: (direction: number) => ({ opacity: 0, y: `${0.35 * direction}em`, filter: `blur(${motionTokens.blur.soft}px)` }),
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] } },
  exit: (direction: number) => ({ opacity: 0, y: `${-0.3 * direction}em`, filter: `blur(${motionTokens.blur.subtle}px)`, transition: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } }),
};
const reducedRangeMotion: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: motionTokens.duration.instant } },
  exit: { opacity: 0, transition: { duration: motionTokens.duration.instant } },
};

/** The uiarc Pagination preview: "Showing projects 11–20" above a six page pager that starts on page 2. */
export function PaginationDemo() {
  const reduced = useReducedMotion() ?? false;
  const [page, setPage] = useState(2);
  const [direction, setDirection] = useState(1);
  const shown = `${(page - 1) * PAGE_SIZE + 1}–${page * PAGE_SIZE}`;

  return (
    <div className={styles.canvas}>
      <div className={styles.stack}>
        <p className={styles.muted}>
          Showing projects{" "}
          <span className={styles.range}>
            <span className={styles.sizer} aria-hidden="true">
              00–00
            </span>
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.span key={shown} custom={direction} variants={reduced ? reducedRangeMotion : rangeMotion} initial="enter" animate="center" exit="exit">
                {shown}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>
        <Pagination
          page={page}
          pageCount={PAGE_COUNT}
          onPageChange={(next) => {
            setDirection(next >= page ? 1 : -1);
            setPage(next);
          }}
          label="Projects pages"
        />
      </div>
    </div>
  );
}
