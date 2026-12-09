import { useEffect, useRef, useState } from "react";
import { MorphLoader, type MorphStatus, type MorphVariant } from "@/components/pui/morph-loader/morph-loader";
import { ShapeSegment } from "@/components/pui/morph-loader/shape-segment";
import styles from "@/components/pui/morph-loader/demo.module.css";

const REDUCE = "(prefers-reduced-motion: reduce)";

/** The docs preview: a 72px loader, a shape picker, and Succeed / Fail that settle it for 1.7s. */
export function MorphLoaderDemo() {
  const [variant, setVariant] = useState<MorphVariant>("dots");
  const [status, setStatus] = useState<MorphStatus>("loading");
  const [reduced, setReduced] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      clearTimeout(timer.current);
    };
  }, []);

  const settle = (next: MorphStatus) => {
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("loading"), 1700);
  };

  return (
    <div className={styles.demo}>
      <div className={styles.stage}>
        <MorphLoader variant={variant} status={status} size={72} successLabel="Published" errorLabel="Publish failed" />
      </div>
      <div className={styles.controls}>
        <ShapeSegment value={variant} onChange={setVariant} reduced={reduced} />
        <div className={styles.actions}>
          <button type="button" className={styles.action} disabled={status !== "loading"} onClick={() => settle("success")}>
            Succeed
          </button>
          <button type="button" className={styles.action} disabled={status !== "loading"} onClick={() => settle("error")}>
            Fail
          </button>
        </div>
      </div>
    </div>
  );
}
