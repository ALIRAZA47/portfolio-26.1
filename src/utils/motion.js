export const easing = [0.22, 1, 0.36, 1];

export const fadeUp = (delay = 0, duration = 0.7, y = 36) => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration, ease: easing },
  },
});

export const stagger = (staggerChildren = 0.09, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
