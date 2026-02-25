import { motion as Motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundLayers() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <div className="background-layers" aria-hidden="true">
      <Motion.div className="background-layers__glow background-layers__glow--one" style={{ y }} />
      <Motion.div
        className="background-layers__glow background-layers__glow--two"
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "18%"]) }}
      />
      <div className="background-layers__grid" />
      <div className="background-layers__noise" />
    </div>
  );
}
