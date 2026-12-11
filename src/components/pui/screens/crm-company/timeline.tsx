// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: classes from crm-company.module.css; the tile's tone travels as CSS variables, as before; folds are Base UI's Collapsible
// and the Filters menu is nav-sidebar's menu; people, the company and the rows come from the screen's props.

import { type ComponentType, type CSSProperties, type ReactNode, type SVGProps, useState } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { ArrowRight, CalendarCheck, Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, FileText, Folder, List, SlidersHorizontal, Square, SquareCheck } from "@keyline-icons/react";
import {
  CalendarDays as CalendarFill,
  CircleCheck as CircleCheckFill,
  CircleQuestion as CircleQuestionFill,
  Clock as ClockFill,
  Flag as FlagFill,
  Folder as FolderFill,
  ListPlus as ListPlusFill,
  Mail as MailFill,
  MessageSquare as MessageFill,
  SquareCheck as SquareCheckFill,
  StickyNote as StickyNoteFill,
} from "@keyline-icons/react/fill";
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "../../nav-sidebar/menu";
import { countOf, type CrmActivityGroup, type CrmActivityItem, type CrmCompanyRecord, type Filter, FILTERS, type Kind, type PersonId, type Rsvp, type Stage } from "./model";
import { cx, Face, Faces, Logo, usePerson } from "./parts";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  The record's timeline: groups by when (Upcoming leads with the next item   */
/*  and folds the rest), a year over the first past group of each year, and a  */
/*  row per thing that happened: its kind's tile on a rail, a sentence that    */
/*  names the people and records, its when, and a card where there's more.    */
/* -------------------------------------------------------------------------- */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
export type Jump = (to: "files" | "emails") => void;

type Tone = "orange" | "blue" | "green" | "violet" | "cyan";
const KIND: Record<Kind, { icon: Icon; tone: Tone }> = {
  event: { icon: CalendarFill, tone: "orange" },
  task: { icon: SquareCheckFill, tone: "green" },
  email: { icon: MailFill, tone: "violet" },
  note: { icon: StickyNoteFill, tone: "cyan" },
  comment: { icon: MessageFill, tone: "blue" },
  file: { icon: FolderFill, tone: "blue" },
  list: { icon: ListPlusFill, tone: "blue" },
  stage: { icon: FlagFill, tone: "blue" },
};
const FILTER_ICON: Record<Filter, Icon> = { events: CalendarFill, emails: MailFill, notes: StickyNoteFill, files: FolderFill, tasks: SquareCheckFill, changes: FlagFill };

/** A row's kind as a 24px tile: the tone's wash and hairline, the glyph a touch deeper than the tone. */
function Tile({ kind }: { kind: Kind }) {
  const { icon: Glyph, tone } = KIND[kind];
  return (
    <span aria-hidden className={s.tile} style={{ "--t-bg": `var(--tone-${tone}-bg)`, "--t-line": `var(--tone-${tone}-border)`, "--t-solid": `var(--tone-${tone}-solid)` } as CSSProperties}>
      <Glyph />
    </span>
  );
}

function Actor({ id }: { id: PersonId }) {
  return (
    <span className={s.actor}>
      <Face id={id} />
      {usePerson(id).name}
    </span>
  );
}

/** A record named in a sentence: a link when it has a page, else a plain token. */
function Token({ href, children }: { href?: string; children: ReactNode }) {
  return href ? (
    <a href={href} className={s.token}>
      {children}
    </a>
  ) : (
    <span className={cx(s.token, s.tokenStatic)}>{children}</span>
  );
}

/* --------------------------------- Filters -------------------------------- */

export const ALL: Filter[] = FILTERS.map((f) => f.id);

