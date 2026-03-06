import { motion as Motion } from "framer-motion";
import { fadeUp, easing } from "../../utils/motion";

const titleStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: easing },
  },
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const words = title.split(/\s+/);

  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow ? (
        <Motion.p
          className="section-header__eyebrow"
          variants={fadeUp(0, 0.55, 18)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
        >
          {eyebrow}
        </Motion.p>
      ) : null}
      <Motion.h2
        className="section-header__title"
        variants={titleStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {words.map((word, i) => (
          <Motion.span
            key={`${word}-${i}`}
            className="section-header__title-word"
            variants={wordVariants}
          >
            {word}{" "}
          </Motion.span>
        ))}
      </Motion.h2>
      <Motion.div
        className="section-header__underline"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.25, ease: easing }}
      />
      {description ? (
        <Motion.p
          className="section-header__description"
          variants={fadeUp(0.2, 0.75, 22)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.65 }}
        >
          {description}
        </Motion.p>
      ) : null}
    </div>
  );
}
