// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: CSS modules instead of Tailwind; breakpoints follow the screen's own width (container queries) and the sheets cover the screen, not the viewport.
// The company, its people and activity, the workspaces and the sidebar's links come through props; tabs and the tooltip are pui's.
"use client";

import { type ComponentType, type ReactNode, type SVGProps, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Activity, Folder, Mail, Menu as MenuIcon, PanelLeftOpen, PanelRight, SquareCheck, Star, StickyNote, Users } from "@keyline-icons/react";
import { Star as StarFill, Zap as ZapFill } from "@keyline-icons/react/fill";
import { NavSidebarSheet } from "../../nav-sidebar/nav-sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../tabs/tabs";
import { Tooltip } from "../../tooltip/tooltip";
import { Details, Team } from "./details";
import { countOf, type CrmActivityGroup, type CrmBreadcrumb, type CrmCompanyRecord, type CrmPerson, type CrmWorkspace, cut, type Filter, kindsOf, type PersonId } from "./model";
import { CompanyLogo, cx, Logo, PeopleProvider, usePerson } from "./parts";
import { Sheet, SheetContent, SheetTitle } from "./sheet";
import { type CrmCompanyNav, Sidebar } from "./sidebar";
import { ALL, Empty, Filters, type Jump, Timeline } from "./timeline";
import s from "./crm-company.module.css";

export type { CrmActivityGroup, CrmActivityItem, CrmBreadcrumb, CrmCompanyRecord, CrmPerson, CrmWorkspace, PersonId, Rsvp, Stage, Strength } from "./model";
export type { CrmCompanyNav } from "./sidebar";
export { CrmFace } from "./parts";

/* -------------------------------------------------------------------------- */
/*  CRM company page (dashboard-pages/seventeen): one company record in a CRM. */
/*  The workspace sidebar on the page ground, then a sheet with the top bar,   */
/*  the record's header, pui's tabs over its timeline, and its details      */
/*  beside it. Below 1280px the details are a sheet, below 1024px the sidebar */
/*  is a drawer. The timeline folds by group, filters by type and opens each  */
/*  meeting's guest list.                                                      */
/* -------------------------------------------------------------------------- */

export interface CrmCompanyProps {
  /** The record the page shows: its facts, deal, lists and team. */
  company: CrmCompanyRecord;
  /** Everyone the page names, by id: your side and theirs. */
  people: Record<PersonId, CrmPerson>;
  /** The signed-in person's id in `people`: the sidebar's footer and the switcher's "Signed in as" line. */
  me: PersonId;
  /** What happened on the record, in groups from what's coming up back through the past. Tab and filter counts are counted from it. */
  activity: CrmActivityGroup[];
  /** Links in the top bar before the company's name, such as Companies / Customers. */
  breadcrumbs?: CrmBreadcrumb[];
  /** The sidebar's views of links, its pinned links and the current page. */
  nav: CrmCompanyNav;
  /** The workspaces in the sidebar's switcher. At least one. */
  workspaces: CrmWorkspace[];
  /** The current workspace's id. Pass it with `onWorkspaceChange` to own it; leave it out to let the screen keep it. */
  workspace?: string;
  /** The workspace the screen opens on when `workspace` is not passed. Defaults to the first. */
  defaultWorkspace?: string;
  onWorkspaceChange?: (id: string) => void;
  /** Adds "New workspace" to the switcher. */
  onCreateWorkspace?: () => void;
  /** Adds "Workspace settings" to the switcher. */
  onWorkspaceSettings?: () => void;
  /** Adds "Your profile" to the account menu. */
  onProfile?: () => void;
  /** Adds "Sign out" to the account menu. */
  onSignOut?: () => void;
  /** Whether the record is starred, controlled or uncontrolled. */
  starred?: boolean;
  defaultStarred?: boolean;
  onStarredChange?: (starred: boolean) => void;
  /** Class on the outer element. The screen fills its parent's height; its layout follows its own width. */
  className?: string;
}

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type Tab = "activity" | Filter | "team";
const TABS: { id: Tab; label: string; icon: Icon; filter?: Filter }[] = [
  { id: "activity", label: "Activity", icon: Activity },
  { id: "emails", label: "Emails", icon: Mail, filter: "emails" },
  { id: "files", label: "Files", icon: Folder, filter: "files" },
  { id: "notes", label: "Notes", icon: StickyNote, filter: "notes" },
  { id: "team", label: "Team", icon: Users },
  { id: "tasks", label: "Tasks", icon: SquareCheck, filter: "tasks" },
];

/** A value the app may own: controlled when `value` is passed, otherwise kept here from `initial`. */
function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(initial);
  const current = value ?? own;
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [current, set] as const;
}

