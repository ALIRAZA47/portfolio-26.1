import {
  motion as Motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const PARTICLES = [
  { left: "8%", top: "18%", size: 3, duration: 13, delay: 0.2 },
  { left: "19%", top: "68%", size: 2, duration: 11, delay: 0.4 },
  { left: "31%", top: "36%", size: 2.5, duration: 12, delay: 1.1 },
  { left: "44%", top: "78%", size: 3.2, duration: 14, delay: 0.1 },
  { left: "58%", top: "26%", size: 2.2, duration: 10, delay: 0.7 },
  { left: "68%", top: "62%", size: 2.8, duration: 12, delay: 1.3 },
  { left: "77%", top: "17%", size: 2.4, duration: 13, delay: 0.5 },
  { left: "86%", top: "42%", size: 3.4, duration: 15, delay: 0.9 },
];

export default function BackgroundLayers() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const yInverse = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const rotateOne = useTransform(scrollYProgress, [0, 1], [-8, 10]);
  const rotateTwo = useTransform(scrollYProgress, [0, 1], [8, -12]);

  return (
    <div className="background-layers" aria-hidden="true">
      <Motion.div className="background-layers__glow background-layers__glow--one" style={{ y }} />
      <Motion.div
        className="background-layers__glow background-layers__glow--two"
        style={{ y: yInverse }}
      />
      <Motion.div
        className="background-layers__aurora background-layers__aurora--one"
        style={{ rotate: rotateOne }}
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.18, 0.3, 0.18], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <Motion.div
        className="background-layers__aurora background-layers__aurora--two"
        style={{ rotate: rotateTwo }}
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.13, 0.26, 0.13], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="background-layers__beams">
        <span className="background-layers__beam background-layers__beam--one" />
        <span className="background-layers__beam background-layers__beam--two" />
        <span className="background-layers__beam background-layers__beam--three" />
      </div>
      <div className="background-layers__particles">
        {PARTICLES.map((particle) => (
          <Motion.span
            key={`${particle.left}-${particle.top}`}
            className="background-layers__particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -12, 0],
                    x: [0, 2, 0],
                    opacity: [0.2, 0.62, 0.2],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div className="background-layers__grid" />
      <div className="background-layers__noise" />
    </div>
  );
}
