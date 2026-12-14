import { type ReactNode } from "react";
/**
 * Shows one step at a time. A new step slides and un-blurs in from the direction of travel while the old
 * one leaves the other way, lifted out of flow; the card springs to the new step's height.
 */
export declare function StepViewport({ stepKey, dir, children }: {
    stepKey: string;
    dir: number;
    children: ReactNode;
}): import("react").JSX.Element;
