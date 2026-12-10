import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/pui/dialog/dialog";
import styles from "./dialog-demo.module.css";

/** The uiarc.dev Dialog preview: Review changes opens Publish workspace, and either action closes it. */
export function DialogDemo() {
  return (
    <div className={styles.demo}>
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" className={`${styles.button} ${styles.primary}`}>Review changes</button>
        </DialogTrigger>
        <DialogContent title="Publish workspace" description="Your team will see these changes immediately.">
          <div className={styles.stack}>
            <p className={styles.caption}>Three files are ready to publish. You can still revise them later.</p>
            <div className={styles.actions}>
              <DialogClose asChild><button type="button" className={styles.button}>Keep editing</button></DialogClose>
              <DialogClose asChild><button type="button" className={`${styles.button} ${styles.primary}`}>Publish now</button></DialogClose>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <span className={styles.muted}>Opens a focused decision surface</span>
    </div>
  );
}
