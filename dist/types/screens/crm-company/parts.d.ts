import { type ReactNode } from "react";
import { type CrmPerson, type CrmWorkspace, type PersonId, type Strength } from "./model";
export declare const cx: (...names: (string | false | null | undefined)[]) => string;
export declare const PeopleProvider: import("react").Provider<Record<string, CrmPerson>>;
/** A person by id; an unknown id reads as its own name, so a missing entry never breaks a row. */
export declare function usePerson(id: PersonId): CrmPerson;
/** A face: initials on a neutral tint (`one` letter where faces overlap). 20px unless `size` says otherwise. */
export declare function CrmFace({ name, size, one, className }: {
    name: string;
    size?: 16 | 20 | 28 | 32 | 36;
    one?: boolean;
    className?: string;
}): import("react").JSX.Element;
/** The face of someone in `people`. */
export declare function Face({ id, ...props }: {
    id: PersonId;
    size?: 16 | 20 | 28 | 32 | 36;
    one?: boolean;
    className?: string;
}): import("react").JSX.Element;
/**
 * Overlapping faces, each cut out of the card by a 2px ring; past `max` the rest is a count. The first face sits on
 * top, so each one hides only the edge of the next and an initial stays whole.
 */
export declare function Faces({ ids, max }: {
    ids: PersonId[];
    max?: number;
}): import("react").JSX.Element;
/** An app's logo glyph, or the name's initial without one; it fills its box. */
export declare function Logo({ logo, name, className }: {
    logo?: ReactNode;
    name: string;
    className?: string;
}): import("react").JSX.Element;
/** The company's logo as an app tile: its glyph on the detail wash, edged by a tinted hairline. */
export declare function CompanyLogo({ logo, name, className }: {
    logo?: ReactNode;
    name: string;
    className?: string;
}): import("react").JSX.Element;
/** A workspace's mark: its logo on the workspace's tile. */
export declare function WorkspaceMark({ workspace, className }: {
    workspace: CrmWorkspace;
    className?: string;
}): import("react").JSX.Element;
/** Connection strength as four rising bars, lit up to its level, with the word beside them. */
export declare function Signal({ level }: {
    level: Strength;
}): import("react").JSX.Element;
