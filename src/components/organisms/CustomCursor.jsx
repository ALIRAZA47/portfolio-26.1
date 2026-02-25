import { useEffect, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";

const SPRING = { stiffness: 380, damping: 34, mass: 0.24 };

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHoveringAction, setIsHoveringAction] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const x = useSpring(cursorX, SPRING);
  const y = useSpring(cursorY, SPRING);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      setEnabled(pointerQuery.matches && !reduceQuery.matches);
    };

    syncEnabled();
    pointerQuery.addEventListener("change", syncEnabled);
    reduceQuery.addEventListener("change", syncEnabled);

    return () => {
      pointerQuery.removeEventListener("change", syncEnabled);
      reduceQuery.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const onMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const onOver = (event) => {
      const interactive = event.target.closest(
        "a, button, input, textarea, [data-cursor='interactive']"
      );
      setIsHoveringAction(Boolean(interactive));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <Motion.div
        className="cursor cursor--core"
        style={{ x, y }}
        animate={{ scale: isHoveringAction ? 1.4 : 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
      />
      <Motion.div
        className="cursor cursor--ring"
        style={{ x, y }}
        animate={{ scale: isHoveringAction ? 1.8 : 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
      />
    </>
  );
}
