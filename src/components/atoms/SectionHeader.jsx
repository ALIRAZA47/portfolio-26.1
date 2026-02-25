import { motion as Motion } from "framer-motion";
import { fadeUp } from "../../utils/motion";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}) {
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
        variants={fadeUp(0.05, 0.7, 22)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.65 }}
      >
        {title}
      </Motion.h2>
      {description ? (
        <Motion.p
          className="section-header__description"
          variants={fadeUp(0.12, 0.75, 22)}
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
