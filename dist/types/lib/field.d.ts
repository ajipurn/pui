import { type ReactNode } from "react";
export type ControlSize = "xs" | "sm" | "md" | "lg";
export interface FieldProps {
    label: ReactNode;
    hideLabel?: boolean;
    description?: string;
    error?: string;
    rootClassName?: string;
    size?: ControlSize;
}
export declare function useField(id: string | undefined, props: FieldProps, describedBy?: string): {
    attributes: {
        id: string;
        "aria-invalid": boolean | undefined;
        "aria-describedby": string | undefined;
    };
    wrap: (control: ReactNode) => import("react").JSX.Element;
};
