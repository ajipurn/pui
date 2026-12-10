import { useLayoutEffect, useRef, useState } from "react";
import { ChevronRight, FileText, Folder } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Breadcrumb } from "@/components/pui/breadcrumb/breadcrumb";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./breadcrumb-demo.module.css";

interface Page {
  label: string;
  pages?: readonly Page[];
}

const designReview: Page = { label: "Design review", pages: [{ label: "Motion pass" }, { label: "Final copy" }] };
const arcLaunch: Page = { label: "Arc launch", pages: [designReview, { label: "Release notes" }] };
const projects: Page = { label: "Projects", pages: [arcLaunch, { label: "Billing", pages: [{ label: "Invoices" }, { label: "Plans" }] }] };

/** The uiarc Breadcrumb preview: a small file browser that opens on Projects › Arc launch › Design review. Rows drill in, crumbs climb back out. */
export function BreadcrumbDemo() {
  const reduced = useReducedMotion() ?? false;
  const [path, setPath] = useState<readonly Page[]>([projects, arcLaunch, designReview]);
  const current = path[path.length - 1];
  const pathKey = path.map((page) => page.label).join("/");

  // The frame animates to the path's whole-pixel height, so a crumb that wraps onto a new line grows the card smoothly.
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const measure = () => setHeight(inner.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.demo}>
      <motion.div className={styles.frame} initial={false} animate={{ height }} transition={reduced ? { duration: 0 } : motionTokens.spring.smooth}>
        <div ref={innerRef} className={styles.frameInner}>
          <Breadcrumb items={path.map((page, index) => ({ label: page.label, onClick: () => setPath(path.slice(0, index + 1)) }))} />
        </div>
      </motion.div>
      <div className={styles.pages}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: reduced ? motionTokens.duration.instant : motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } }}
            exit={{ opacity: 0, transition: reduced ? { duration: 0 } : { duration: motionTokens.duration.instant, ease: [...motionTokens.ease.standard] } }}
          >
            {current.pages ? (
              <ul className={styles.list} aria-label={`Pages in ${current.label}`}>
                {current.pages.map((page) => {
                  const Icon = page.pages ? Folder : FileText;
                  return (
                    <li key={page.label}>
                      <button type="button" className={styles.row} onClick={() => setPath([...path, page])}>
                        <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>{page.label}</span>
                        <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className={styles.empty}>No pages inside {current.label}</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
