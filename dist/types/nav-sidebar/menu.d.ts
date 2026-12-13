import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
declare function Menu({ open, defaultOpen, onOpenChange, onOpenChangeComplete, modal, ...props }: BaseMenu.Root.Props): React.JSX.Element;
declare function MenuTrigger({ render, ...props }: BaseMenu.Trigger.Props): React.JSX.Element;
type MenuContentProps = BaseMenu.Popup.Props & Pick<BaseMenu.Positioner.Props, "side" | "align" | "sideOffset">;
declare function MenuContent({ side, align, sideOffset, ...props }: MenuContentProps): React.JSX.Element;
type MenuItemProps = Omit<BaseMenu.Item.Props, "onSelect" | "closeOnClick"> & {
    closeOnSelect?: boolean;
    onSelect?: (event: Event) => unknown;
};
declare function MenuItem({ closeOnSelect, onSelect, onClick, ...props }: MenuItemProps): React.JSX.Element;
declare function MenuCheckboxItem({ closeOnSelect, ...props }: Omit<BaseMenu.CheckboxItem.Props, "closeOnClick"> & {
    closeOnSelect?: boolean;
}): React.JSX.Element;
declare function MenuRadioGroup(props: BaseMenu.RadioGroup.Props): React.JSX.Element;
declare function MenuRadioItem({ closeOnSelect, ...props }: Omit<BaseMenu.RadioItem.Props, "closeOnClick"> & {
    closeOnSelect?: boolean;
}): React.JSX.Element;
declare function MenuGroup(props: BaseMenu.Group.Props): React.JSX.Element;
declare function MenuSeparator(props: BaseMenu.Separator.Props): React.JSX.Element;
export { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger };
