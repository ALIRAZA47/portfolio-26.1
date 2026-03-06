import { useEffect, useMemo, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { useScroll } from "framer-motion";
import { NavIcons, sizeNav } from "../atoms/Icons";
import { Menu, X } from "lucide-react";

const MOBILE_BREAKPOINT = 768;

export default function Navigation({ sections }) {
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const rafRef = useRef(null);

  // Scroll-based active section: which section's top is just above ~25% of viewport
  useEffect(() => {
    const updateActive = () => {
      const offset = window.innerHeight * 0.28;
      let current = sections[0]?.id ?? "hero";
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = sectionIds[i];
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [sectionIds, sections]);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const set = () => setIsMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="site-nav" aria-label="Primary">
      <div className="site-nav__progress-track" aria-hidden="true">
        <Motion.div
          className="site-nav__progress-fill"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <div className="site-nav__inner">
        <Motion.a
          className="site-nav__brand"
          href="#hero"
          aria-label="Go to top"
          onClick={closeMobile}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          ARK
        </Motion.a>

        {/* Desktop nav */}
        <nav className="site-nav__links" aria-label="Section links">
          {sections.map((section) => {
            const Icon = NavIcons[section.id];
            const isActive = activeId === section.id;
            return (
              <Motion.a
                key={section.id}
                href={`#${section.id}`}
                className={`site-nav__link ${isActive ? "site-nav__link--active" : ""}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                {Icon ? (
                  <span className="site-nav__icon">
                    <Icon size={sizeNav} strokeWidth={2} />
                  </span>
                ) : null}
                <span className="site-nav__label">{section.label}</span>
              </Motion.a>
            );
          })}
        </nav>

        {/* Mobile: hamburger */}
        <button
          type="button"
          className="site-nav__hamburger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <>
            <Motion.div
              className="site-nav__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
              aria-hidden
            />
            <Motion.nav
              className="site-nav__dropdown"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              aria-label="Section links"
            >
              {sections.map((section) => {
                const Icon = NavIcons[section.id];
                const isActive = activeId === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`site-nav__dropdown-link ${isActive ? "site-nav__dropdown-link--active" : ""}`}
                    onClick={closeMobile}
                  >
                    {Icon ? (
                      <span className="site-nav__icon">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                    ) : null}
                    <span>{section.label}</span>
                  </a>
                );
              })}
            </Motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
