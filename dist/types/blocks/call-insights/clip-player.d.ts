import type { CallMoment } from "./types";
export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "error";
/** 0:07 for clip positions. */
export declare const clipTime: (s: number) => string;
/** 06:41 for call positions, 1:02:03 past an hour. */
export declare function callTime(s: number): string;
interface PlayerOptions {
    moment: CallMoment;
    speakerName: string;
    /** Resolves when the clip can play; without it the clip plays at once. */
    loadClip?: (moment: CallMoment, signal: AbortSignal) => Promise<void>;
    announce: (text: string) => void;
    /** Playback time only advances while the card is on screen. */
    running: boolean;
    /** Called once a finished clip has rested and rewound. */
    onEnded: () => void;
}
export type ClipPlayerHandle = ReturnType<typeof useClipPlayer>;
/**
 * Playback for the selected moment's clip. The position lives in a ref and is written to the
 * waveform's --p each frame; React re-renders only when the whole second changes.
 */
export declare function useClipPlayer(options: PlayerOptions): {
    status: PlayerStatus;
    second: number;
    waveRef: import("react").RefObject<HTMLDivElement | null>;
    toggle: () => void;
    play: () => void;
    seek: (seconds: number) => void;
    position: () => number;
};
/** The play button, the seekable waveform and the clip time. */
export declare function ClipPlayer({ player, moment }: {
    player: ClipPlayerHandle;
    moment: CallMoment;
}): import("react").JSX.Element;
export {};
