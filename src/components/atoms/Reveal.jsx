import { motion as Motion, useReducedMotion } from "framer-motion";
import { easing } from "../../utils/motion";

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  amount = 0.35,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ delay, duration: 0.72, ease: easing }}
    >
      {children}
    </Motion.div>
  );
}
