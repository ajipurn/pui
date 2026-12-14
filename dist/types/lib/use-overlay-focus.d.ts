/** Controlled overlays can be opened by actions that aren't Radix triggers. */
export declare function useOverlayFocus(modal: boolean, onOpen?: (event: Event) => void, onClose?: (event: Event) => void): {
    onOpenAutoFocus(event: Event): void;
    onCloseAutoFocus(event: Event): void;
};
