import { useState } from "react";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/pui/drawer/drawer";
import styles from "./drawer-demo.module.css";

const FACTS = [["Owner", "Emma Collins"], ["Due", "Oct 16"], ["Status", "In review"]] as const;

/** The uiarc.dev Drawer preview: Open details slides Launch details in from the right edge of the stage, its container. */
export function DrawerDemo() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  return (
    <div className={styles.demo}>
      <div ref={setStage} className={styles.stage}>
        <Drawer>
          <DrawerTrigger asChild>
            <button type="button" className={styles.button}>Open details</button>
          </DrawerTrigger>
          <DrawerContent container={stage} title="Launch details" description="Northwind onboarding refresh">
            <dl className={styles.facts}>
              {FACTS.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
            </dl>
            <DrawerClose asChild>
              <button type="button" className={`${styles.button} ${styles.primary} ${styles.done}`}>Done</button>
            </DrawerClose>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}
