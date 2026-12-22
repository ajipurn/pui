const t = (s) => ({ type: "spring", visualDuration: s, bounce: 0 }), e = {
  duration: { instant: 0.09, fast: 0.13, standard: 0.18, considered: 0.28, exit: 0.12 },
  ease: {
    standard: [0.25, 0.1, 0.25, 1],
    inOut: [0.65, 0, 0.35, 1],
    enter: [0.23, 1, 0.32, 1],
    exit: [0.2, 0, 0.4, 1]
  },
  spring: {
    snappy: t(0.16),
    morph: t(0.22),
    smooth: t(0.26)
  },
  stagger: { item: 0.03, char: 0.012 },
  blur: { subtle: 1.5, soft: 3 }
};
export {
  e as m
};
