import { createContext, useContext, useState, type CSSProperties } from "react";
import { IconArrowRight, IconDownload, IconPlus, IconSettings } from "@tabler/icons-react";
import {
  Button,
  ButtonLink,
  IconButton,
  buttonClass,
  type ButtonSize,
} from "@/components/pui/button/button";
import { PuiProvider, type PuiLinkProps } from "@/components/pui/lib/pui-provider";

const root: CSSProperties = {
  display: "grid",
  gap: 28,
  width: "min(560px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: "var(--pui-leading-compact)",
};
const example: CSSProperties = { display: "grid", gap: 10, justifyItems: "center" };
const row: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
};
const caption: CSSProperties = {
  color: "var(--pui-text-secondary)",
  fontSize: "var(--pui-text-sm)",
  textAlign: "center",
};

const SIZES: { size: ButtonSize; label: string }[] = [
  { size: "xs", label: "Extra small" },
  { size: "sm", label: "Small" },
  { size: "md", label: "Medium" },
  { size: "lg", label: "Large" },
];

const CSV = `data:text/csv;charset=utf-8,${encodeURIComponent("project,status\nAtlas,active\nBeacon,paused\n")}`;

/** Stands in for a router's Link: it reports the route instead of loading a page. */
const Navigate = createContext<(href: string) => void>(() => {});
function RouterLink({ onClick, ...props }: PuiLinkProps) {
  const navigate = useContext(Navigate);
  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        navigate(props.href);
      }}
    />
  );
}

/** PUI Button examples include the xs size, ButtonLink for router links, and buttonClass for any other element. */
export function Examples() {
  const [route, setRoute] = useState("/projects");
  return (
    <div style={root}>
      <div style={example}>
        <div style={row}>
          {SIZES.map(({ size, label }) => (
            <Button key={size} size={size} variant="secondary">
              {label}
            </Button>
          ))}
        </div>
        <div style={row}>
          {SIZES.map(({ size, label }) => (
            <IconButton key={size} size={size} variant="secondary" aria-label={`Add, ${label.toLowerCase()}`}>
              <IconPlus aria-hidden="true" />
            </IconButton>
          ))}
        </div>
        <span style={caption}>size xs, sm, md and lg, on Button and IconButton</span>
      </div>

      <div style={example}>
        <Navigate value={setRoute}>
          <PuiProvider link={RouterLink}>
            <div style={row}>
              <ButtonLink href="/projects/new" size="sm">
                New project <IconArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/settings" variant="secondary" size="sm">
                Settings
              </ButtonLink>
              <ButtonLink href="/settings/profile" variant="ghost" size="sm" icon aria-label="Profile settings">
                <IconSettings aria-hidden="true" />
              </ButtonLink>
            </div>
          </PuiProvider>
        </Navigate>
        <span style={caption} role="status">
          ButtonLink renders the PuiProvider link. Route: {route}
        </span>
      </div>

      <div style={example}>
        <a href={CSV} download="projects.csv" className={buttonClass({ variant: "ghost", size: "xs" })}>
          <IconDownload aria-hidden="true" /> Export CSV
        </a>
        <span style={caption}>buttonClass on a plain download anchor</span>
      </div>
    </div>
  );
}
