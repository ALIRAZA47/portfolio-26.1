import { Suspense, lazy, useState } from "react";
import { motion as Motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import TagPill from "../atoms/TagPill";
import { IconExternalLink } from "../atoms/Icons";
import { easing } from "../../utils/motion";

const ProjectModal = lazy(() => import("./ProjectModal"));

function ProjectCard({ project, index, onOpen }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 22, mass: 0.22 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 22, mass: 0.22 });

  const handleMove = (event) => {
    if (reduceMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - y) * 8);
    rotateY.set((x - 0.5) * 10);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Reveal delay={index * 0.08} className="project-card-wrap">
      <Motion.article
        className="project-card"
        style={{ rotateX: springX, rotateY: springY }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        transition={{ duration: 0.22, ease: easing }}
      >
        <header className="project-card__header">
          <p className="project-card__code">{project.code}</p>
          <div className="project-card__flags">
            {project.flags.map((flag) => (
              <TagPill key={flag} tone="accent">
                {flag}
              </TagPill>
            ))}
          </div>
        </header>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__tech">
          {project.tech.map((item) => (
            <TagPill key={item}>{item}</TagPill>
          ))}
        </div>

        <footer className="project-card__actions">
          <button
            type="button"
            className="project-card__action project-card__action--solid"
            onClick={() => onOpen(project)}
            data-cursor="interactive"
            aria-label={`Open details for ${project.title}`}
          >
            Preview
          </button>
          {project.links.map((link) => (
            <Motion.a
              key={`${project.id}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="project-card__action project-card__action--ghost"
              data-cursor="interactive"
              aria-label={`Open ${link.label} for ${project.title}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <IconExternalLink size={14} />
              <span>{link.label}</span>
            </Motion.a>
          ))}
        </footer>
      </Motion.article>
    </Reveal>
  );
}

export default function ProjectsSection({ projects }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section section--content">
      <SectionHeader
        eyebrow="Projects"
        title="Production-focused products with measurable outcomes"
        description="A curated selection of projects across AI workflows, SaaS tooling, and platform engineering."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={setActiveProject}
          />
        ))}
      </div>

      <Suspense fallback={null}>
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </Suspense>
    </section>
  );
}
