"use client";

import { ChevronRight } from "lucide-react";
import type { MouseEvent } from "react";
import { PuiLink } from "../lib/pui-provider";
import "../lib/pui-foundation.css";
import s from "./breadcrumb.module.css";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  ariaLabel?: string;
  className?: string;
}

export function Breadcrumb({ items, ariaLabel = "Breadcrumb", className }: BreadcrumbProps) {
  if (items.length === 0) return null;
  return (
    <nav aria-label={ariaLabel} className={[s.nav, className].filter(Boolean).join(" ")} data-slot="breadcrumb">
      <ol className={s.list}>
        {items.map(({ label, href, onClick }, index) => {
          const current = index === items.length - 1 ? "page" : undefined;
          return (
            <li key={index} className={s.crumb}>
              {index > 0 && <ChevronRight aria-hidden size="1em" className={s.arrow} />}
              {href != null ? (
                <PuiLink href={href} aria-current={current} onClick={onClick} className={s.link}>{label}</PuiLink>
              ) : onClick ? (
                <button type="button" aria-current={current} onClick={onClick} className={s.link}>{label}</button>
              ) : <span aria-current={current}>{label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
