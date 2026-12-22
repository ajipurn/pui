import type { SidebarPerson } from "./model";
interface AvatarProps {
    person: SidebarPerson;
    /** Diameter in px, border included. 32 and up gets the larger presence dot. */
    size?: number;
    /** Presence dot: green when online, grey when away. */
    presence?: "online" | "away";
    /** Overrides the image label. */
    label?: string;
    className?: string;
}
/** A round photo, or the person's initials, with a hairline ring and an optional presence dot. */
export declare function Avatar({ person, size, presence, label, className }: AvatarProps): import("react").JSX.Element;
export {};
