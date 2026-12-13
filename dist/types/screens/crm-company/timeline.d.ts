import { type CrmActivityGroup, type CrmCompanyRecord, type Filter, type Stage } from "./model";
export type Jump = (to: "files" | "emails") => void;
export declare const ALL: Filter[];
/** Which types the timeline shows. The menu stays open while you tick; the badge counts the types still on. */
export declare function Filters({ groups, shown, onShown }: {
    groups: CrmActivityGroup[];
    shown: Filter[];
    onShown: (next: Filter[]) => void;
}): import("react").JSX.Element;
export declare function Empty({ onReset }: {
    onReset: () => void;
}): import("react").JSX.Element;
/** Groups in order. A year heads the first past group of each year, as filtering hides some. */
export declare function Timeline({ groups: list, company, onJump }: {
    groups: CrmActivityGroup[];
    company: CrmCompanyRecord;
    onJump: Jump;
}): import("react").JSX.Element;
export declare function StageToken({ stage }: {
    stage: Stage;
}): import("react").JSX.Element;
