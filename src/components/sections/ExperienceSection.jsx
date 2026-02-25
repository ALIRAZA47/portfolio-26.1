import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import TagPill from "../atoms/TagPill";

function TimelineItem({ item, index }) {
  return (
    <Reveal className="timeline-item" delay={index * 0.09}>
      <div className="timeline-item__marker" aria-hidden="true" />
      <article className="timeline-item__card">
        <p className="timeline-item__period">{item.period}</p>
        <h3 className="timeline-item__role">{item.role}</h3>
        <p className="timeline-item__company">{item.company}</p>
        <p className="timeline-item__summary">{item.summary}</p>
        <div className="timeline-item__stack">
          {item.stack.map((tech) => (
            <TagPill key={`${item.company}-${tech}`}>{tech}</TagPill>
          ))}
        </div>
      </article>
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
