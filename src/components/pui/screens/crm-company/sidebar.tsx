// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the sidebar is pui-kit/nav-sidebar fed with the screen's `nav` prop (the screen's root sets the --pui-* tokens it reads); the
// account footer stays here, on nav-sidebar's menu, classes from crm-company.module.css; the dark mode switch reads and pins the
// screen's theme (`.dark` or `.light` on <html>).

import { type Ref, useRef, useState } from "react";
import { LogOut, Moon, MoreVertical, Settings, User } from "@keyline-icons/react";
import { NavSidebar, NavSidebarSwitcher, type NavSidebarLink, type NavSidebarSwitcherAction, type NavSidebarView } from "../../nav-sidebar/nav-sidebar";
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "../../nav-sidebar/menu";
import type { CrmWorkspace, PersonId } from "./model";
import { cx, Face, usePerson, WorkspaceMark } from "./parts";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  The CRM's sidebar, on the page ground: a workspace switcher, a search that */
/*  narrows every link in it, the app's views of links, then settings and you. */
/*  A 248px column from 1024px (it folds away), a drawer below that. The page  */
/*  you're on is the one white, raised row.                                   */
/* -------------------------------------------------------------------------- */

/** The sidebar's links: its views (a switch shows above them when there are several), the links pinned above the footer, and the current page. */
export interface CrmCompanyNav {
  views: NavSidebarView[];
  secondary?: NavSidebarLink[];
  /** The href of the current page; that row gets aria-current="page". */
  current?: string;
}

/** What the sidebar shows and does, as the screen passes it on. */
export interface SidebarModel {
  nav: CrmCompanyNav;
  workspaces: CrmWorkspace[];
  workspace: string;
  onWorkspace: (id: string) => void;
  onCreateWorkspace?: () => void;
  onWorkspaceSettings?: () => void;
  me: PersonId;
  onProfile?: () => void;
  onSignOut?: () => void;
}

/** You: your face, name and email, and a menu with your profile, dark mode and sign out. */
function Account({ me, onProfile, onSignOut }: Pick<SidebarModel, "me" | "onProfile" | "onSignOut">) {
  const person = usePerson(me);
  const self = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);
  // The screen follows `.dark` / `.light` on <html> or the system setting, so the switch reads what the screen shows
  // (a pinned `color-scheme`, else the system's) and pins the other theme with a class.
  const systemDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const showsDark = (el: HTMLElement) => {
    const scheme = getComputedStyle(el).colorScheme.split(" ");
    return scheme.includes("dark") && (!scheme.includes("light") || systemDark());
  };
  const setTheme = (on: boolean) => {
    const html = document.documentElement;
    html.classList.toggle("dark", on);
    html.classList.toggle("light", !on && systemDark());
    setDark(on);
  };
  return (
    <div ref={self} className={s.account}>
      <Face id={me} size={32} />
      <span className={s.accountText}>
        <span className={s.accountName}>{person.name}</span>
        <span className={s.accountEmail}>{person.email}</span>
      </span>
      <Menu onOpenChange={(open: boolean) => open && self.current && setDark(showsDark(self.current))}>
        <MenuTrigger aria-label="Account" className={cx(s.iconButton, s.accountTrigger)}>
          <MoreVertical aria-hidden />
        </MenuTrigger>
        <MenuContent align="end" side="top" sideOffset={6} className={cx(s.popup, s.accountMenu)}>
          {onProfile ? (
            <MenuItem onSelect={() => onProfile()} className={s.menuItem}>
              <User aria-hidden />
              Your profile
            </MenuItem>
          ) : null}
          <MenuCheckboxItem checked={dark} onCheckedChange={setTheme} closeOnSelect={false} className={s.menuItem}>
            <Moon aria-hidden />
            <span className={s.grow}>Dark mode</span>
            {/* A small switch: the knob slides to the end when on. */}
            <span aria-hidden className={s.switchTrack}>
              <span className={s.switchKnob} />
            </span>
          </MenuCheckboxItem>
          {onSignOut ? (
            <>
              <MenuSeparator className={s.menuSeparator} />
              <MenuItem onSelect={() => onSignOut()} className={s.menuItem}>
                <LogOut aria-hidden className={s.flipRtl} />
                Sign out
              </MenuItem>
            </>
          ) : null}
        </MenuContent>
      </Menu>
    </div>
  );
}

type Props = SidebarModel & {
  /** The desktop column: a button that hides it (focus moves to the one that brings it back). */
  onHide?: () => void;
  hideButtonRef?: Ref<HTMLButtonElement>;
  /** The drawer: a close button instead. */
  onClose?: () => void;
};

export function Sidebar({ nav, workspaces, workspace, onWorkspace, onCreateWorkspace, onWorkspaceSettings, me, onProfile, onSignOut, onHide, hideButtonRef, onClose }: Props) {
  const email = usePerson(me).email;
  const items = workspaces.map((w) => ({ id: w.id, label: w.name, description: w.members, mark: <WorkspaceMark workspace={w} /> }));
  const actions: NavSidebarSwitcherAction[] = onWorkspaceSettings ? [{ label: "Workspace settings", icon: <Settings aria-hidden />, onSelect: onWorkspaceSettings }] : [];
  return (
    <NavSidebar
      label="Workspace"
      current={nav.current}
      header={
        <NavSidebarSwitcher
          items={items}
          value={workspace}
          onValueChange={onWorkspace}
          onCreate={onCreateWorkspace}
          menuHeader={email ? <>Signed in as {email}</> : undefined}
          actions={actions}
        />
      }
      search={{ hotkey: true }}
      views={nav.views}
      secondary={nav.secondary}
      footer={<Account me={me} onProfile={onProfile} onSignOut={onSignOut} />}
      onHide={onHide}
      hideButtonRef={hideButtonRef}
      onClose={onClose}
    />
  );
}
