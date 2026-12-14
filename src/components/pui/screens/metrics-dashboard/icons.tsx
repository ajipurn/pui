import {
  IconActivity, IconArrowDown, IconArrowDownRight, IconArrowUpRight, IconBookmark, IconCalendarEvent, IconCalendarWeek,
  IconChevronDown, IconChevronRight, IconCopy, IconDevices, IconDirections, IconDownload, IconFileText, IconFilter,
  IconLayoutDashboard, IconLayoutSidebar, IconLink, IconMapPin, IconMenu, IconPlus, IconRotate, IconSearch, IconSelector,
  IconTarget, IconWorld, IconX, type TablerIcon,
} from "@tabler/icons-react";

/** The Tabler line icons the screen draws, under the names its call sites use. */
const LINE = {
  panelLeft: IconLayoutSidebar,
  chevronDown: IconChevronDown,
  chevronRight: IconChevronRight,
  chevronsUpDown: IconSelector,
  search: IconSearch,
  layoutDashboard: IconLayoutDashboard,
  fileText: IconFileText,
  signpost: IconDirections,
  mapPin: IconMapPin,
  monitorSmartphone: IconDevices,
  target: IconTarget,
  bookmark: IconBookmark,
  plus: IconPlus,
  calendarRange: IconCalendarWeek,
  calendarDays: IconCalendarEvent,
  activity: IconActivity,
  menu: IconMenu,
  download: IconDownload,
  listFilter: IconFilter,
  arrowUpRight: IconArrowUpRight,
  arrowDownRight: IconArrowDownRight,
  arrowDown: IconArrowDown,
  link2: IconLink,
  globe: IconWorld,
  x: IconX,
  copy: IconCopy,
  rotateCcw: IconRotate,
} satisfies Record<string, TablerIcon>;

export type IconName = keyof typeof LINE;

export function Icon({ name, size = 16, stroke, className }: { name: IconName; size?: number; stroke?: number; className?: string }) {
  const Glyph = LINE[name];
  return <Glyph size={size} strokeWidth={stroke ?? "var(--pui-icon-stroke, 2)"} className={className} aria-hidden="true" />;
}

/** Filled brand marks for the referrers that have one; the rest fall back to a line icon. */
const BRANDS: Record<string, { color?: string; d: string }> = {
  google: {
    color: "#4285F4",
    d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
  },
  x: { d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
  hackernews: {
    color: "#FF6600",
    d: "M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z",
  },
  github: {
    d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  linkedin: {
    color: "#0A66C2",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  substack: { color: "#FF6719", d: "M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" },
  youtube: {
    color: "#FF0000",
    d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  bluesky: {
    color: "#1185FE",
    d: "M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z",
  },
};

/** A referrer's mark: its brand logo in brand colour, a link for direct traffic, a globe otherwise. */
export function SourceLogo({ id, size = 16, logoClass, mutedClass }: { id: string; size?: number; logoClass: string; mutedClass: string }) {
  const brand = BRANDS[id];
  if (!brand) return <Icon name={id === "direct" ? "link2" : "globe"} size={size} className={mutedClass} />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={logoClass} style={brand.color ? { color: brand.color } : undefined}>
      <path d={brand.d} fill="currentColor" />
    </svg>
  );
}

/** The default site mark: a pie with one wedge pulled out. */
export function WedgeMark() {
  return (
    <svg viewBox="0 0 24 24" focusable="false">
      <path d="M11.3 12.7H18.8A7.5 7.5 0 1 1 11.3 5.2ZM12.7 11.3V3.8A7.5 7.5 0 0 1 20.2 11.3Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
