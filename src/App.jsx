import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import HeroSection from "./components/sections/HeroSection";
import Navigation from "./components/organisms/Navigation";
import CustomCursor from "./components/organisms/CustomCursor";
import Preloader from "./components/organisms/Preloader";
import BackgroundLayers from "./components/organisms/BackgroundLayers";
import SectionFallback from "./components/atoms/SectionFallback";
import LazySection from "./components/atoms/LazySection";
import BackToTop from "./components/atoms/BackToTop";
import { about, contact, experience, profile, projects, siteMeta, skillGroups } from "./data/portfolioData";
import { useLenis } from "./hooks/useLenis";

const AboutSection = lazy(() => import("./components/sections/AboutSection"));
const SkillsSection = lazy(() => import("./components/sections/SkillsSection"));
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"));
const ExperienceSection = lazy(() => import("./components/sections/ExperienceSection"));
const ContactSection = lazy(() => import("./components/sections/ContactSection"));

export default function App() {
  const [isPreloading, setIsPreloading] = useState(true);

  useLenis();

  useEffect(() => {
    document.title = siteMeta.title;

    const metaDescription = document.querySelector("meta[name='description']");
    if (metaDescription) {
      metaDescription.setAttribute("content", siteMeta.description);
    }
  }, []);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setIsPreloading(false);
    }, 1050);

    return () => window.clearTimeout(timerId);
  }, []);

  const navSections = useMemo(
    () => [
      { id: "hero", label: "Home" },
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="app-shell">
          <Preloader isVisible={isPreloading} />
          <BackgroundLayers />
          <CustomCursor />
          <Navigation sections={navSections} />

          <main className={`main ${isPreloading ? "main--loading" : ""}`}>
            <HeroSection profile={profile} />

            <LazySection fallback={<SectionFallback />}>
              <Suspense fallback={<SectionFallback />}>
                <AboutSection about={about} />
              </Suspense>
            </LazySection>

            <LazySection fallback={<SectionFallback />}>
              <Suspense fallback={<SectionFallback />}>
                <SkillsSection groups={skillGroups} />
              </Suspense>
            </LazySection>

            <LazySection fallback={<SectionFallback minHeight="58vh" />} minHeight="58vh">
              <Suspense fallback={null}>
                <ProjectsSection projects={projects} />
              </Suspense>
            </LazySection>

            <LazySection fallback={<SectionFallback />}>
              <Suspense fallback={<SectionFallback />}>
                <ExperienceSection experience={experience} />
              </Suspense>
            </LazySection>

            <LazySection fallback={<SectionFallback minHeight="44vh" />} minHeight="44vh">
              <Suspense fallback={null}>
                <ContactSection contact={contact} />
              </Suspense>
            </LazySection>
          </main>

          <BackToTop />

          <footer className="site-footer">
            <p>{new Date().getFullYear()} Ali Raza Khan. Built with React + Vite.</p>
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
