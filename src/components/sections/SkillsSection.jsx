import { motion as Motion } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import { easing } from "../../utils/motion";

function SkillBar({ item, delay }) {
  return (
    <li className="skill-bar" key={item.name}>
      <div className="skill-bar__meta">
        <span>{item.name}</span>
        <span>{item.level}%</span>
      </div>
      <div className="skill-bar__track">
        <Motion.span
          className="skill-bar__fill"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: item.level / 100 }}
          viewport={{ once: true, amount: 0.9 }}
          transition={{ delay, duration: 0.9, ease: easing }}
        />
      </div>
    </li>
  );
}

export default function SkillsSection({ groups }) {
  return (
    <section id="skills" className="section section--content">
      <SectionHeader
        eyebrow="Skills"
        title="High-leverage stack across frontend, backend, and cloud"
        description="Built for fast delivery and stable long-term operation under real production constraints."
      />

      <div className="skills-grid">
        {groups.map((group, index) => (
          <Reveal className="skill-card" key={group.group} delay={0.08 * index}>
            <h3 className="skill-card__title">{group.group}</h3>
            <p className="skill-card__description">{group.description}</p>
            <ul className="skill-card__list">
              {group.skills.map((item, skillIndex) => (
                <SkillBar
                  key={item.name}
                  item={item}
                  delay={0.06 * skillIndex + index * 0.08}
                />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
