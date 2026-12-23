import "../lib/pui-foundation.css";
import { type ReactNode } from "react";
import type { ControlSize } from "../lib/field";
import { type LabelMode } from "./engine";
export type { LabelMode } from "./engine";
export interface LiquidTab {
    value: string;
    label: string;
    icon: ReactNode;
    /** Drawn inside the lens; defaults to `icon` filled in. */
    activeIcon?: ReactNode;
    /** A rolling count shown on the icon. */
    badge?: number;
    /** What screen readers hear with the badge. */
    badgeLabel?: string;
}
export interface LiquidTabBarProps {
    tabs: LiquidTab[];
    value: string;
    onValueChange: (value: string) => void;
    /** Which tabs show their label: the selected one, every tab, or none. */
    labels?: LabelMode;
    /** Accessible name of the tab list. */
    label?: string;
    /** The bar is this control tall, so it lines up with buttons and fields of the same size. */
    size?: ControlSize;
    /** Base id for tab and panel ids. */
    id?: string;
    className?: string;
}
export declare const liquidTabId: (id: string, value: string) => string;
export declare const liquidPanelId: (id: string, value: string) => string;
/**
 * Horizontal navigation for a handful of peer sections. The selection is a lens: a clip-path over an inverted
 * copy of the tabs, so whatever passes under it is redrawn filled in. It slides on the morph spring, leans toward a
 * hovered tab, and can be grabbed and thrown. Widths, label fades and the clip are written per frame by the engine.
 */
export declare function LiquidTabBar({ tabs, value, onValueChange, labels, label, size, id, className }: LiquidTabBarProps): import("react").JSX.Element;
