import { AnimatePresence, motion as Motion } from "framer-motion";

const parent = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const child = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

export default function Preloader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible ? (
        <Motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] },
          }}
        >
          <Motion.div className="preloader__inner" variants={parent} initial="hidden" animate="visible">
            <Motion.p className="preloader__label" variants={child}>
              Booting portfolio
            </Motion.p>
            <Motion.div className="preloader__meter" variants={child}>
              <Motion.div
                className="preloader__meter-fill"
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: 1,
                  boxShadow: [
                    "0 0 0 rgba(108, 240, 255, 0)",
                    "0 0 20px rgba(108, 240, 255, 0.5)",
                    "0 0 0 rgba(108, 240, 255, 0)",
                  ],
                }}
                transition={{
                  scaleX: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  boxShadow: { duration: 0.9, ease: "easeOut" },
                }}
              />
            </Motion.div>
          </Motion.div>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  );
}
