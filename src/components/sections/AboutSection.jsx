import { motion as Motion } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import TagPill from "../atoms/TagPill";
import { fadeUp, stagger } from "../../utils/motion";

export default function AboutSection({ about }) {
  return (
    <section id="about" className="section section--content">
      <SectionHeader
        eyebrow="About"
        title={about.heading}
        description="A product-minded engineering approach focused on speed, reliability, and long-term maintainability."
      />

      <div className="about-grid">
        <Motion.div
          className="about-grid__narrative"
          variants={stagger(0.15, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          {about.paragraphs.map((paragraph, index) => (
            <Motion.p key={paragraph.slice(0, 20)} variants={fadeUp(index * 0.03, 0.72, 20)}>
              {paragraph}
            </Motion.p>
          ))}
        </Motion.div>

        <Reveal className="about-grid__highlights" delay={0.16}>
          <p className="about-grid__highlights-title">Core focus</p>
          <div className="about-grid__highlight-pills">
            {about.highlights.map((item) => (
              <TagPill key={item} tone="subtle">
                {item}
              </TagPill>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
