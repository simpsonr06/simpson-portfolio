export const SIGNAL_EASE = [0.22, 1, 0.36, 1] as const;

export const signalTransitions = {
  reveal: {
    duration: 0.5,
    ease: SIGNAL_EASE,
  },
  staggerChild: {
    duration: 0.42,
    ease: SIGNAL_EASE,
  },
  micro: {
    duration: 0.2,
    ease: SIGNAL_EASE,
  },
} as const;
