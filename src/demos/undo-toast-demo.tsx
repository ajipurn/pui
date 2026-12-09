import { useState } from "react";
import { UndoToast, UndoToastRow, UndoToastRowAction } from "@/components/pui/undo-toast/undo-toast";
import { ArchiveIcon, InboxIcon, RotateCcwIcon, TrashIcon } from "@/components/pui/undo-toast/icons";
import styles from "@/components/pui/undo-toast/demo.module.css";
import { THREADS, type Thread } from "./undo-toast-data";

/** Nothing is sent: the commit is a short simulated request. */
const simulateCommit = () => new Promise<void>((resolve) => setTimeout(resolve, 400));

/** The docs preview at its own width: an inbox whose rows archive or delete with a second chance. */
export function UndoToastDemo() {
  const [threads, setThreads] = useState<readonly Thread[]>(THREADS);
  const dirty = threads.length !== THREADS.length;
  return (
    <div className={styles.demo} style={{ width: "min(521.625px, 100%)" }}>
      <section className={styles.card} aria-labelledby="undo-toast-demo-title">
        <header className={styles.header}>
          <h3 id="undo-toast-demo-title" className={styles.heading}>
            Inbox
          </h3>
          <button
            type="button"
            className={styles.reset}
            disabled={!dirty}
            aria-hidden={!dirty}
            tabIndex={dirty ? 0 : -1}
            data-visible={dirty || undefined}
            onClick={() => setThreads(THREADS)}
          >
            <RotateCcwIcon />
            Refill inbox
          </button>
        </header>
        <UndoToast
          style={{ paddingBottom: 76 }}
          label="Conversations"
          items={threads}
          onItemsChange={setThreads}
          getKey={(t) => t.id}
          noun={["conversation", "conversations"]}
          onCommit={simulateCommit}
          empty={
            <div className={styles.empty}>
              <InboxIcon />
              <span>All caught up</span>
            </div>
          }
          renderItem={(t, { remove }) => (
            <UndoToastRow
              label={`${t.from}, ${t.subject}`}
              unread={t.unread}
              leading={<img className={styles.avatar} src={t.avatar} alt="" width={36} height={36} draggable={false} />}
              title={
                <span className={styles.titleLine}>
                  <span className={styles.name}>{t.from}</span>
                  <span className={styles.subject}>{t.subject}</span>
                </span>
              }
              description={t.preview}
              meta={t.time}
              shortcuts={{ e: () => remove("archive"), Backspace: () => remove("delete"), Delete: () => remove("delete") }}
              actions={
                <>
                  <UndoToastRowAction label="Archive" icon={<ArchiveIcon />} onClick={() => remove("archive")} />
                  <UndoToastRowAction label="Delete" icon={<TrashIcon />} onClick={() => remove("delete")} />
                </>
              }
            />
          )}
        />
      </section>
      <p className={styles.note}>Archive a few in a row, then undo with the button or ⌘Z. Nothing is sent.</p>
    </div>
  );
}
