import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
} from "motion/react";
import { Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/pui/button/button";
import {
  SignaturePad,
  signatureToSvg,
  type InkStroke,
} from "@/components/pui/signature-pad/signature-pad";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./signature-pad-demo.module.css";

// uiarc's page typography, which its preview inherits: 15px body text, tracking and leading.
const type: CSSProperties = {
  fontSize: "var(--pui-text-base)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};

// Measured on uiarc: each view leaves rising 6px into a 4px blur and the next rises from 10px below, 0.2s on the enter curve,
// one after the other. Reduced motion keeps a 0.15s fade and the height jumps.
const enter = [...motionTokens.ease.enter] as [number, number, number, number];
const hidden: TargetAndTransition = {
  opacity: 0,
  y: 10,
  filter: `blur(${motionTokens.blur.soft}px)`,
};
const shown: TargetAndTransition = { opacity: 1, y: 0, filter: "blur(0px)" };
const gone: TargetAndTransition = {
  opacity: 0,
  y: -6,
  filter: `blur(${motionTokens.blur.soft}px)`,
};
/** How long "Signing" shows before the signed sheet replaces the pad, as measured on uiarc. */
const SIGNING_MS = 700;

/** The Signature pad preview from uiarc.dev: sign for Emma Collins, adopt the signature, and see it on the signed sheet. */
export function SignaturePadDemo() {
  const reduced = useReducedMotion() ?? false;
  const [strokes, setStrokes] = useState<InkStroke[]>([]);
  const [signing, setSigning] = useState(false);
  const [signed, setSigned] = useState(false);
  const [height, setHeight] = useState<number | "auto">("auto");
  const content = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useLayoutEffect(() => {
    const node = content.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setHeight(node.offsetHeight));
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer.current);
    };
  }, []);

  const adopt = () => {
    setSigning(true);
    timer.current = window.setTimeout(() => {
      setSigning(false);
      setSigned(true);
    }, SIGNING_MS);
  };
  const signAgain = () => {
    setStrokes([]);
    setSigned(false);
  };
  const swap = {
    initial: reduced ? { opacity: 0 } : hidden,
    animate: reduced ? { opacity: 1 } : shown,
    exit: reduced ? { opacity: 0 } : gone,
    transition: reduced
      ? { duration: motionTokens.duration.fast }
      : { duration: motionTokens.duration.standard, ease: enter },
  };

  return (
    <div className={styles.demo} style={type}>
      <motion.div
        className={styles.stage}
        initial={false}
        animate={{ height }}
        transition={reduced ? { duration: 0 } : motionTokens.spring.smooth}
      >
        <div ref={content}>
          <AnimatePresence mode="wait" initial={false}>
            {signed ? (
              <motion.div key="signed" className={styles.signed} {...swap}>
                <div className={styles.sheet}>
                  <img
                    className={styles.preview}
                    alt="Your signature"
                    src={`data:image/svg+xml;utf8,${encodeURIComponent(signatureToSvg(strokes))}`}
                  />
                  <span className={styles.rule} aria-hidden="true" />
                  <span className={styles.caption}>Emma Collins</span>
                </div>
                <div className={styles.footer}>
                  <p className={styles.done} role="status">
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    Signed
                  </p>
                  <Button variant="secondary" size="sm" onClick={signAgain}>
                    <RotateCcw
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Sign again
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="sign" className={styles.body} {...swap}>
                <SignaturePad
                  signer="Emma Collins"
                  fileName="emma-collins-signature"
                  onChange={setStrokes}
                />
                <div className={styles.footer}>
                  <span />
                  <Button
                    loading={signing}
                    disabled={!strokes.length}
                    onClick={adopt}
                  >
                    {signing ? "Signing" : "Adopt and sign"}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
