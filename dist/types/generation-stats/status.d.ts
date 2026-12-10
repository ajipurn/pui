import type { GenerationStatus } from "./types";
/**
 * The status icon and word. A new status crossfades in once: the old one fades out in 100ms while the new one
 * fades in over 160ms with a 2px rise, in the same spot. The done check draws itself as it arrives.
 */
export declare function StatusSwap({ status, label }: {
    status: GenerationStatus;
    label: string;
}): import("react").JSX.Element[];
