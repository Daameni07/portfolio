import { useRef } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { ACHIEVEMENTS, PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef(null);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--hero-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--hero-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Ambient architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-architect opacity-85"
      />
      {/* Subtle interactive pointer aura (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block opacity-70"
        style={{
          background:
            'radial-gradient(620px circle at var(--hero-x, 30%) var(--hero-y, 35%), rgba(53, 201, 179, 0.09), transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(53,201,179,0.15)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,138,66,0.12)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a1416] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7 hero-enter">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#35c9b3]/30 bg-[#0e1c1f]/90 px-3.5 py-1.5 text-xs font-medium text-[#35c9b3]">
                <span className="h-2 w-2 rounded-full bg-[#35c9b3]" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eef4f2]/10 bg-[#0e1c1f]/80 px-3 py-1.5 text-xs text-[#93a8a5]">
                <MapPin className="h-3.5 w-3.5 text-[#ff8a42]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <p className="font-display text-sm sm:text-base font-medium tracking-[0.08em] text-[#ff8a42] uppercase">
              {PROFILE.title}
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold tracking-tight text-[#eef4f2] leading-[1.03]">
              {PROFILE.name}
            </h1>

            <p className="mt-3.5 font-display text-xl sm:text-2xl lg:text-[1.8rem] font-medium text-[#eef4f2]/90 leading-snug">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-[1.03rem] text-[#93a8a5] leading-relaxed">
              {PROFILE.summary}
            </p>

            {/* Primary CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                as="a"
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ff8a42] px-5 py-3 text-sm font-semibold text-[#0a1416] shadow-[0_10px_30px_rgba(255,138,66,0.22)] transition-colors hover:bg-[#ffa066]"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-[#35c9b3]/35 bg-[#122428] px-5 py-3 text-sm font-medium text-[#eef4f2] transition-all hover:border-[#35c9b3]/70 hover:bg-[#162d32]"
              >
                <Download className="h-4 w-4 text-[#35c9b3]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#eef4f2]/12 bg-[#0e1c1f] px-4 py-3 text-sm font-medium text-[#eef4f2]/85 transition-colors hover:border-[#eef4f2]/28 hover:text-[#eef4f2]"
              >
                <Eye className="h-4 w-4 text-[#93a8a5]" aria-hidden="true" />
                <span>View PDF</span>
              </a>
            </div>

            {/* Secondary links row */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-[#93a8a5]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f]/75 px-3 py-1.5 transition-colors hover:border-[#35c9b3]/45 hover:text-[#eef4f2]"
              >
                <Github className="h-4 w-4 text-[#35c9b3]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f]/75 px-3 py-1.5 transition-colors hover:border-[#35c9b3]/45 hover:text-[#eef4f2]"
              >
                <Linkedin className="h-4 w-4 text-[#35c9b3]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f]/75 px-3 py-1.5 transition-colors hover:border-[#ff8a42]/45 hover:text-[#ff8a42]"
              >
                <Mail className="h-4 w-4 text-[#ff8a42]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right portrait showcase */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end hero-enter">
            <div className="relative w-full max-w-[376px]">
              {/* Ambient backlight */}
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(circle_at_30%_25%,rgba(53,201,179,0.22),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(255,138,66,0.2),transparent_55%)]"
              />

              {/* Animated thin border ring container */}
              <div className="relative overflow-hidden rounded-[28px] p-[1.5px] bg-[#122428] shadow-[0_28px_64px_rgba(0,0,0,0.55)]">
                <div
                  aria-hidden="true"
                  className="portrait-ring absolute -inset-[50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(53,201,179,0.55)_70deg,transparent_140deg,rgba(255,138,66,0.5)_240deg,transparent_320deg)]"
                />

                <div className="relative rounded-[26.5px] bg-[#0e1c1f] p-3">
                  <div className="relative overflow-hidden rounded-[20px] aspect-[4/5] bg-[#102024] border border-[#eef4f2]/12">
                    <picture>
                      <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                      <img
                        src={PROFILE.portraitPath}
                        alt="Portrait of Daameni Govathoti"
                        width={760}
                        height={950}
                        fetchPriority="high"
                        className="h-full w-full object-cover object-top"
                      />
                    </picture>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(10,20,22,0.45)] bg-gradient-to-t from-[#0a1416]/50 via-transparent to-[#0a1416]/10"
                    />
                  </div>

                  {/* Portrait caption bar */}
                  <div className="mt-3 flex items-center justify-between px-1.5 pb-1 text-xs">
                    <div>
                      <p className="font-display font-semibold text-[#eef4f2]">{PROFILE.name}</p>
                      <p className="text-[#93a8a5]">CSE (AI &amp; ML) · 2023–2027</p>
                    </div>
                    <span className="rounded-md border border-[#35c9b3]/30 bg-[#122428] px-2.5 py-1 font-display text-[0.7rem] font-medium text-[#35c9b3]">
                      CGPA 9.4/10
                    </span>
                  </div>

                  {/* Clean specialization chips positioned below photo */}
                  <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[#eef4f2]/8 pt-2.5 px-1">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0a1416]/85 px-2.5 py-1 text-[0.7rem] font-medium text-[#eef4f2]/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff8a42]" aria-hidden="true" />
                      MERN Stack &amp; REST APIs
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#35c9b3]/25 bg-[#0a1416]/85 px-2.5 py-1 text-[0.7rem] font-medium text-[#35c9b3]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#35c9b3]" aria-hidden="true" />
                      Whisper &amp; Open-Source LLMs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Architectural Highlights Rail */}
        <div
          aria-label="Key academic and internship highlights"
          className="mt-14 rounded-2xl border border-[#eef4f2]/10 bg-gradient-to-r from-[#0e1c1f]/95 via-[#122428]/70 to-[#0e1c1f]/95 backdrop-blur-sm shadow-[0_18px_42px_rgba(0,0,0,0.3)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#eef4f2]/10">
            {ACHIEVEMENTS.map((stat) => (
              <div key={stat.label} className="px-6 py-5 transition-colors hover:bg-[#122428]/50">
                <div className="flex items-baseline gap-1">
                  <span
                    className={`font-display text-3xl sm:text-[2.1rem] font-bold tracking-tight tabular-nums ${
                      stat.accent === 'orange' ? 'text-[#ff8a42]' : 'text-[#35c9b3]'
                    }`}
                  >
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="font-display text-base font-semibold text-[#eef4f2]/85">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-[#eef4f2]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-[#93a8a5]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <div className="mt-9 flex justify-center">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-full border border-[#eef4f2]/10 bg-[#0e1c1f]/70 px-4 py-1.5 text-xs text-[#93a8a5] transition-colors hover:border-[#35c9b3]/35 hover:text-[#eef4f2]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-[#35c9b3] transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
