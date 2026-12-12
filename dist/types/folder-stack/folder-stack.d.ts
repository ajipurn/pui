import "../lib/pui-foundation.css";
export interface FolderStackItem {
    id: string;
    src: string;
    alt: string;
    title?: string;
}
export interface FolderStackProps {
    /** Files in the folder. The first maxVisible are fanned; the label counts all of them. */
    items: FolderStackItem[];
    /** Folder name, shown under the folder and used for its accessible name. */
    label: string;
    open?: boolean;
    defaultOpen?: boolean;
    /** Called when hover, click, or Escape asks to open or close. */
    onOpenChange?: (open: boolean) => void;
    /** Opens while a mouse rests on the folder and closes when it leaves, unless the folder was clicked open. */
    openOnHover?: boolean;
    /** Called with the file that opened as a preview, and with null when the preview closes. */
    onPreview?: (item: FolderStackItem | null) => void;
    maxVisible?: number;
    /** Extra class on the stage. Set --folder-stack-height to change its height (default 400px). */
    className?: string;
}
/**
 * A folder with photos peeking over the rim. Hover or click and the front flap falls open while the files rise into a
 * fanned hand; click a file to fly it into a preview, and close the folder to tuck every file back in.
 */
export declare function FolderStack({ items, label, open: openProp, defaultOpen, onOpenChange, openOnHover, onPreview, maxVisible, className, }: FolderStackProps): import("react").JSX.Element;
