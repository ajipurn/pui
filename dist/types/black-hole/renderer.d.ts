export interface Scene {
    /** Content without the targets, and the targets alone, painted at the canvas resolution. */
    content: TexImageSource;
    targets: TexImageSource;
    /** Target rectangles in canvas pixels. */
    rects: {
        x: number;
        y: number;
        w: number;
        h: number;
    }[];
    /** Hole origin in canvas pixels. */
    origin: {
        x: number;
        y: number;
    };
    /** Device pixels per CSS pixel. */
    px: number;
    dark: boolean;
    accent: [number, number, number];
}
export interface Run {
    draw(t: number): void;
    dispose(): void;
}
/** One WebGL2 context per instance; programs compile once, textures and buffers live for one run. */
export declare class Renderer {
    private gl;
    private lens;
    private mesh;
    private hole;
    private quad;
    static create(canvas: HTMLCanvasElement): Renderer | null;
    private constructor();
    private texture;
    /** Uploads a scene and returns a run that draws it at any progress. */
    prepare(scene: Scene): Run;
    clear(): void;
}