/** Which types the timeline shows. The menu stays open while you tick; the badge counts the types still on. */
export function Filters({ groups, shown, onShown }: { groups: CrmActivityGroup[]; shown: Filter[]; onShown: (next: Filter[]) => void }) {
  const narrowed = shown.length < ALL.length;
  return (
    <Menu>
      <MenuTrigger aria-label={narrowed ? `Filters, ${shown.length} of ${ALL.length} types shown` : "Filters"} className={s.outline}>
        <SlidersHorizontal aria-hidden />
        Filters
        {narrowed ? <span className={s.filtersBadge}>{shown.length}</span> : null}
      </MenuTrigger>
      <MenuContent align="end" sideOffset={6} className={cx(s.popup, s.filtersMenu)}>
        {FILTERS.map((f) => {
          const Glyph = FILTER_ICON[f.id];
          return (
            <MenuCheckboxItem
              key={f.id}
              checked={shown.includes(f.id)}
              onCheckedChange={(on: boolean) => onShown(on ? ALL.filter((id) => id === f.id || shown.includes(id)) : shown.filter((id) => id !== f.id))}
              className={s.filterItem}
            >
              <span aria-hidden className={s.filterBox}>
                <Check className={s.filterCheck} strokeWidth={3} />
              </span>
              <Glyph aria-hidden className={s.filterGlyph} />
              <span className={s.filterLabel}>{f.label}</span>
              <span className={s.filterCount}>{countOf(groups, f.kinds)}</span>
            </MenuCheckboxItem>
          );
        })}
        <MenuSeparator className={s.menuSeparator} />
        <MenuItem disabled={!narrowed} onSelect={() => onShown(ALL)} className={s.filterReset}>
          Show everything
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Empty({ onReset }: { onReset: () => void }) {
  return (
    <div className={s.empty}>
      <p className={s.emptyTitle}>Nothing matches these filters</p>
      <p className={s.emptyText}>Turn a type back on, or show everything on the record.</p>
      <button type="button" onClick={onReset} className={cx(s.outline, s.emptyButton)}>
        Show everything
      </button>
    </div>
  );
}

/* -------------------------------- Timeline -------------------------------- */

/** Groups in order. A year heads the first past group of each year, as filtering hides some. */
export function Timeline({ groups: list, company, onJump }: { groups: CrmActivityGroup[]; company: CrmCompanyRecord; onJump: Jump }) {
  return (
    <div>
      {list.map((g, i) => {
        const year = g.year && g.year !== list[i - 1]?.year ? g.year : null;
        return (
          <div key={g.id}>
            {year ? <p className={s.year}>{year}</p> : null}
            <GroupFold group={g} company={company} onJump={onJump} />
          </div>
        );
      })}
    </div>
  );
}

/** A group folds under its pill. Folded, the pill's count says what's tucked away. */
function GroupFold({ group, company, onJump }: { group: CrmActivityGroup; company: CrmCompanyRecord; onJump: Jump }) {
  const [lead, ...rest] = group.items;
  const head = group.upcoming ? [lead] : group.items;
  const more = group.upcoming ? rest : [];
  return (
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger className={cx(s.groupHead, s.focusRing)}>
        <span className={cx(s.groupPill, group.upcoming && s.groupPillUpcoming)}>{group.label}</span>
        <span aria-hidden className={s.groupCount}>
          {group.items.length}
        </span>
        <span aria-hidden className={cx(s.groupLine, group.upcoming && s.groupLineUpcoming)} />
        <ChevronDown aria-hidden className={s.groupChevron} />
      </Collapsible.Trigger>
      <Collapsible.Panel className={cx(s.fold, s.foldSlack)}>
        <ol>
          {head.map((item, i) => (
            <Row key={item.id} item={item} rail={i < head.length - 1 || more.length > 0} company={company} onJump={onJump} />
          ))}
        </ol>
        {more.length > 0 ? <ShowMore items={more} company={company} onJump={onJump} /> : null}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/**
 * The rest of Upcoming behind one button. Its label and icon swap in place: both labels share a grid cell so the
 * width never moves, and the icons cross-fade at scale 0.25 and 4px blur on cubic-bezier(0.2, 0, 0, 1).
 */
function ShowMore({ items, company, onJump }: { items: CrmActivityItem[]; company: CrmCompanyRecord; onJump: Jump }) {
  const [open, setOpen] = useState(false);
  const label = `${items.length} upcoming ${items.length === 1 ? "activity" : "activities"}`;
  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Panel className={cx(s.fold, s.foldSlack)}>
        <ol>
          {items.map((item) => (
            <Row key={item.id} item={item} rail company={company} onJump={onJump} />
          ))}
        </ol>
      </Collapsible.Panel>
      <div className={s.showMore}>
        <span aria-hidden className={s.showMoreGutter} />
        <Collapsible.Trigger className={s.showMoreButton}>
          <span aria-hidden className={s.showMoreIcons}>
            <ChevronsDownUp className={cx(s.swap, s.swapOver, !open && s.swapOut)} />
            <ChevronsUpDown className={cx(s.swap, open && s.swapOut)} />
          </span>
          <span className={s.showMoreLabels}>
            <span aria-hidden={open} className={cx(s.showMoreLabel, open && s.hidden0)}>
              Show {label}
            </span>
            <span aria-hidden={!open} className={cx(s.showMoreLabel, !open && s.hidden0)}>
              Hide {label}
            </span>
          </span>
        </Collapsible.Trigger>
      </div>
    </Collapsible.Root>
  );
}

/**
 * One row: the kind's tile on the rail, the sentence with its when, then any card (an event, an email, a comment).
 * The rail runs from under this tile to just above the next row's.
 */
function Row({ item, rail, company, onJump }: { item: CrmActivityItem; rail: boolean; company: CrmCompanyRecord; onJump: Jump }) {
  return (
    <li className={cx(s.row, rail && s.rowRail)}>
      <Tile kind={item.kind} />
      <div className={s.rowBody}>
        <div className={s.rowLine}>
          {/* A div, not a p: the guest list popover renders in place, inside the sentence. */}
          <div className={s.sentence}>
            <Sentence item={item} company={company} onJump={onJump} />
          </div>
          <time dateTime={item.at} className={cx(s.chip, s.when)}>
            {item.when}
          </time>
        </div>
        <Attachment item={item} />
      </div>
    </li>
  );
}

const STAGE_TONE: Record<Stage, Tone> = { Proposal: "violet", Negotiation: "orange", Won: "green" };

export function StageToken({ stage }: { stage: Stage }) {
  return (
    <span className={cx(s.token, s.tokenStatic)}>
      <span aria-hidden className={s.stageDot} style={{ background: `var(--tone-${STAGE_TONE[stage]}-solid)` }} />
      {stage}
    </span>
  );
}

function Sentence({ item, company, onJump }: { item: CrmActivityItem; company: CrmCompanyRecord; onJump: Jump }) {
  switch (item.kind) {
    case "event": {
      const n = item.guests.length;
      return (
        <>
          <Guests item={item} />
          {item.status === "Scheduled" ? `${n === 1 ? "is" : "are"} invited to a meeting` : "met"}
        </>
      );
    }
    case "task":
      return (
        <>
          <Actor id={item.actor} />
          {item.done ? "completed a task" : "has a task"}
          <span className={cx(s.token, s.tokenStatic, item.done && s.tokenDone)}>
            {item.done ? <SquareCheck aria-hidden className={s.taskDoneIcon} /> : <Square aria-hidden />}
            <span className={s.truncate}>{item.title}</span>
          </span>
        </>
      );
    case "file":
      return (
        <>
          <Actor id={item.actor} />
          added
          <Token href={item.href}>
            <FileText aria-hidden />
            <span className={s.truncate}>{item.file}</span>
          </Token>
          to
          <button type="button" onClick={() => onJump("files")} className={cx(s.token, s.tokenButton)}>
            <Folder aria-hidden />
            Files
          </button>
        </>
      );
    case "list":
      return (
        <>
          <Actor id={item.actor} />
          added
          <Token href={company.href}>
            <Logo logo={company.logo} name={company.name} className={s.tokenMark} />
            {company.name}
          </Token>
          to
          <Token href={item.href}>
            <List aria-hidden />
            {item.list}
          </Token>
        </>
      );
    case "comment":
      return (
        <>
          <Actor id={item.actor} />
          left a comment
        </>
      );
    case "note":
      return (
        <>
          <Actor id={item.actor} />
          added a note
        </>
      );
    case "email":
      return (
        <>
          <Actor id={item.actor} />
          sent an email
        </>
      );
    case "stage":
      return (
        <>
          <Actor id={item.actor} />
          moved
          <span className={s.strong}>{item.deal}</span>
          from
          <StageToken stage={item.from} />
          <ArrowRight aria-hidden className={cx(s.arrow, s.flipRtl)} />
          <span className={s.srOnly}>to</span>
          <StageToken stage={item.to} />
        </>
      );
  }
}

function Attachment({ item }: { item: CrmActivityItem }) {
  if (item.kind === "event")
    return (
      <div className={cx(s.card, s.eventCard)}>
        <div className={s.eventInner}>
          <div className={s.eventText}>
            <span className={cx(s.chip, item.status === "Scheduled" ? s.statusScheduled : s.statusDone)}>
              <CalendarCheck aria-hidden strokeWidth={1.5} />
              {item.status}
            </span>
            <p dir="auto" className={s.eventTitle}>
              {item.title}
            </p>
            <p dir="ltr" className={s.eventTime}>
              {item.time}
            </p>
          </div>
          <span className={s.eventFaces}>
            <Faces ids={item.guests.map((g) => g.id)} max={4} />
          </span>
        </div>
      </div>
    );
  if (item.kind === "comment")
    return (
      <p dir="auto" className={cx(s.card, s.commentCard)}>
        {item.text}
      </p>
    );
  if (item.kind === "note" || item.kind === "email")
    return (
      <div className={cx(s.card, s.noteCard)}>
        <p dir="auto" className={s.noteTitle}>
          {item.kind === "note" ? item.title : item.subject}
        </p>
        <p dir="auto" className={s.noteText}>
          {item.kind === "note" ? item.text : item.snippet}
        </p>
        {item.kind === "email" && item.replies ? <p className={s.noteReplies}>{item.replies} messages in thread</p> : null}
      </div>
    );
  return null;
}

/* --------------------------------- Guests --------------------------------- */

const RSVP: Record<Rsvp, { label: string; icon: Icon; className: string }> = {
  yes: { label: "Going", icon: CircleCheckFill, className: s.rsvpYes },
  maybe: { label: "Maybe", icon: CircleQuestionFill, className: s.rsvpMaybe },
  pending: { label: "Awaiting", icon: ClockFill, className: s.rsvpPending },
};

/** The faces and head count open the guest list with each RSVP. */
function Guests({ item }: { item: Extract<CrmActivityItem, { kind: "event" }> }) {
  const n = item.guests.length;
  const tally = (["yes", "maybe", "pending"] as Rsvp[])
    .map((r) => [r, item.guests.filter((g) => g.rsvp === r).length] as const)
    .filter(([, c]) => c > 0)
    .map(([r, c]) => `${c} ${RSVP[r].label.toLowerCase()}`)
    .join(" · ");
  return (
    <Popover>
      <PopoverTrigger className={s.guestsTrigger}>
        <Faces ids={item.guests.map((g) => g.id)} />
        {n === 1 ? "1 person" : `${n} people`}
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={6} aria-label={`Guests for ${item.title}`} className={cx(s.popup, s.guests)}>
        <div className={s.guestsHead}>
          <p className={s.guestsTitle}>{item.title}</p>
          <p className={s.guestsTally}>{tally}</p>
        </div>
        <ul>
          {item.guests.map((g) => (
            <Guest key={g.id} id={g.id} rsvp={g.rsvp} />
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

function Guest({ id, rsvp }: { id: PersonId; rsvp: Rsvp }) {
  const person = usePerson(id);
  const r = RSVP[rsvp];
  return (
    <li className={s.guest}>
      <Face id={id} size={28} />
      <div className={s.guestText}>
        <p className={s.guestName}>{person.name}</p>
        <p className={s.guestRole}>{person.role}</p>
      </div>
      <span className={s.rsvp}>
        <r.icon aria-hidden className={cx(s.rsvpIcon, r.className)} />
        {r.label}
      </span>
    </li>
  );
}
