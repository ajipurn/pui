import { CircleQuestionMark } from "lucide-react";
import { Tooltip } from "@/components/pui/tooltip/tooltip";
import styles from "./tooltip-demo.module.css";

/** The uiarc.dev preview: a help icon whose tooltip says who can see the project, above a hint to hover or focus it. */
export function TooltipDemo() {
  return (
    <div className={styles.preview}>
      <Tooltip content="Only workspace members can see this project">
        <span className={styles.tipButton} tabIndex={0} aria-label="Project visibility information">
          <CircleQuestionMark size={16} aria-hidden="true" />
        </span>
      </Tooltip>
      <span className={styles.muted}>Hover or focus the icon</span>
    </div>
  );
}
