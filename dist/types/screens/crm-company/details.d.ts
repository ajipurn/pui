import { type CrmCompanyRecord } from "./model";
/** `onClose` adds a close button, for the sheet below 1280px. */
export declare function Details({ company, onClose }: {
    company: CrmCompanyRecord;
    onClose?: () => void;
}): import("react").JSX.Element;
/** The Team tab: the company's people, closest first, with how well you know each. */
export declare function Team({ team }: {
    team: CrmCompanyRecord["team"];
}): import("react").JSX.Element;
