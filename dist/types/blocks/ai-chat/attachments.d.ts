import type { ChatAttachment } from "./types";
export declare const isImage: (file: {
    type?: string;
}) => boolean;
/** A file in the composer: uploading through `onAttach`, ready to send, or failed with the reason. */
type Draft = {
    key: string;
    file: ChatAttachment;
    preview?: string;
} & ({
    status: "uploading";
} | {
    status: "ready";
} | {
    status: "failed";
    error: string;
});
interface DraftOptions {
    accept?: string;
    onAttach?: (files: File[]) => Promise<ChatAttachment[]>;
    announce: (message: string) => void;
}
/**
 * The composer's files. With `onAttach` each batch uploads and its chips become the attachments it resolves to;
 * without it the chips keep the file's name, size and type. Images get a local preview URL either way, revoked when
 * the chip goes and on unmount.
 */
export declare function useDrafts({ accept, onAttach, announce }: DraftOptions): {
    drafts: Draft[];
    add: (files: File[]) => void;
    remove: (key: string) => void;
    clear: () => void;
};
/** A file as a chip: an icon or thumbnail, its name and size, and Remove in the composer. */
export declare function AttachmentChip({ file, thumb, status, error, onRemove, }: {
    file: ChatAttachment;
    thumb?: string;
    status?: Draft["status"];
    error?: string;
    onRemove?: () => void;
}): import("react").JSX.Element;
/** A sent file: an image with a `url` as a thumbnail (a chip again if it fails to load), anything else as a chip. */
export declare function SentAttachment({ file }: {
    file: ChatAttachment;
}): import("react").JSX.Element;
export {};