/**
 * The screen's width, measured before paint, so the JS side of the layout (which sheet may stay open) agrees with
 * the container queries in the CSS. `null` until measured, which counts as wide, as Panelo's `useMedia` does.
 */
function useWidth(el: HTMLElement | null) {
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return width;
}

export function CrmCompany({
  company,
  people,
  me,
  activity,
  breadcrumbs = [],
  nav: links,
  workspaces,
  workspace: workspaceProp,
  defaultWorkspace,
  onWorkspaceChange,
  onCreateWorkspace,
  onWorkspaceSettings,
  onProfile,
  onSignOut,
  starred,
  defaultStarred = false,
  onStarredChange,
  className,
}: CrmCompanyProps) {
  const [tab, setTab] = useState<Tab>("activity");
  const [shown, setShown] = useState<Filter[]>(ALL);
  const [nav, setNav] = useState(false);
  const [details, setDetails] = useState(false);
  const [workspace, setWorkspace] = useControllable(workspaceProp, defaultWorkspace ?? workspaces[0]?.id ?? "", onWorkspaceChange);
  const [rail, setRail] = useState(true);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const hideRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);
  const [isStarred, setStarred] = useControllable(starred, defaultStarred, onStarredChange);
  const width = useWidth(root);
  const desktop = width === null || width >= 1024;
  const wide = width === null || width >= 1280;
  const titleId = useId();
  const visible = cut(activity, kindsOf(shown));
  const jump: Jump = (to) => setTab(to);
  const sidebar = { nav: links, workspaces, workspace, onWorkspace: setWorkspace, onCreateWorkspace, onWorkspaceSettings, me, onProfile, onSignOut };

  // Close a sheet once the layout grows past the point where its content sits in the page again.
  useEffect(() => {
    if (desktop) setNav(false);
    if (wide) setDetails(false);
  }, [desktop, wide]);

  // The fold button is about to go inert (or the show button to vanish): hand focus to the other one.
  const fold = (open: boolean) => {
    setRail(open);
    requestAnimationFrame(() => (open ? hideRef : showRef).current?.focus());
  };

  return (
    <PeopleProvider value={people}>
      <div ref={setRoot} className={cx(s.screen, className)}>
        {/* The column folds to zero width rather than unmounting, so the sheet slides over to fill it. */}
        <div inert={!rail} className={cx(s.rail, !rail && s.railFolded)}>
          <Sidebar {...sidebar} onHide={() => fold(false)} hideButtonRef={hideRef} />
        </div>

        <div className={cx(s.page, !rail && s.pageFolded)}>
          <header className={s.topbar}>
            <button type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => setNav(true)} className={cx(s.iconButton, s.navOpen)}>
              <MenuIcon aria-hidden />
            </button>
            <button ref={showRef} type="button" aria-label="Show sidebar" onClick={() => fold(true)} className={cx(s.iconButton, s.railShow, !rail && s.railShowVisible)}>
              <PanelLeftOpen aria-hidden className={s.flipRtl} />
            </button>
            <nav aria-label="Breadcrumb" className={s.crumbs}>
              <ol className={s.crumbList}>
                {/* The last link stays down to 640px, the ones before it down to 768px. */}
                {breadcrumbs.map((crumb, i) => {
                  const hide = i === breadcrumbs.length - 1 ? s.hideBelowSm : s.hideBelowMd;
                  return (
                    <li key={crumb.href} className={cx(s.crumbItem, hide)}>
                      <a href={crumb.href} className={s.crumb}>
                        {crumb.icon ? (
                          <span aria-hidden className={s.crumbIcon}>
                            {crumb.icon}
                          </span>
                        ) : null}
                        {crumb.label}
                      </a>
                      <span aria-hidden className={s.crumbSlash}>
                        /
                      </span>
                    </li>
                  );
                })}
                <li className={s.crumbHere}>
                  <Logo logo={company.logo} name={company.name} className={s.crumbMark} />
                  <span aria-current="page" className={s.crumbName}>
                    {company.name}
                  </span>
                </li>
              </ol>
            </nav>
            <div className={s.topbarEnd}>
              <StarToggle name={company.name} on={isStarred} onChange={setStarred} />
              <button type="button" aria-label="Show record details" aria-haspopup="dialog" onClick={() => setDetails(true)} className={cx(s.iconButton, s.detailsOpen)}>
                <PanelRight aria-hidden />
              </button>
            </div>
          </header>

          <div className={s.body}>
            <main aria-labelledby={titleId} className={s.main}>
              <RecordHeader titleId={titleId} company={company} onEmails={() => setTab("emails")} />

              {/* pui's Tabs: the panels are its direct children, so a panel leaving pops out where it was. */}
              <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
                {/* The tab bar sticks under the top bar while the timeline scrolls. */}
                <div className={s.tabBar}>
                  <TabsList aria-label={`${company.name} record`}>
                    {TABS.map((t) => {
                      const count = t.filter ? countOf(activity, kindsOf([t.filter])) : t.id === "team" ? company.team.length : null;
                      return (
                        <TabsTrigger key={t.id} value={t.id} className={s.tab}>
                          <t.icon aria-hidden className={s.tabIcon} />
                          {t.label}
                          {count !== null ? <span className={s.tabCount}>{count}</span> : null}
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                </div>

                <TabsContent value="activity" className={s.panel}>
                  <PanelHead title="Activity">
                    <Filters groups={activity} shown={shown} onShown={setShown} />
                  </PanelHead>
                  {visible.length === 0 ? <Empty onReset={() => setShown(ALL)} /> : <Timeline groups={visible} company={company} onJump={jump} />}
                </TabsContent>
                {TABS.filter((t) => t.filter).map((t) => {
                  const kinds = kindsOf([t.filter!]);
                  const n = countOf(activity, kinds);
                  return (
                    <TabsContent key={t.id} value={t.id} className={s.panel}>
                      <PanelHead title={t.label}>
                        <p className={s.panelCount}>{n === 1 ? "1 item" : `${n} items`}</p>
                      </PanelHead>
                      <Timeline groups={cut(activity, kinds)} company={company} onJump={jump} />
                    </TabsContent>
                  );
                })}
                <TabsContent value="team" className={s.panel}>
                  <PanelHead title="Team">
                    <p className={s.panelCount}>{company.team.length} people</p>
                  </PanelHead>
                  <Team team={company.team} />
                </TabsContent>
              </Tabs>
            </main>

            <aside aria-label="Record details" className={s.aside}>
              <Details company={company} />
            </aside>
          </div>
        </div>

        <NavSidebarSheet side="left" container={root} open={nav} onOpenChange={setNav}>
          <Sidebar {...sidebar} onClose={() => setNav(false)} />
        </NavSidebarSheet>
        <Sheet side="right" container={root} open={details} onOpenChange={setDetails}>
          <SheetContent className={s.detailsSheet}>
            <SheetTitle className={s.srOnly}>Record details</SheetTitle>
            <Details company={company} onClose={() => setDetails(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </PeopleProvider>
  );
}

function PanelHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={s.panelHead}>
      <h2 className={s.panelTitle}>{title}</h2>
      {children}
    </div>
  );
}

/** The company: its mark and name, then how close you are and who last wrote (which opens Emails). */
function RecordHeader({ titleId, company, onEmails }: { titleId: string; company: CrmCompanyRecord; onEmails: () => void }) {
  const strong = company.strength;
  const knows = usePerson(strong.with).name;
  const wrote = usePerson(company.lastEmail.from).name;
  return (
    <div className={s.record}>
      <div className={s.recordId}>
        <CompanyLogo logo={company.logo} name={company.name} className={s.recordLogo} />
        <div className={s.recordText}>
          <h1 id={titleId} className={s.recordName}>
            {company.name}
          </h1>
          <p className={s.recordMeta}>
            {company.categories[0]} · {company.location}
          </p>
        </div>
      </div>
      <div className={s.recordChips}>
        <Tooltip content={strong.basis}>
          <button type="button" className={cx(s.chip, s.chipStatic, s.focusRing)}>
            <ZapFill aria-hidden className={s.strengthIcon} />
            {strong.level} with {knows}
          </button>
        </Tooltip>
        <button type="button" onClick={onEmails} className={cx(s.chip, s.chipButton, s.press, s.focusRing)}>
          <Mail aria-hidden strokeWidth={1.5} />
          <span className={s.srOnly}>Last email from</span>
          {wrote}
          <span className={s.chipFaint}>{company.lastEmail.when}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Star the record. The outline star and the filled one cross-fade: scale 0.25 → 1, blur 4px → 0, 300ms on
 * cubic-bezier(0.2, 0, 0, 1). Both stay mounted, so the swap can reverse mid-way.
 */
function StarToggle({ name, on, onChange }: { name: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" aria-pressed={on} aria-label={`Star ${name}`} onClick={() => onChange(!on)} className={cx(s.iconButton, s.star)}>
      <span aria-hidden className={s.starIcons}>
        <StarFill className={cx(s.swap, s.swapOver, s.starFill, !on && s.swapOut)} />
        <Star className={cx(s.swap, on && s.swapOut)} strokeWidth={1.75} />
      </span>
    </button>
  );
}
