/**
 * Paints a DOM subtree into two canvases: the content without the targets, and the targets alone. It covers what
 * list rows are made of: background colours, uniform borders, border radii, opacity, overflow clips, single and
 * multi-line text (with ellipsis), images and inline SVG icons. Box shadows, gradients, pseudo elements and cross
 * origin images are skipped.
 */
export interface Painting {
    content: HTMLCanvasElement;
    targets: HTMLCanvasElement;
}
/**
 * Paints `root` at `scale` device pixels per CSS pixel. Elements inside `targets` go to the targets canvas, the
 * rest to the content canvas. Targets the caller has hidden are painted as if visible.
 */
export declare function paint(root: HTMLElement, targets: Element[], scale: number): Promise<Painting>;
