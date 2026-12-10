// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: classes from crm-company.module.css.

import type { ComponentType, ReactNode, SVGProps } from "react";
import { ArrowUpRight, Calendar, CircleDollarSign, Globe, MapPin, Tag, User, Users, X, Zap } from "@keyline-icons/react";
import { List } from "@keyline-icons/react/fill";
import { company, PEOPLE, usd } from "./data";
import { cx, Face, Signal } from "./parts";
import { StageToken } from "./timeline";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  The record's facts beside the timeline: attributes as label/value rows,   */
/*  then its deal and the lists it's on. A column from 1280px, a sheet below. */
/* -------------------------------------------------------------------------- */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

function Fact({ icon: Glyph, label, children }: { icon: Icon; label: string; children: ReactNode }) {
  return (
    <div className={s.fact}>
      <dt className={s.factLabel}>
        <Glyph aria-hidden className={s.factIcon} strokeWidth={1.75} />
        {label}
      </dt>
      <dd className={s.factValue}>{children}</dd>
    </div>
  );
}

function Section({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section aria-label={title} className={s.detailsSection}>
      <div className={s.detailsSectionHead}>
        <h3 className={s.groupLabel}>{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** `onClose` adds a close button, for the sheet below 1280px. */
export function Details({ onClose }: { onClose?: () => void }) {
  const owner = PEOPLE[company.owner];
  return (
    <div className={s.details}>
      <div className={s.detailsHead}>
        <h2 className={s.detailsTitle}>Record details</h2>
        {onClose ? (
          <button type="button" aria-label="Close details" onClick={onClose} className={cx(s.iconButton, s.detailsClose)}>
            <X aria-hidden />
          </button>
        ) : null}
      </div>

      <dl className={s.facts}>
        <Fact icon={Globe} label="Domain">
          <a href={`https://${company.domain}`} target="_blank" rel="noreferrer" className={cx(s.domain, s.focusRing)}>
            {company.domain}
            <ArrowUpRight aria-hidden className={cx(s.arrow, s.flipRtl)} />
          </a>
        </Fact>
        <Fact icon={Tag} label="Categories">
          {company.categories.map((c) => (
            <span key={c} className={s.chip}>
              {c}
            </span>
          ))}
        </Fact>
        <Fact icon={MapPin} label="Location">
          {company.location}
        </Fact>
        <Fact icon={Users} label="Employees">
          <span className={s.nums}>{company.employees}</span>
        </Fact>
        <Fact icon={CircleDollarSign} label="Est. ARR">
          <span className={s.nums}>{company.arr}</span>
        </Fact>
        <Fact icon={Calendar} label="Founded">
          <span className={s.nums}>{company.founded}</span>
        </Fact>
        <Fact icon={User} label="Owner">
          <span className={s.owner}>
            <Face id={company.owner} />
            {owner.name}
          </span>
        </Fact>
        <Fact icon={Zap} label="Connection">
          <Signal level={company.strength.level} />
        </Fact>
      </dl>

      <Section title="About">
        <p dir="auto" className={s.about}>
          {company.about}
        </p>
      </Section>

      <Section title="Deal" aside={<span className={s.dealClosed}>Closed {company.deal.closed}</span>}>
        <a href="#deals/enterprise-plan" className={cx(s.deal, s.focusRing)}>
          <span aria-hidden className={s.dealIcon}>
            <CircleDollarSign />
          </span>
          <span className={s.dealText}>
            <span className={s.dealName}>{company.deal.name}</span>
            <span className={s.dealSub}>
              {usd(company.deal.value)} · {company.deal.seats} seats
            </span>
          </span>
          <StageToken stage={company.deal.stage} />
        </a>
      </Section>

      <Section title="Lists">
        <ul className={s.detailLists}>
          {company.lists.map((l) => (
            <li key={l.name}>
              <a href={`#lists/${l.name.toLowerCase().replace(/\W+/g, "-")}`} className={cx(s.detailList, s.focusRing)}>
                <List aria-hidden className={s.detailListIcon} />
                <span className={s.detailListName}>{l.name}</span>
                <span className={s.chip}>{l.status}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/** The Team tab: the company's people, closest first, with how well you know each. */
export function Team() {
  return (
    <ul className={s.team}>
      {company.team.map(({ id, strength }) => {
        const p = PEOPLE[id];
        return (
          <li key={id} className={s.teamRow}>
            <Face id={id} className={s.face36} />
            <div className={s.teamText}>
              <p className={s.teamName}>{p.name}</p>
              <p className={s.teamRole}>{p.role}</p>
            </div>
            <a href={`mailto:${p.email}`} className={cx(s.teamEmail, s.focusRing)}>
              {p.email}
            </a>
            {/* A fixed column, so the emails end on one line and the chips start on one. */}
            <span className={s.teamSignal}>
              <Signal level={strength} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
