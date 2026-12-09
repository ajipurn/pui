import type { ReactNode } from "react";
import type { LeadCrmId, LeadSignalKind } from "./lead-data";
export declare const RotateIcon: () => import("react").JSX.Element;
export declare const ChevronIcon: ({ className }: {
    className?: string;
}) => import("react").JSX.Element;
export declare const CheckIcon: () => import("react").JSX.Element;
export declare const AlertIcon: () => import("react").JSX.Element;
export declare const SignalIcon: ({ kind }: {
    kind: LeadSignalKind;
}) => import("react").JSX.Element;
/** The Claude starburst shown before the model name. */
export declare const ClaudeMark: ({ className }: {
    className?: string;
}) => import("react").JSX.Element;
export declare function CrmLogo({ crm, size }: {
    crm: LeadCrmId;
    size: number;
}): import("react").JSX.Element;
/** A known company mark by id, the caller's own node, or the company's first letter. */
export declare function CompanyMark({ mark, company, monogramClass }: {
    mark: unknown;
    company: string;
    monogramClass: string;
}): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | import("react").JSX.Element | null | undefined;
