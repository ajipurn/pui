import { CelebrateButton } from "@/components/pui/celebrate-button/celebrate-button";
import styles from "@/components/pui/celebrate-button/demo.module.css";

/** A simulated publish: the action resolves after 900ms, as in the docs preview. */
const publishSite = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

/** The docs preview at its own width. */
export function CelebrateButtonDemo() {
  return (
    <div className={styles.demo} data-demo="celebrate-button">
      <CelebrateButton onAction={publishSite} pendingLabel="Publishing" successLabel="Published">
        Publish site
      </CelebrateButton>
    </div>
  );
}
