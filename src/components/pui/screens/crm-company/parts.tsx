// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the kit's Tailwind class strings are classes in crm-company.module.css; `cx` joins class names in place of `cn`; faces are
// initials only; people come from the screen's `people` prop through a context; logos are the app's own glyphs.

import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { initials, type CrmPerson, type CrmWorkspace, type PersonId, type Strength } from "./model";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  The page kit: one class or part per job, so buttons, chips and faces read  */
/*  the same in the sidebar, the record and the details panel. Raised things   */
/*  take a shadow as their border (three transparent layers, one white ring    */
/*  in dark); dividers stay hairlines.                                         */
/* -------------------------------------------------------------------------- */

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/* --------------------------------- People --------------------------------- */

const People = createContext<Record<PersonId, CrmPerson>>({});
export const PeopleProvider = People.Provider;

/** A person by id; an unknown id reads as its own name, so a missing entry never breaks a row. */
export function usePerson(id: PersonId): CrmPerson {
  return useContext(People)[id] ?? { name: id, role: "", email: "" };
}

const FACE: Record<16 | 20 | 28 | 32 | 36, string | undefined> = { 16: s.face16, 20: undefined, 28: s.face28, 32: s.face32, 36: s.face36 };

/** A face: initials on a neutral tint (`one` letter where faces overlap). 20px unless `size` says otherwise. */
export function CrmFace({ name, size = 20, one, className }: { name: string; size?: 16 | 20 | 28 | 32 | 36; one?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cx(s.face, s.faceInitials, FACE[size], className)}>
      {one ? name[0] : initials(name)}
    </span>
  );
}

/** The face of someone in `people`. */
export function Face({ id, ...props }: { id: PersonId; size?: 16 | 20 | 28 | 32 | 36; one?: boolean; className?: string }) {
  return <CrmFace name={usePerson(id).name} {...props} />;
}

/**
 * Overlapping faces, each cut out of the card by a 2px ring; past `max` the rest is a count. The first face sits on
 * top, so each one hides only the edge of the next and an initial stays whole.
 */
export function Faces({ ids, max = 4 }: { ids: PersonId[]; max?: number }) {
  const rest = ids.length - max;
  return (
    <span aria-hidden className={s.faces}>
      {ids.slice(0, max).map((id, i) => (
        <span key={id} className={s.facesSlot} style={{ zIndex: max - i }}>
          <Face id={id} one className={s.faceRinged} />
        </span>
      ))}
      {rest > 0 ? <span className={s.facesRest}>{rest}</span> : null}
    </span>
  );
}

/* --------------------------------- Brand ---------------------------------- */

/** An app's logo glyph, or the name's initial without one; it fills its box. */
export function Logo({ logo, name, className }: { logo?: ReactNode; name: string; className?: string }) {
  return (
    <span aria-hidden className={cx(s.logo, className)}>
      {logo ?? <span className={s.logoInitial}>{name[0]}</span>}
    </span>
  );
}

/** The company's logo as an app tile: its glyph on white, lifted by the shadow-as-border. */
export function CompanyLogo({ logo, name, className }: { logo?: ReactNode; name: string; className?: string }) {
  return (
    <span aria-hidden className={cx(s.companyLogo, className)}>
      <Logo logo={logo} name={name} className={s.companyLogoMark} />
    </span>
  );
}

/** A workspace's mark: its logo on the workspace's tile. */
export function WorkspaceMark({ workspace, className }: { workspace: CrmWorkspace; className?: string }) {
  return (
    <span aria-hidden className={cx(s.workspaceMark, className)} style={workspace.tile}>
      <Logo logo={workspace.logo} name={workspace.name} className={s.workspaceMarkGlyph} />
    </span>
  );
}

/* --------------------------------- Signal --------------------------------- */

const LEVEL: Record<Strength, number> = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };

/** Connection strength as four rising bars, lit up to its level, with the word beside them. */
export function Signal({ level }: { level: Strength }) {
  return (
    <span className={cx(s.chip, s.signal)}>
      <span aria-hidden className={s.signalBars}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cx(s.signalBar, i < LEVEL[level] && s.signalBarLit)} style={{ height: `${4 + i * 2}px` } as CSSProperties} />
        ))}
      </span>
      {level}
    </span>
  );
}
