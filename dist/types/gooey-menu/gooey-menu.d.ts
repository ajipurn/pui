import { type CSSProperties, type ReactNode } from "react";
import { type Direction } from "./engine";
import "../lib/pui-foundation.css";
export interface GooeyMenuItem {
    label: string;
    icon: ReactNode;
    onSelect?: () => void;
    disabled?: boolean;
}
export interface GooeyMenuProps {
    /** Actions; the first sits nearest the button. */
    items: GooeyMenuItem[];
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Where the bubbles travel. */
    direction?: Direction;
    /** Side of the labels when bubbles travel up or down. */
    labelSide?: "start" | "end";
    /** Accessible name of the trigger and the menu. */
    label?: string;
    /** Trigger icon; turns 45 degrees when open. Defaults to a plus. */
    icon?: ReactNode;
    /** Trigger diameter in px; items are 80% of it. */
    size?: number;
    /** Space between bubbles in px. */
    gap?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * A floating action button whose actions bud off it like drops of liquid. Bubbles are plain circles in one layer
 * merged by an SVG blur and alpha threshold, so they stretch, neck and pinch off; icons and labels sit in a crisp
 * layer above. The engine drives every transform per frame; fades run on WAAPI.
 */
export declare function GooeyMenu({ items, open, defaultOpen, onOpenChange, direction, labelSide, label, icon, size, gap, className, style, }: GooeyMenuProps): import("react").JSX.Element;
