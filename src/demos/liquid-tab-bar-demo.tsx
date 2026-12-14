import { useId, useLayoutEffect, useRef, useState } from "react";
import { IconBookmark, IconHome, IconMessageCircle, IconUser } from "@tabler/icons-react";
import type { ControlSize } from "@/components/pui/lib/field";
import { useReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import { LiquidTabBar, liquidPanelId, liquidTabId, type LabelMode, type LiquidTab } from "@/components/pui/liquid-tab-bar/liquid-tab-bar";
import { MORPH_EASING } from "@/components/pui/liquid-tab-bar/motion";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import styles from "./liquid-tab-bar-demo.module.css";

const TABS: LiquidTab[] = [
  {
    value: "home",
    label: "Home",
    icon: <IconHome stroke={1.75} aria-hidden="true" />,
  },
  {
    value: "saved",
    label: "Saved",
    icon: <IconBookmark stroke={1.75} aria-hidden="true" />,
  },
  {
    value: "inbox",
    label: "Inbox",
    badge: 2,
    badgeLabel: "2 unread",
    icon: <IconMessageCircle stroke={1.75} aria-hidden="true" />,
  },
  {
    value: "profile",
    label: "Profile",
    icon: <IconUser stroke={1.75} aria-hidden="true" />,
  },
];

const SIZES: { value: ControlSize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
  { value: "lg", label: "lg" },
];

const NOTES: Record<string, string> = { home: "Your feed", saved: "3 saved places", inbox: "2 unread messages", profile: "Your profile" };

const MODES: { value: LabelMode; label: string }[] = [
  { value: "active", label: "Active label" },
  { value: "always", label: "All labels" },
  { value: "none", label: "Icons only" },
];

/**
 * The selected tab's panel. A new note rises in on the morph spring while the old one lifts out and fades over
 * 140 ms, both in the same grid cell; reduced motion keeps the fade and drops the travel.
 */
function PanelNote({ base, tab, reduced }: { base: string; tab: string; reduced: boolean }) {
  const [notes, setNotes] = useState([{ tab, leaving: false }]);
  const current = notes[notes.length - 1];
  if (current.tab !== tab) setNotes([...notes.filter((n) => !n.leaving).map((n) => ({ ...n, leaving: true })), { tab, leaving: false }]);
  const els = useRef(new Map<string, HTMLParagraphElement>());
  const animated = useRef(new Set<string>([tab]));

  useLayoutEffect(() => {
    for (const n of notes) {
      const el = els.current.get(n.tab);
      const key = `${n.tab}:${n.leaving}`;
      if (!el || animated.current.has(key)) continue;
      animated.current.add(key);
      if (n.leaving) {
        const frames = reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-4px)" }];
        el.animate(frames, { duration: 140, easing: "ease-out", fill: "forwards" }).onfinish = () => {
          animated.current.delete(key);
          setNotes((all) => all.filter((m) => m !== n));
        };
      } else {
        animated.current.delete(`${n.tab}:true`);
        for (const a of el.getAnimations()) a.cancel();
        if (!reduced) el.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 550, easing: MORPH_EASING, fill: "backwards" });
      }
    }
  }, [notes, reduced]);

  return (
    <div className={styles.noteRow}>
      {notes.map((n) => (
        <p
          key={n.tab}
          ref={(el) => {
            if (el) els.current.set(n.tab, el);
            else els.current.delete(n.tab);
          }}
          id={liquidPanelId(base, n.tab)}
          role="tabpanel"
          aria-labelledby={liquidTabId(base, n.tab)}
          aria-hidden={n.leaving || undefined}
          className={styles.note}
        >
          {NOTES[n.tab]}
        </p>
      ))}
    </div>
  );
}

/** The docs preview at its own width: a four-tab bar, its panel note, and the label mode and size switches. */
export function LiquidTabBarDemo() {
  const base = useId();
  const reduced = useReducedMotion();
  const [tab, setTab] = useState("home");
  const [mode, setMode] = useState<LabelMode>("active");
  const [size, setSize] = useState<ControlSize>("lg");

  return (
    <div className={styles.demo}>
      <div className={styles.stage}>
        <LiquidTabBar id={base} tabs={TABS} value={tab} onValueChange={setTab} labels={mode} size={size} />
        <PanelNote base={base} tab={tab} reduced={reduced} />
      </div>
      <div className={styles.modes}>
        <SegmentedControl label="Tab labels" options={MODES} value={mode} onValueChange={setMode} />
        <SegmentedControl label="Bar size" options={SIZES} value={size} onValueChange={setSize} />
      </div>
    </div>
  );
}
