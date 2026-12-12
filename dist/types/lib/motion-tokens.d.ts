export declare const motionTokens: {
    readonly duration: {
        readonly instant: 0.09;
        readonly fast: 0.13;
        readonly standard: 0.18;
        readonly considered: 0.28;
        readonly exit: 0.12;
    };
    readonly ease: {
        readonly standard: readonly [0.25, 0.1, 0.25, 1];
        readonly inOut: readonly [0.65, 0, 0.35, 1];
        readonly enter: readonly [0.23, 1, 0.32, 1];
        readonly exit: readonly [0.2, 0, 0.4, 1];
    };
    readonly spring: {
        readonly snappy: {
            readonly type: "spring";
            readonly visualDuration: number;
            readonly bounce: 0;
        };
        readonly morph: {
            readonly type: "spring";
            readonly visualDuration: number;
            readonly bounce: 0;
        };
        readonly smooth: {
            readonly type: "spring";
            readonly visualDuration: number;
            readonly bounce: 0;
        };
        readonly responsive: {
            readonly type: "spring";
            readonly stiffness: 625;
            readonly damping: 50;
        };
        readonly gentle: {
            readonly type: "spring";
            readonly stiffness: 256;
            readonly damping: 32;
        };
    };
    readonly stagger: {
        readonly item: 0.03;
        readonly line: 0.065;
        readonly word: 0.032;
        readonly char: 0.012;
    };
    readonly blur: {
        readonly subtle: 1.5;
        readonly soft: 3;
        readonly text: 6;
    };
};
