/** Leave transform to Motion when the list itself animates into place. */
export declare function useOptionPosition(open: boolean, transform?: boolean): {
    placement: import("@floating-ui/utils").Placement;
    strategy: import("@floating-ui/utils").Strategy;
    middlewareData: import("@floating-ui/core").MiddlewareData;
    x: number;
    y: number;
    isPositioned: boolean;
    update: () => void;
    floatingStyles: React.CSSProperties;
    refs: {
        reference: import("react").MutableRefObject<HTMLElement | null>;
        floating: React.MutableRefObject<HTMLElement | null>;
        setReference: (node: HTMLElement | null) => void;
        setFloating: (node: HTMLElement | null) => void;
    };
    elements: {
        reference: HTMLElement | null;
        floating: HTMLElement | null;
    };
};
