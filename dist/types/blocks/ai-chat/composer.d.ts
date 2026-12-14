import { type KeyboardEvent, type Ref } from "react";
import type { ChatAttachment } from "./types";
interface AutoFieldProps {
    value: string;
    onChange: (value: string) => void;
    label: string;
    placeholder?: string;
    onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
    fieldRef?: Ref<HTMLTextAreaElement>;
    className?: string;
}
/** A textarea that grows with its text: a hidden copy of the text in the same grid cell sets the height. */
export declare function AutoField({ value, onChange, label, placeholder, onKeyDown, fieldRef, className }: AutoFieldProps): import("react").JSX.Element;
/** Enter sends, Shift+Enter breaks the line, and an input method's Enter picks its candidate. */
export declare const sendsOnEnter: (event: KeyboardEvent) => boolean;
export interface ComposerProps {
    placeholder: string;
    /** A reply is on its way: the send button stops it. */
    busy: boolean;
    onSend: (text: string, attachments: ChatAttachment[]) => void;
    onStop: () => void;
    /** Uploads picked, dropped or pasted files. */
    onAttach?: (files: File[]) => Promise<ChatAttachment[]>;
    /** File types to take, as a file input's `accept`. */
    accept?: string;
    announce: (message: string) => void;
    fieldRef?: Ref<HTMLTextAreaElement>;
}
export declare const Composer: import("react").NamedExoticComponent<ComposerProps>;
export {};
