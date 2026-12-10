// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: CSS modules instead of Tailwind; breakpoints follow the screen's own width (container queries) and the sheets cover the screen, not the viewport.
"use client";

import { type ComponentType, type ReactNode, type SVGProps, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Activity, Building, Folder, Mail, Menu as MenuIcon, PanelLeftOpen, PanelRight, SquareCheck, Star, StickyNote, Users } from "@keyline-icons/react";
import { Star as StarFill, Zap as ZapFill } from "@keyline-icons/react/fill";
import { company, countOf, cut, type Filter, kindsOf, PEOPLE, type WorkspaceId } from "./data";
import { Details, Team } from "./details";
import { CompanyLogo, cx, PaneloMark } from "./parts";
import { Sheet, SheetContent, SheetTitle } from "./sheet";
import { Sidebar } from "./sidebar";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "./tabs";
import { ALL, Empty, Filters, type Jump, Timeline } from "./timeline";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  CRM company page (dashboard-pages/seventeen): one company record in a CRM. */
/*  The workspace sidebar on the page ground, then a sheet with the top bar,   */
/*  the record's header, underline tabs over its timeline, and its details    */
/*  beside it. Below 1280px the details are a sheet, below 1024px the sidebar */
/*  is a drawer. The timeline folds by group, filters by type and opens each  */
/*  meeting's guest list.                                                      */
/* -------------------------------------------------------------------------- */

