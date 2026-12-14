import { type CSSProperties } from "react";
import "../lib/pui-foundation.css";
export interface PadlockToggleProps {
    /** Controlled locked state. Leave it out for uncontrolled use. */
    checked?: boolean;
    defaultChecked?: boolean;
    /** Called when a click, a key press, a push or a pull asks to lock or unlock. */
    onCheckedChange?: (locked: boolean) => void;
    /** Called when the shackle lands in the body (true) or hits its collar on the way out (false). */
    onSnap?: (locked: boolean) => void;
    onLabel?: string;
    offLabel?: string;
    onDescription?: string;
    offDescription?: string;
    /** Accessible name of the switch. Defaults to onLabel. */
    label?: string;
    /** Width of the padlock in pixels. It shrinks to 56% of narrow containers. */
    size?: number;
    /** Submits "on" with a form under this name while locked. */
    name?: string;
    haptics?: boolean;
    disabled?: boolean;
    /** Any CSS color for the keyhole light. */
    accent?: string;
    className?: string;
    style?: CSSProperties;
}
export declare function PadlockToggle({ checked: controlled, defaultChecked, onCheckedChange, onSnap, onLabel, offLabel, onDescription, offDescription, label, size, name, haptics, disabled, accent, className, style, }: PadlockToggleProps): import("react").JSX.Element;
