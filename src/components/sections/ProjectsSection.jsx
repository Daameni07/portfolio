import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

function BrowserFrame({ image, imageWebp, imageAlt, title, category, featured, onInspect }) {
  return (
    <div className="group/frame relative overflow-hidden rounded-xl border border-[#eef4f2]/12 bg-[#081012] shadow-[0_18px_40px_rgba(0,0,0,0.4)]">
      {/* Minimal browser chrome bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#eef4f2]/8 bg-[#0e1c1f]/95 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a42]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#eef4f2]/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#35c9b3]/80" />
        </div>
        <span className="font-display text-[0.7rem] font-medium text-[#93a8a5] text-center leading-tight">
          {category}
        </span>
        {featured ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#35c9b3]/12 px-2 py-0.5 text-[0.65rem] font-medium text-[#35c9b3]">
            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
            Internship
          </span>
        ) : (
          <span className="shrink-0 text-[0.65rem] text-[#8a9f9c]">Frontend</span>
        )}
      </div>

      {/* Edge-to-edge unclipped screenshot container (~2.07:1 ratio matches source captures) */}
      <div className="relative w-full overflow-hidden bg-[#081012]">
        <picture>
          {imageWebp && <source srcSet={imageWebp} type="image/webp" />}
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            width={1890}
            height={915}
            className="block w-full h-auto transition-transform duration-500 group-hover/frame:scale-[1.02]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1416]/30 via-transparent to-transparent"
        />
        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            aria-label={`Inspect ${title} case study`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/20 bg-[#0a1416]/85 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-[#eef4f2] opacity-0 transition-opacity duration-200 group-hover/frame:opacity-100 focus:opacity-100"
          >
            <Info className="h-3.5 w-3.5 text-[#35c9b3]" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>
    </div>
  );
}

function ProjectDialog({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#050a0b]/82 backdrop-blur-md"
      />

      <div
        ref={dialogRef}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#eef4f2]/15 bg-[#0e1c1f] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eef4f2]/10 bg-[#0e1c1f]/95 backdrop-blur-md px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-display font-semibold uppercase tracking-wider text-[#35c9b3]">
              {project.category}
            </p>
            <h3
              id="project-dialog-title"
              className="mt-0.5 font-display text-xl font-semibold text-[#eef4f2]"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#eef4f2]/12 bg-[#122428] text-[#eef4f2] transition-colors hover:border-[#ff8a42]/60 hover:text-[#ff8a42]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="overflow-hidden rounded-xl border border-[#eef4f2]/10 bg-[#0a1416]">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-auto block"
            />
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#ff8a42]">
              Project Overview
            </h4>
            <p className="mt-2 text-sm sm:text-base text-[#93a8a5] leading-relaxed">
              {project.details}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#ff8a42]">
              Key Capabilities
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#eef4f2]/90">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#35c9b3]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#ff8a42]">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#eef4f2]/12 bg-[#122428] px-2.5 py-1 text-xs font-medium text-[#eef4f2]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-[#eef4f2]/10 pt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff8a42] px-4 py-2.5 text-sm font-semibold text-[#0a1416] transition-colors hover:bg-[#ffa066]"
            >
              <span>Open Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#eef4f2]/15 bg-[#122428] px-4 py-2.5 text-sm font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/50 hover:text-[#35c9b3]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const lastTriggerRef = useRef(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  const openDialog = (project, event) => {
    lastTriggerRef.current = event.currentTarget;
    setSelectedProject(project);
  };

  const closeDialog = () => {
    setSelectedProject(null);
    setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  return (
    <section id="projects" className="border-t border-[#eef4f2]/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Featured Projects"
          title="Shipped Platforms & Engineering Builds."
          subtitle="Alternating case-study showcases highlighting full-stack internship platforms alongside responsive frontend architecture."
        />

        {/* Alternating Featured Case-Study Showcases (Spandan & Digital Civic Engagement Platform) */}
        <div className="space-y-8">
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <SpotlightCard className="p-5 sm:p-7 lg:p-8">
                  <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
                    <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                      <BrowserFrame
                        image={project.image}
                        imageWebp={project.imageWebp}
                        imageAlt={project.imageAlt}
                        title={project.title}
                        category={project.category}
                        featured={project.featured}
                        onInspect={(e) => openDialog(project, e)}
                      />
                    </div>

                    <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-xs font-semibold tracking-widest text-[#ff8a42]">
                          CASE STUDY {numLabel}
                        </span>
                        <span className="h-px flex-1 bg-[#eef4f2]/10" aria-hidden="true" />
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-[1.7rem] font-semibold text-[#eef4f2] leading-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[0.95rem] text-[#93a8a5] leading-relaxed">
                        {project.overview}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#eef4f2]/88">
                        {project.features.slice(0, 4).map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35c9b3]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#eef4f2]/10 bg-[#0a1416]/85 px-2.5 py-1 text-[0.73rem] font-medium text-[#93a8a5]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#eef4f2]/8 pt-5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff8a42] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1416] transition-colors hover:bg-[#ffa066]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#eef4f2]/15 bg-[#0a1416]/75 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/50 hover:text-[#35c9b3]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                        <button
                          type="button"
                          onClick={(e) => openDialog(project, e)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#35c9b3]/30 bg-[#122428] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#35c9b3] transition-colors hover:bg-[#35c9b3]/15"
                        >
                          <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Frontend Spotlight (Coffee Website) */}
        {secondaryProjects.map((project) => (
          <Reveal key={project.id} delay={0.1} className="mt-8">
            <SpotlightCard className="p-5 sm:p-7">
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <BrowserFrame
                    image={project.image}
                    imageWebp={project.imageWebp}
                    imageAlt={project.imageAlt}
                    title={project.title}
                    category={project.category}
                    featured={project.featured}
                    onInspect={(e) => openDialog(project, e)}
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs font-semibold tracking-widest text-[#ff8a42]">
                        PROJECT 03 · FRONTEND BUILD
                      </span>
                      <span className="h-px flex-1 bg-[#eef4f2]/10" aria-hidden="true" />
                    </div>

                    <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold text-[#eef4f2]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[0.95rem] text-[#93a8a5] leading-relaxed">
                      {project.overview}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#eef4f2]/85">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff8a42]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef4f2]/8 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#eef4f2]/10 bg-[#0a1416]/80 px-2.5 py-1 text-xs font-medium text-[#93a8a5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff8a42] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1416] transition-colors hover:bg-[#ffa066]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#eef4f2]/15 bg-[#0a1416]/75 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/50 hover:text-[#35c9b3]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => openDialog(project, e)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#35c9b3]/30 bg-[#122428] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#35c9b3] transition-colors hover:bg-[#35c9b3]/15"
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {selectedProject && (
        <ProjectDialog project={selectedProject} onClose={closeDialog} />
      )}
    </section>
  );
}
