interface StepperProps {
    /** Index of the current step; 4 once every step is done. */
    current: number;
    /** Done steps can be revisited unless the import has started. */
    locked: boolean;
    onGo: (index: number) => void;
}
/**
 * Four marks joined by connectors. The filled mark travels to the current step while the connector behind
 * it fills; a finished step swaps its number for a check.
 */
export declare function Stepper({ current, locked, onGo }: StepperProps): import("react").JSX.Element;
export {};
