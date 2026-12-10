import { type Role } from "./team-data";
interface RoleSelectProps {
    value: Role;
    onValueChange: (role: Role) => void;
    "aria-label": string;
    /** The invite row's select is a bordered field; member rows use the quiet trigger. */
    field?: boolean;
    disabled?: boolean;
    reduced: boolean;
    /** Carries the block's colour tokens onto the portalled menu. */
    layerClass: string;
}
/**
 * A role select in the shape of a Radix select: a combobox trigger whose label morphs between roles, and a
 * listbox portalled under it, aligned to its end. Focus moves onto the options; arrows, Home, End and typing a
 * letter move it, Enter or Space picks, Escape closes, and pointer presses outside close without passing through.
 */
export declare function RoleSelect({ value, onValueChange, field, disabled, reduced, layerClass, ...aria }: RoleSelectProps): import("react").JSX.Element;
export {};
