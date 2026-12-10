// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the Base UI menu adapter and the dropdown-menu primitive merged into one file and cut to the parts the sidebar uses; the menu is not modal and portals into the sidebar's popup layer instead of a span in place, and the primitive's Tailwind classes, with the sidebar's overrides of them as tailwind-merge combined them, are in dropdown-menu.module.css.
"use client";

import { useContext, type ComponentProps, type ReactNode } from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { PopupLayer } from "./popup-layer";
import s from "./dropdown-menu.module.css";

// Not modal, like the preview's menu: the list keeps scrolling and the rail keeps its hover and tooltips while the flyout is open.
function DropdownMenu({ children }: { children: ReactNode }) {
  return <BaseMenu.Root modal={false}>{children}</BaseMenu.Root>;
}

function DropdownMenuTrigger(props: BaseMenu.Trigger.Props) {
  return <BaseMenu.Trigger data-slot="menu-trigger" {...props} />;
}

type Side = "top" | "bottom" | "left" | "right";

// Aligned to the start, 4px off the trigger by default.
function DropdownMenuContent({ side, align = "start", sideOffset = 4, alignOffset = 0, children }: { side?: Side; align?: "start" | "center" | "end"; sideOffset?: number; alignOffset?: number; children: ReactNode }) {
  const layer = useContext(PopupLayer);
  return (
    <BaseMenu.Portal container={layer}>
      <BaseMenu.Positioner side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} style={{ zIndex: 50 }}>
        <BaseMenu.Popup data-slot="menu-content" className={s.content}>
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

type DropdownMenuItemProps = Omit<ComponentProps<typeof BaseMenu.Item>, "onSelect" | "className"> & {
  className?: string;
  // Runs on pointer or keyboard selection; `event.preventDefault()` keeps the menu open.
  onSelect?: (event: Event) => unknown;
};

function DropdownMenuItem({ className, onSelect, onClick, ...props }: DropdownMenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      className={className ? `${s.item} ${className}` : s.item}
      onClick={(event) => {
        onClick?.(event);
        if (!onSelect) return;
        onSelect(event.nativeEvent);
        if (event.nativeEvent.defaultPrevented) event.preventBaseUIHandler();
      }}
      {...props}
    />
  );
}

function DropdownMenuSeparator() {
  return <BaseMenu.Separator data-slot="menu-separator" className={s.separator} />;
}

export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger };
