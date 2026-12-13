/** An independent prefix buffer for each menu. A newly opened menu starts fresh. */
export declare function useTypeahead(open: boolean, delay?: number): ((key: string, labels: string[], current: number) => number) & {
    reset: () => void;
    active: () => boolean;
};
