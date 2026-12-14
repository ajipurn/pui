import * as React from "react";
import { Popover as Base } from "@base-ui/react/popover";
type Side = "top" | "bottom" | "left" | "right" | "start" | "end";
type Container = Base.Portal.Props["container"];
type PopoverProps = Base.Root.Props & {
    container?: Container;
};
declare function Popover({ container, open, defaultOpen, onOpenChange, onOpenChangeComplete, ...props }: PopoverProps): React.JSX.Element;
declare function PopoverTrigger(props: Omit<Base.Trigger.Props, "render">): React.JSX.Element;
type PopoverContentProps = Base.Popup.Props & Pick<Base.Positioner.Props, "align" | "sideOffset" | "alignOffset" | "collisionPadding" | "arrowPadding" | "anchor"> & {
    side?: Side;
    container?: Container;
    keepMounted?: boolean;
};
declare function PopoverContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, container, keepMounted, ...props }: PopoverContentProps): React.JSX.Element;
export { Popover, PopoverContent, PopoverTrigger };
