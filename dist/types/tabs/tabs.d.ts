import { type ComponentPropsWithRef } from "react";
import * as Tab from "@radix-ui/react-tabs";
import type { ControlSize } from "../lib/field";
import "../lib/pui-foundation.css";
export type TabsProps = ComponentPropsWithRef<typeof Tab.Root> & {
    size?: ControlSize;
};
export declare function Tabs({ size, className, ...props }: TabsProps): import("react").JSX.Element;
export declare function TabsList({ ref, className, ...props }: ComponentPropsWithRef<typeof Tab.List>): import("react").JSX.Element;
export declare function TabsTrigger({ className, ...props }: ComponentPropsWithRef<typeof Tab.Trigger>): import("react").JSX.Element;
export declare function TabsContent({ className, ...props }: ComponentPropsWithRef<typeof Tab.Content>): import("react").JSX.Element;
