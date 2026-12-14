import { useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconCheck, IconPlus } from "@tabler/icons-react";
import { Button } from "@/components/pui/button/button";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import { TextMorph } from "@/components/pui/text-morph/text-morph";
import styles from "./text-morph-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: "var(--pui-text-md)", letterSpacing: "-0.15px", lineHeight: "var(--pui-leading-compact)" };
const statuses = ["Publish", "Publishing", "Published"];
const blurred = `blur(${motionTokens.blur.subtle}px)`;

/** A display label that steps through publish states, and a Follow chip whose label morphs while its icon swaps. */
export function TextMorphDemo() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [following, setFollowing] = useState(false);
  return (
    <div className={styles.canvas} style={type}>
      <div className={styles.demo}>
        <TextMorph as="p" className={styles.display}>{statuses[step]}</TextMorph>
        <div className={styles.controls}>
          <Button variant="secondary" size="sm" onClick={() => setStep((current) => (current + 1) % statuses.length)}>Next status</Button>
          <button type="button" className={styles.chip} data-following={following} onClick={() => setFollowing((current) => !current)}>
            <span className={styles.icon} aria-hidden="true">
              <AnimatePresence initial={false}>
                {/* Timings read from uiarc's running animations: the new icon grows in on the snappy spring while the old one blurs out quickly. */}
                <motion.span
                  key={following ? "check" : "plus"}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, filter: blurred }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.6, filter: blurred, transition: { duration: motionTokens.duration.instant, ease: "easeOut" } }}
                  transition={reduced ? { duration: motionTokens.duration.instant, ease: "easeOut" } : { ...motionTokens.spring.snappy, opacity: { duration: motionTokens.duration.fast, ease: "easeOut" } }}
                >
                  {following ? <IconCheck aria-hidden="true" size={15} strokeWidth="var(--pui-icon-stroke, 2)" /> : <IconPlus aria-hidden="true" size={15} strokeWidth="var(--pui-icon-stroke, 2)" />}
                </motion.span>
              </AnimatePresence>
            </span>
            <TextMorph>{following ? "Following" : "Follow"}</TextMorph>
          </button>
        </div>
      </div>
    </div>
  );
}
