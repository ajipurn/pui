import { useState } from "react";
import { IconChevronRight, IconFileText, IconFolder } from "@tabler/icons-react";
import { Breadcrumb } from "@/components/pui/breadcrumb/breadcrumb";
import s from "./breadcrumb-demo.module.css";

type Page = { label: string; pages?: Page[] };

const projects: Page = {
  label: "Projects",
  pages: [
    {
      label: "Orbit launch",
      pages: [
        { label: "Design review", pages: [{ label: "Motion pass" }, { label: "Final copy" }] },
        { label: "Launch plan" },
      ],
    },
    { label: "Billing", pages: [{ label: "Invoices", pages: [{ label: "November" }] }, { label: "Plans" }] },
  ],
};
const start = [projects, projects.pages![0], projects.pages![0].pages![0]];

/** A file browser: open a page from the list to go deeper, pick a crumb to come back up. */
export function BreadcrumbDemo() {
  const [trail, setTrail] = useState(start);
  const here = trail[trail.length - 1];
  const path = trail.map((page) => page.label).join("/");
  return (
    <div className={s.card}>
      <div className={s.frame}>
        <Breadcrumb ariaLabel="Project path" items={trail.map((page, index) => ({
          label: page.label,
          onClick: index === trail.length - 1 ? undefined : () => setTrail(trail.slice(0, index + 1)),
        }))} />
      </div>
      <div className={s.pages}>
        {here.pages?.length ? (
          <ul key={path} className={s.rows} aria-label={"Pages in " + here.label}>
            {here.pages.map((page) => (
              <li key={page.label}>
                <button type="button" className={s.row} onClick={() => setTrail([...trail, page])}>
                  {page.pages ? <IconFolder size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden /> : <IconFileText size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />}
                  <span>{page.label}</span>
                  <IconChevronRight size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        ) : <p key={path} className={s.empty}>No pages inside {here.label}</p>}
      </div>
    </div>
  );
}
