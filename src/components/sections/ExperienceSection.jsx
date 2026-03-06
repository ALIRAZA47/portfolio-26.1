import { useState } from "react";
import { motion as Motion } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import TagPill from "../atoms/TagPill";

function TimelineItem({ item, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal className="timeline-item" delay={index * 0.09}>
      <Motion.div
        className="timeline-item__marker"
        aria-hidden="true"
        animate={{
          scale: expanded ? 1.2 : 1,
          boxShadow: expanded
            ? "0 0 0 4px rgba(108, 240, 255, 0.25)"
            : "0 0 0 5px rgba(108, 240, 255, 0.1)",
        }}
        transition={{ duration: 0.22 }}
      />
      <Motion.article
        className={`timeline-item__card ${expanded ? "timeline-item__card--focused" : ""}`}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 340, damping: 22 }}
        onClick={() => setExpanded((e) => !e)}
        animate={{
          borderColor: expanded ? "rgba(108, 240, 255, 0.4)" : "rgba(149, 171, 224, 0.2)",
          boxShadow: expanded
            ? "0 8px 28px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(108, 240, 255, 0.2)"
            : "none",
        }}
      >
        <p className="timeline-item__period">{item.period}</p>
        <h3 className="timeline-item__role">{item.role}</h3>
        <p className="timeline-item__company">{item.company}</p>
        <p className="timeline-item__summary">{item.summary}</p>
        <div className="timeline-item__stack">
          {item.stack.map((tech) => (
            <TagPill key={`${item.company}-${tech}`}>{tech}</TagPill>
          ))}
        </div>
      </Motion.article>
    </Reveal>
  );
}

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section section--content">
      <SectionHeader
        eyebrow="Experience"
        title="Timeline of leadership, architecture, and delivery"
        description="Shipping production systems with reliability, product alignment, and consistent engineering quality."
      />

      <div className="timeline">
        <span className="timeline__rail" aria-hidden="true" />
        {experience.map((item, index) => (
          <TimelineItem key={`${item.company}-${item.period}`} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
