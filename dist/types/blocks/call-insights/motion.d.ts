import { type RefObject } from "react";
/** Whether the element is on screen; `seen` latches the first time it is. */
export declare function useInView(ref: RefObject<Element | null>): {
    inView: boolean;
    seen: boolean;
};
