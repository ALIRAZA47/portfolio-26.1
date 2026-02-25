import { useMemo, useRef } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";

const SPRING = { stiffness: 260, damping: 20, mass: 0.35 };

export default function MagneticButton({
  children,
  href,
  variant = "solid",
  className = "",
  ariaLabel,
}) {
  const nodeRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const classes = useMemo(
    () => `magnetic-button magnetic-button--${variant} ${className}`.trim(),
    [className, variant]
  );

  const handleMove = (event) => {
    const node = nodeRef.current;
    if (!node) {
      return;
    }
    const rect = node.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;
    const offsetX = ((relX / rect.width) * 2 - 1) * 8;
    const offsetY = ((relY / rect.height) * 2 - 1) * 8;

    x.set(offsetX);
    y.set(offsetY);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Motion.a
      ref={nodeRef}
      href={href}
      className={classes}
      aria-label={ariaLabel}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.98 }}
    >
      <span>{children}</span>
    </Motion.a>
  );
}
