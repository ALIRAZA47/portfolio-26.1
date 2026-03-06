import { useMemo, useRef } from "react";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import MagneticButton from "../atoms/MagneticButton";
import Reveal from "../atoms/Reveal";
import TagPill from "../atoms/TagPill";
import { IconGitHub, IconLinkedIn, IconMail } from "../atoms/Icons";

export default function HeroSection({ profile }) {
  const nodeRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["start start", "end start"],
  });

  const headingWords = useMemo(() => profile.name.split(" "), [profile.name]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section id="hero" className="section hero" ref={nodeRef}>
      <Motion.div
        className="hero__orb hero__orb--left"
        style={{ y }}
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <Motion.div
        className="hero__orb hero__orb--right"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -120]) }}
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.6, 0.95, 0.6] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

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
            See Work
          </MagneticButton>
          <MagneticButton
            href="#contact"
            variant="ghost"
            ariaLabel="Go to contact section"
          >
            Start a Project
          </MagneticButton>
        </Reveal>

        <Reveal className="hero__stack" delay={0.56}>
          {profile.heroStack.map((item, i) => (
            <Motion.span
              key={item}
              className="hero__stack-pill-wrap"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.56 + i * 0.05, duration: 0.5 }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 380, damping: 18 } }}
            >
              <TagPill>{item}</TagPill>
            </Motion.span>
          ))}
        </Reveal>

        <Reveal className="hero__metrics" delay={0.65}>
          {profile.heroMetrics.map((metric) => (
            <Motion.article
              className="metric-card"
              key={metric.label}
              whileHover={{ scale: 1.04, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <p className="metric-card__value">{metric.value}</p>
              <p className="metric-card__label">{metric.label}</p>
            </Motion.article>
          ))}
        </Reveal>
      </div>

      <Reveal className="hero__social" delay={0.72}>
        {profile.social.map((item) => {
          const isGitHub = item.label.toLowerCase() === "github";
          const isLinkedIn = item.label.toLowerCase() === "linkedin";
          const isEmail = item.label.toLowerCase() === "email";
          const isExternal = !isEmail;
          return (
            <div key={item.label} className="hero__social-item">
              <span className="hero__social-label" role="tooltip">
                {item.label}
              </span>
              <Motion.a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="hero__social-link"
                data-cursor="interactive"
                aria-label={item.label}
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                {isGitHub && <IconGitHub size={24} className="hero__social-icon" />}
                {isLinkedIn && <IconLinkedIn size={24} className="hero__social-icon" />}
                {isEmail && <IconMail size={24} className="hero__social-icon" />}
              </Motion.a>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
