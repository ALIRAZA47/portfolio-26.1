import { useEffect } from "react";
import Lenis from "lenis";

const EASE = 1.08;

export function useLenis() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: EASE,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.92,
      lerp: 0.08,
    });

    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    const onAnchorClick = (event) => {
      const trigger = event.target.closest('a[href^="#"]');
      if (!trigger) {
        return;
      }

      const id = trigger.getAttribute("href");
      if (!id || id.length < 2) {
        return;
      }

      const target = document.querySelector(id);
      if (!target) {
        return;
      }

      event.preventDefault();
      lenis.scrollTo(target, {
        duration: 1.05,
        offset: -76,
      });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
