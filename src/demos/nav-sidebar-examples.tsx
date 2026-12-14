import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  IconActivity, IconBook, IconDatabase, IconHome, IconKey, IconLayoutSidebarLeftExpand, IconMenu, IconRocket,
  IconServer, IconSettings, IconSitemap, IconStack2, IconUsers,
} from "@tabler/icons-react";
import { Badge } from "@/components/pui/badge/badge";
import { IconButton } from "@/components/pui/button/button";
import { PuiProvider, type PuiLinkProps } from "@/components/pui/lib/pui-provider";
import { NavSidebar, NavSidebarSheet, type NavSidebarGroup, type NavSidebarLink, type NavSidebarProps } from "@/components/pui/nav-sidebar/nav-sidebar";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import { Account } from "./nav-sidebar-demo";
import styles from "./nav-sidebar-demo.module.css";

const icon = { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" } as const;

/** A dashboard's navigation: a main list with a folder, titled groups, a badge, and no search or views. */
const GROUPS: NavSidebarGroup[] = [
  {
    items: [
      { label: "Overview", href: "/", icon: <IconHome {...icon} /> },
      {
        label: "Projects",
        icon: <IconStack2 {...icon} />,
        children: [
          { label: "All projects", href: "/projects", badge: 14 },
          { label: "Archived", href: "/projects/archived" },
        ],
      },
      { label: "Deployments", href: "/deployments", icon: <IconRocket {...icon} />, badge: 3, unread: true },
      { label: "Activity", href: "/activity", icon: <IconActivity {...icon} /> },
    ],
  },
  {
    title: "Infrastructure",
    items: [
      { label: "Workers", href: "/workers", icon: <IconServer {...icon} />, badge: <Badge size="sm" tone="success">Live</Badge> },
      { label: "Queues", href: "/queues", icon: <IconSitemap {...icon} />, badge: 12 },
      { label: "Databases", href: "/databases", icon: <IconDatabase {...icon} /> },
    ],
  },
  {
    title: "Team",
    items: [
      { label: "Members", href: "/team", icon: <IconUsers {...icon} /> },
      { label: "API keys", href: "/api-keys", icon: <IconKey {...icon} /> },
    ],
  },
];

const SECONDARY: NavSidebarLink[] = [
  { label: "Settings", href: "/settings", icon: <IconSettings {...icon} /> },
  { label: "Docs", href: "/docs", icon: <IconBook {...icon} /> },
];

const TITLES = new Map([...GROUPS.flatMap((g) => g.items.flatMap((i) => ("children" in i ? i.children : [i]))), ...SECONDARY].map((l) => [l.href, l.label]));

/** A stand-in for the app's router link, set once on PuiProvider: links navigate inside the example. */
const Navigate = createContext<(href: string) => void>(() => {});

function RouterLink({ href, onClick, ...props }: PuiLinkProps) {
  const navigate = useContext(Navigate);
  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}

/** The frame's width, standing in for the app's media query. `null` until measured, which counts as wide. */
function useWidth(el: HTMLElement | null) {
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);
  return width;
}

function Brand() {
  return (
    <span className={styles.brand}>
      <span aria-hidden className={styles.logo}>
        <svg viewBox="0 0 24 24" width="13" height="13">
          <path fill="currentColor" d="M12 2.5 22.5 21h-6.2L12 13.4 7.7 21H1.5z" />
        </svg>
      </span>
      Northwind
    </span>
  );
}

/** The footer slot: the app's own status widget above the account. */
function Footer() {
  return (
    <>
      <div className={styles.workers}>
        <span className={styles.workersText}>
          3 of 4 workers
          <span className={styles.workersMeta}>12 jobs queued</span>
        </span>
        <Badge size="sm" tone="success" dot>
          Healthy
        </Badge>
      </div>
      <Account name="Livia Saris" email="livia@northwind.dev" />
    </>
  );
}

/**
 * A dashboard's sidebar mode: a logo, the main links with a folder, titled groups, a badge and the footer slot, links through the
 * app's router link. The responsive recipe: from 600px (the frame's width here) the sidebar is a column that hides with `onHide`; below, a menu button
 * opens it in a NavSidebarSheet with `onClose`. The app owns the breakpoint and the open states.
 */
export function Examples() {
  const [current, setCurrent] = useState("/projects");
  const [size, setSize] = useState("desktop");
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const width = useWidth(frame);
  const wide = width === null || width >= 600;
  const [column, setColumn] = useState(true);
  const [sheet, setSheet] = useState(false);
  const hideRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);

  // The sheet closes when the layout grows wide, and when a link in it navigates.
  useEffect(() => {
    if (wide) setSheet(false);
  }, [wide]);
  useEffect(() => setSheet(false), [current]);

  // The hide button is about to go inert (or the show button to vanish): hand focus to the other one.
  const fold = (open: boolean) => {
    setColumn(open);
    requestAnimationFrame(() => (open ? hideRef : showRef).current?.focus());
  };

  const sidebar = (place: Pick<NavSidebarProps, "onHide" | "hideButtonRef" | "onClose">) => (
    <NavSidebar current={current} header={<Brand />} groups={GROUPS} secondary={SECONDARY} footer={<Footer />} {...place} />
  );

  return (
    <Navigate.Provider value={setCurrent}>
      <PuiProvider link={RouterLink}>
        <div className={styles.stage}>
          <div className={styles.toolbar}>
            <SegmentedControl
              label="Frame width"
              size="sm"
              value={size}
              onValueChange={setSize}
              options={[
                { value: "desktop", label: "Desktop" },
                { value: "phone", label: "Phone" },
              ]}
            />
          </div>
          <div ref={setFrame} className={wide ? styles.frame : `${styles.frame} ${styles.narrow}`} style={size === "phone" ? { width: 390 } : undefined}>
            {wide ? (
              <div className={styles.rail} data-folded={column ? undefined : ""} inert={!column}>
                {sidebar({ onHide: () => fold(false), hideButtonRef: hideRef })}
              </div>
            ) : null}
            <div className={styles.page}>
              <div className={styles.bar}>
                {!wide ? (
                  <IconButton variant="ghost" size="sm" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => setSheet(true)}>
                    <IconMenu size={18} aria-hidden />
                  </IconButton>
                ) : !column ? (
                  <IconButton ref={showRef} variant="ghost" size="sm" aria-label="Show sidebar" onClick={() => fold(true)}>
                    <IconLayoutSidebarLeftExpand size={16} aria-hidden />
                  </IconButton>
                ) : null}
                Northwind
              </div>
              <main className={styles.body}>
                <h2 className={styles.title}>{TITLES.get(current)}</h2>
                <p className={styles.text}>{current}</p>
              </main>
            </div>
            <NavSidebarSheet open={sheet} onOpenChange={setSheet} container={frame}>
              {sidebar({ onClose: () => setSheet(false) })}
            </NavSidebarSheet>
          </div>
        </div>
      </PuiProvider>
    </Navigate.Provider>
  );
}
