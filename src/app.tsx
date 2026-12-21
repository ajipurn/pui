import { command } from "./components/pui/lib/keyboard";
import { isComposing } from "@ui-sdk/core";
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { IconDeviceDesktop, IconMenu, IconMoon, IconSun, IconX, type TablerIcon } from "@tabler/icons-react";
import { useOverlayScrollbars } from "overlayscrollbars-react";
import { version } from "../package.json";
import { DEMOS, ENTRIES, GROUPS, ThemeStudio, type DemoKey } from "./catalog";
import DocPage from "./doc-page";
import { Sidebar } from "./sidebar";
import { BrandDuck } from "./brand-duck";
import { PAGE_SCROLLBARS } from "./scrollbars";
import { studioDefaults } from "./studio-settings";

type Theme = "system" | "light" | "dark";

const THEMES: { value: Theme; label: string; Icon: TablerIcon }[] = [
  { value: "system", label: "System", Icon: IconDeviceDesktop },
  { value: "light", label: "Light", Icon: IconSun },
  { value: "dark", label: "Dark", Icon: IconMoon },
];

function readTheme(): Theme {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("light", "dark");
    if (theme !== "system") html.classList.add(theme);
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return [theme, setTheme] as const;
}

function readDemo(): DemoKey {
  const key = location.hash.slice(1);
  return Object.hasOwn(DEMOS, key) ? (key as DemoKey) : "theme";
}

function useDemo() {
  const [demo, setDemo] = useState<DemoKey>(readDemo);
  useEffect(() => {
    const onHash = () => setDemo(readDemo());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return demo;
}

export function App() {
  const [theme, setTheme] = useTheme();
  const current = useDemo();
  const [settings, setSettings] = useState(studioDefaults);
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.dataset.puiAccent = settings.accent;
    html.dataset.puiRadius = settings.radius;
    return () => {
      delete html.dataset.puiAccent;
      delete html.dataset.puiRadius;
    };
  }, [settings.accent, settings.radius]);
  const entry = ENTRIES.find((e) => e.key === current)!;
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = useCallback(() => setNavOpen(false), []);
  const searchRef = useRef<HTMLInputElement>(null);
  const [initBodyScrollbars] = useOverlayScrollbars({ options: PAGE_SCROLLBARS });

  // On the body, window.scrollTo and the sticky top bar keep working as with native scrolling.
  useEffect(() => {
    initBodyScrollbars(document.body);
  }, [initBodyScrollbars]);

  useEffect(() => {
    document.title = `${entry.label} · pui`;
    window.scrollTo(0, 0);
    setNavOpen(false);
  }, [entry]);

  // The search lives in the sidebar, which is a closed drawer only on narrow screens.
  const openSearch = () => {
    if (matchMedia(DRAWER_QUERY).matches) setNavOpen(true);
    requestAnimationFrame(() => searchRef.current?.select());
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isComposing(event)) return;
      if (command(event, "k")) {
        event.preventDefault();
        openSearch();
      } else if (event.key === "Escape") {
        setNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="shell">
      <header className="topbar">
        <button type="button" className="icon-btn menu-btn" aria-label="Navigation" aria-expanded={navOpen} onClick={() => setNavOpen((open) => !open)}>
          {navOpen ? <IconX aria-hidden="true" size={16} /> : <IconMenu aria-hidden="true" size={16} />}
        </button>
        <a className="brand" href={`#${ENTRIES[0].key}`}>
          <BrandDuck />
          pui <span>v{version}</span>
        </a>
        <nav className="topnav" aria-label="Sections">
          {GROUPS.map((group) => {
            const first = ENTRIES.find((e) => e.kind === group.kind);
            return first ? (
              <a key={group.kind} href={`#${first.key}`} aria-current={entry.kind === group.kind ? "true" : undefined}>
                {group.label}
              </a>
            ) : null;
          })}
        </nav>
        <div className="topbar-end">
          <a className="icon-btn github" href="https://github.com/ajipurn/pui" aria-label="GitHub repository" title="GitHub repository">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.31c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
            </svg>
          </a>
          <div className="seg" role="group" aria-label="Theme" style={{ "--i": THEMES.findIndex((t) => t.value === theme) } as CSSProperties}>
            {THEMES.map(({ value, label, Icon }) => (
              <button key={value} type="button" aria-label={label} title={label} aria-pressed={theme === value} onClick={() => setTheme(value)}>
                <Icon size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="shell-body">
        <div className="scrim" hidden={!navOpen} onClick={() => setNavOpen(false)} />
        <Sidebar current={entry.key} open={navOpen} searchRef={searchRef} onNavigate={closeNav} />
        <Suspense fallback={<main className="loading" aria-label="Loading page" />}>
          {current === "theme" ? (
            <ThemeStudio appearance={theme} settings={settings} onChange={setSettings} />
          ) : (
            <DocPage key={entry.key} entry={entry} Demo={DEMOS[current].Demo} settings={settings} />
          )}
        </Suspense>
      </div>
    </div>
  );
}

/** Matches `@media (max-width: 899px)` in app.css, where the sidebar becomes a drawer. */
const DRAWER_QUERY = "(max-width: 899px)";