export interface CrmCompanyProps {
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

export function CrmCompany({ className }: CrmCompanyProps) {
  const [tab, setTab] = useState<Tab>("activity");
  const [shown, setShown] = useState<Filter[]>(ALL);
  const [nav, setNav] = useState(false);
  const [details, setDetails] = useState(false);
  const [workspace, setWorkspace] = useState<WorkspaceId>("panelo-hq");
  const [rail, setRail] = useState(true);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const hideRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef<HTMLButtonElement>(null);
  const width = useWidth(root);
  const desktop = width === null || width >= 1024;
  const wide = width === null || width >= 1280;
  const titleId = useId();
  const visible = cut(kindsOf(shown));
  const jump: Jump = (to) => setTab(to);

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
    <div ref={setRoot} className={cx(s.screen, className)}>
      {/* The column folds to zero width rather than unmounting, so the sheet slides over to fill it. */}
      <div inert={!rail} className={cx(s.rail, !rail && s.railFolded)}>
        <Sidebar workspace={workspace} onWorkspace={setWorkspace} onFold={() => fold(false)} foldRef={hideRef} className={s.sidebarColumn} />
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
              <li className={s.hideBelowMd}>
                <a href="#companies/all-companies" className={s.crumb}>
                  <Building aria-hidden className={s.crumbIcon} strokeWidth={1.5} />
                  Companies
                </a>
              </li>
              <li aria-hidden className={cx(s.crumbSlash, s.hideBelowMd)}>
                /
              </li>
              <li className={s.hideBelowSm}>
                <a href="#companies/customers" className={s.crumb}>
                  Customers
                </a>
              </li>
              <li aria-hidden className={cx(s.crumbSlash, s.hideBelowSm)}>
                /
              </li>
              <li className={s.crumbHere}>
                <PaneloMark className={s.crumbMark} />
                <span aria-current="page" className={s.crumbName}>
                  {company.name}
                </span>
              </li>
            </ol>
          </nav>
          <div className={s.topbarEnd}>
            <StarToggle />
            <button type="button" aria-label="Show record details" aria-haspopup="dialog" onClick={() => setDetails(true)} className={cx(s.iconButton, s.detailsOpen)}>
              <PanelRight aria-hidden />
            </button>
          </div>
        </header>

        <div className={s.body}>
          <main aria-labelledby={titleId} className={s.main}>
            <RecordHeader titleId={titleId} onEmails={() => setTab("emails")} />

            <Tabs value={tab} onValueChange={(v) => v && setTab(v as Tab)}>
              {/* The tab bar sticks under the top bar while the timeline scrolls. */}
              <div className={s.tabBar}>
                <TabsList aria-label={`${company.name} record`} className={s.tabList}>
                  {TABS.map((t) => {
                    const count = t.filter ? countOf(kindsOf([t.filter])) : t.id === "team" ? company.team.length : null;
                    return (
                      <TabsTab key={t.id} value={t.id} className={s.tab}>
                        <t.icon aria-hidden className={s.tabIcon} />
                        {t.label}
                        {count !== null ? <span className={s.tabCount}>{count}</span> : null}
                      </TabsTab>
                    );
                  })}
                  <TabsIndicator className={s.tabIndicator} />
                </TabsList>
              </div>

              {/* Panels switch instantly; the gliding underline is the motion cue for a tab change. */}
              <div className={s.panels}>
                <TabsPanel value="activity" className={s.panel}>
                  <PanelHead title="Activity">
                    <Filters shown={shown} onShown={setShown} />
                  </PanelHead>
                  {visible.length === 0 ? <Empty onReset={() => setShown(ALL)} /> : <Timeline groups={visible} onJump={jump} />}
                </TabsPanel>
                {TABS.filter((t) => t.filter).map((t) => {
                  const kinds = kindsOf([t.filter!]);
                  const n = countOf(kinds);
                  return (
                    <TabsPanel key={t.id} value={t.id} className={s.panel}>
                      <PanelHead title={t.label}>
                        <p className={s.panelCount}>{n === 1 ? "1 item" : `${n} items`}</p>
                      </PanelHead>
                      <Timeline groups={cut(kinds)} onJump={jump} />
                    </TabsPanel>
                  );
                })}
                <TabsPanel value="team" className={s.panel}>
                  <PanelHead title="Team">
                    <p className={s.panelCount}>{company.team.length} people</p>
                  </PanelHead>
                  <Team />
                </TabsPanel>
              </div>
            </Tabs>
          </main>

          <aside aria-label="Record details" className={s.aside}>
            <Details />
          </aside>
        </div>
      </div>

      <Sheet side="left" container={root} open={nav} onOpenChange={setNav}>
        <SheetContent className={s.navSheet}>
          <SheetTitle className={s.srOnly}>Navigation</SheetTitle>
          <Sidebar workspace={workspace} onWorkspace={setWorkspace} onClose={() => setNav(false)} className={s.sidebarSheet} />
        </SheetContent>
      </Sheet>
      <Sheet side="right" container={root} open={details} onOpenChange={setDetails}>
        <SheetContent className={s.detailsSheet}>
          <SheetTitle className={s.srOnly}>Record details</SheetTitle>
          <Details onClose={() => setDetails(false)} />
        </SheetContent>
      </Sheet>
    </div>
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
function RecordHeader({ titleId, onEmails }: { titleId: string; onEmails: () => void }) {
  const strong = company.strength;
  return (
    <div className={s.record}>
      <div className={s.recordId}>
        <CompanyLogo className={s.recordLogo} />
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
        <Tooltip delay={300}>
          <TooltipTrigger className={cx(s.chip, s.chipStatic, s.focusRing)}>
            <ZapFill aria-hidden className={s.strengthIcon} />
            {strong.level} with {PEOPLE[strong.with].name}
          </TooltipTrigger>
          <TooltipContent sideOffset={6} className={s.tooltip}>
            {strong.basis}
          </TooltipContent>
        </Tooltip>
        <button type="button" onClick={onEmails} className={cx(s.chip, s.chipButton, s.press, s.focusRing)}>
          <Mail aria-hidden strokeWidth={1.5} />
          <span className={s.srOnly}>Last email from</span>
          {PEOPLE[company.lastEmail.from].name}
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
function StarToggle() {
  const [on, setOn] = useState(false);
  return (
    <button type="button" aria-pressed={on} aria-label={`Star ${company.name}`} onClick={() => setOn((v) => !v)} className={cx(s.iconButton, s.star)}>
      <span aria-hidden className={s.starIcons}>
        <StarFill className={cx(s.swap, s.swapOver, s.starFill, !on && s.swapOut)} />
        <Star className={cx(s.swap, on && s.swapOut)} strokeWidth={1.75} />
      </span>
    </button>
  );
}
