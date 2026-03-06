import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";

const ROOT_MARGIN = "250px";
const THRESHOLD = 0.01;

/**
 * Renders children only when the wrapper is near the viewport (lazy load for faster initial load).
 * Child components (e.g. AboutSection) render their own <section>.
 */
export default function LazySection({ children, fallback = null, minHeight = "50vh" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { rootMargin: ROOT_MARGIN, threshold: THRESHOLD }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="lazy-section" style={{ minHeight: inView ? undefined : minHeight }}>
      {inView ? (
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </Motion.div>
      ) : (
        fallback
      )}
    </div>
  );
}
