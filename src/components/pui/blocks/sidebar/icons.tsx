import {
  IconArchive, IconArrowBackUp, IconCheck, IconChevronDown, IconChevronLeft, IconChevronRight, IconClock, IconCopy,
  IconDots, IconEdit, IconFileCode, IconFileText, IconFolderArrowRight, IconInbox, IconInfoCircle, IconList, IconMail,
  IconPlus, IconSelector, IconSend, IconShieldExclamation, IconStar, IconTag, IconTrash, IconX, type TablerIcon,
} from "@tabler/icons-react";

/** The Tabler icons the sidebars draw, under the names their call sites use. */
const GLYPHS = {
  inbox: IconInbox,
  "chevron-right": IconChevronRight,
  "chevrons-up-down": IconSelector,
  plus: IconPlus,
  check: IconCheck,
  "square-pen": IconEdit,
  star: IconStar,
  "clock-3": IconClock,
  send: IconSend,
  archive: IconArchive,
  tag: IconTag,
  ellipsis: IconDots,
  "file-text": IconFileText,
  "folder-input": IconFolderArrowRight,
  mail: IconMail,
  "shield-alert": IconShieldExclamation,
  trash: IconTrash,
  "undo-2": IconArrowBackUp,
  "chevron-down": IconChevronDown,
  "chevron-left": IconChevronLeft,
  "table-of-contents": IconList,
  copy: IconCopy,
  "file-code-corner": IconFileCode,
  info: IconInfoCircle,
  x: IconX,
} satisfies Record<string, TablerIcon>;

export type IconName = keyof typeof GLYPHS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function Icon({ name, size = 16, strokeWidth, className }: IconProps) {
  const Glyph = GLYPHS[name];
  return <Glyph className={className} size={size} strokeWidth={strokeWidth ?? "var(--pui-icon-stroke, 2)"} aria-hidden="true" />;
}

/** The panel glyph on every rail toggle; its divider slides left as the panel folds. */
export function PanelIcon({ folded, className }: { folded: boolean; className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <rect x="2.75" y="3.75" width="14.5" height="12.5" rx="3.5" />
      <path
        d="M8.25 4.25v11.5"
        style={{
          transform: folded ? "translateX(-2.5px)" : "none",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </svg>
  );
}
