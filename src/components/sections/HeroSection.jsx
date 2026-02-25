import { useMemo, useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "../atoms/MagneticButton";
import Reveal from "../atoms/Reveal";
import TagPill from "../atoms/TagPill";

const STACK = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node",
  "Nest",
  "Microservices",
];

export default function HeroSection({ profile }) {
  const nodeRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["start start", "end start"],
  });

  const headingWords = useMemo(() => profile.name.split(" "), [profile.name]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section id="hero" className="section hero" ref={nodeRef}>
      <Motion.div className="hero__orb hero__orb--left" style={{ y }} />
      <Motion.div className="hero__orb hero__orb--right" style={{ y: useTransform(scrollYProgress, [0, 1], [0, -120]) }} />

      <div className="hero__content">
        <Reveal className="hero__kicker" y={18}>
          <span>{profile.title}</span>
          <span aria-hidden="true">/</span>
          <span>{profile.location}</span>
        </Reveal>

        <Motion.h1 className="hero__name" style={{ opacity }}>
          {headingWords.map((word, index) => (
            <Motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 70, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.78, delay: 0.18 + index * 0.11 }}
            >
              {word}
            </Motion.span>
          ))}
        </Motion.h1>

        <Reveal className="hero__intro" delay={0.32}>
          {profile.intro}
        </Reveal>
        <Reveal className="hero__tagline" delay={0.42}>
          {profile.tagline}
        </Reveal>

        <Reveal className="hero__actions" delay={0.5}>
          <MagneticButton href="#projects" ariaLabel="View projects">
            View Projects
          </MagneticButton>
          <MagneticButton
            href="#contact"
            variant="ghost"
            ariaLabel="Go to contact section"
          >
            Contact
          </MagneticButton>
        </Reveal>

        <Reveal className="hero__stack" delay={0.56}>
          {STACK.map((item) => (
            <TagPill key={item}>{item}</TagPill>
          ))}
        </Reveal>

        <Reveal className="hero__metrics" delay={0.65}>
          {profile.heroMetrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <p className="metric-card__value">{metric.value}</p>
              <p className="metric-card__label">{metric.label}</p>
            </article>
          ))}
        </Reveal>
      </div>

      <Reveal className="hero__social" delay={0.72}>
        {profile.social.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="hero__social-link"
            data-cursor="interactive"
          >
            {item.label}
          </a>
        ))}
      </Reveal>
    </section>
  );
}
