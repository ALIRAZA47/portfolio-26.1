import { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { createPortal } from "react-dom";
import TagPill from "../atoms/TagPill";
import { IconExternalLink, IconClose } from "../atoms/Icons";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, project]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {project ? (
        <Motion.div
          className="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <Motion.div
            className="project-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className="project-modal__header">
              <div>
                <p className="project-modal__code">{project.code}</p>
                <h3 className="project-modal__title">{project.title}</h3>
              </div>
              <Motion.button
                type="button"
                onClick={onClose}
                className="project-modal__close"
                aria-label="Close project preview"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <IconClose size={16} />
                <span>Close</span>
              </Motion.button>
            </header>

            <p className="project-modal__description">{project.detail}</p>

            <div className="project-modal__stack">
              {project.tech.map((item) => (
                <TagPill key={item}>{item}</TagPill>
              ))}
            </div>

            <div className="project-modal__outcomes">
              <p className="project-modal__subtitle">Outcomes</p>
              <ul>
                {project.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {project.links.length ? (
              <div className="project-modal__links">
                {project.links.map((link) => (
                  <Motion.a
                    key={`${project.id}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="project-modal__link"
                    data-cursor="interactive"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <IconExternalLink size={16} />
                    <span>Open {link.label}</span>
                  </Motion.a>
                ))}
              </div>
            ) : null}
          </Motion.div>
        </Motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
