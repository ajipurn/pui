import { type BindDragOptions } from "@ui-sdk/core";
import { type PointerEvent } from "react";
/** One captured pointer per control. The SDK coalesces moves per frame and flushes the last move on release. */
export declare function useDrag(): (event: PointerEvent, options: BindDragOptions) => void;
