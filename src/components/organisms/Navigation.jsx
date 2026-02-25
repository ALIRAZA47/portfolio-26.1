import { useEffect, useMemo, useState } from "react";
import { motion as Motion, useScroll } from "framer-motion";

export default function Navigation({ sections }) {
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "hero");

  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        threshold: [0.25, 0.45, 0.65],
        rootMargin: "-15% 0px -35% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <header className="site-nav" aria-label="Primary">
      <div className="site-nav__progress-track" aria-hidden="true">
        <Motion.div
          className="site-nav__progress-fill"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#hero" aria-label="Go to top">
          ARK
        </a>
        <nav className="site-nav__links" aria-label="Section links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`site-nav__link ${
                activeId === section.id ? "site-nav__link--active" : ""
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
