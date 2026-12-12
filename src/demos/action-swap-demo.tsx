import { useState } from "react";
import { Switch } from "@/components/pui/switch/switch";
import { Check, Plus, UserPlus, createLucideIcon } from "lucide-react";
import { ActionSwap, type ActionSwapState } from "@/components/pui/action-swap/action-swap";
import styles from "./action-swap-demo.module.css";

// The paper plane the uiarc preview draws: lucide's Send before v1 redrew it.
const Send = createLucideIcon("send", [
  ["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z", key: "plane" }],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "fold" }],
]);

/** One row of the demo. `request` makes the move into one state a network call that fails while the connection is lost. */
interface Row {
  title: string;
  detail: string;
  states: ActionSwapState[];
  /** Status line text for each state the row commits to. */
  announce: Record<string, string>;
  request?: { into: string; ms: number; failure: string };
}

const ROWS: Row[] = [
  {
    title: "Emma Collins",
    detail: "Design lead at Arc",
    states: [
      { id: "follow", label: "Follow", icon: <UserPlus size={16} /> },
      { id: "following", label: "Following", icon: <Check size={16} />, tone: "quiet" },
    ],
    announce: { following: "You’re following Emma Collins", follow: "You unfollowed Emma Collins" },
  },
  {
    title: "Designing calm interfaces",
    detail: "Article · 8 min read",
    states: [
      { id: "add", label: "Add to library", icon: <Plus size={16} />, tone: "quiet" },
      { id: "added", label: "Added", icon: <Check size={16} />, tone: "success" },
    ],
    announce: { added: "Saved to your library", add: "Removed from your library" },
    request: { into: "added", ms: 1100, failure: "Couldn’t save the article. Try again" },
  },
  {
    title: "Ava Mitchell",
    detail: "ava@example.com",
    states: [
      { id: "send", label: "Send invite", icon: <Send size={16} />, tone: "accent" },
      { id: "sent", label: "Sent", icon: <Check size={16} />, tone: "success", pendingLabel: "Sending", holdFor: 2200 },
    ],
    announce: { sent: "Invite sent to Ava Mitchell" },
    request: { into: "sent", ms: 1300, failure: "Couldn’t send the invite. Try again" },
  },
];

// Stands in for a network call.
const request = (ms: number, fail: boolean) => new Promise<void>((resolve, reject) => setTimeout(fail ? reject : resolve, ms));

/** Follow, save, and invite actions that each morph through their states, with a switch that makes the next requests fail. */
export function ActionSwapDemo() {
  const [lost, setLost] = useState(false);
  const [status, setStatus] = useState("");

  return (
    <div className={styles.preview}>
      <div className={styles.surface}>
        <div className={styles.list}>
          {ROWS.map((row) => (
            <div key={row.title} className={styles.row}>
              <span className={styles.avatar} aria-hidden>{row.title.split(" ").slice(0, 2).map(word => word[0]).join("")}</span>
              <span className={styles.text}>
                <strong>{row.title}</strong>
                <span>{row.detail}</span>
              </span>
              <ActionSwap
                size="sm"
                states={row.states}
                onAction={(next) => {
                  const work = row.request;
                  if (next.id !== work?.into) return;
                  const pending = request(work.ms, lost);
                  pending.catch(() => setStatus(work.failure));
                  return pending;
                }}
                onValueChange={(value) => {
                  const said = row.announce[value];
                  if (said) setStatus(said);
                }}
              />
            </div>
          ))}
          <Switch
            label="Simulate a lost connection"
            checked={lost}
            onCheckedChange={(next) => {
              setLost(next);
              setStatus(next ? "Connection lost: the next request will fail" : "Connection restored");
            }}
          />
        </div>
      </div>
      <div className={styles.status} role="status">
        {status}
      </div>
    </div>
  );
}
