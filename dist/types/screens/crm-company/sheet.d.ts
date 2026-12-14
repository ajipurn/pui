import * as React from "react";
import { Drawer as Base } from "@base-ui/react/drawer";
type Side = "left" | "right";
type Container = HTMLElement | null;
type SheetProps = Omit<Base.Root.Props, "swipeDirection"> & {
    /** The edge it slides in from. */
    side?: Side;
    /** The element the sheet and its backdrop cover; it needs `position: relative`. */
    container: Container;
};
declare function Sheet({ side, container, open, onOpenChange, ...props }: SheetProps): React.JSX.Element;
declare function SheetContent({ className, initialFocus, ...props }: Base.Popup.Props & {
    className?: string;
}): React.JSX.Element | null;
declare function SheetTitle({ className, ...props }: Base.Title.Props & {
    className?: string;
}): React.JSX.Element;
export { Sheet, SheetContent, SheetTitle };
