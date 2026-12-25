import { Briefcase, Calendar, FolderGit2 } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-[#eef4f2]/8 bg-[#0c181b]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Professional Experience"
          title="End-to-End Engineering Across Two Internships."
          subtitle="Delivering full-stack web features, AI pipelines, and secured REST APIs from initial architecture through code reviews and testing."
        />

        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[27px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#35c9b3]/50 before:via-[#ff8a42]/40 before:to-transparent">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <div className="relative md:pl-16">
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-6 h-14 w-14 items-center justify-center rounded-2xl border border-[#35c9b3]/35 bg-[#0e1c1f] shadow-[0_0_24px_rgba(53,201,179,0.12)]"
                >
                  <Briefcase
                    className={`h-5 w-5 ${idx === 0 ? 'text-[#35c9b3]' : 'text-[#ff8a42]'}`}
                  />
                </div>

                <SpotlightCard className="p-6 sm:p-8">
                  {/* Top metadata row */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-sm font-semibold text-[#ff8a42]">
                          {exp.organization}
                        </span>
                        <span className="text-[#8a9f9c]" aria-hidden="true">
                          •
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93a8a5]">
                          <FolderGit2 className="h-3.5 w-3.5 text-[#35c9b3]" aria-hidden="true" />
                          {exp.project}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#eef4f2]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-lg border border-[#eef4f2]/10 bg-[#0a1416]/75 px-3 py-1.5 text-xs font-medium text-[#eef4f2] whitespace-nowrap">
                      <Calendar className="h-3.5 w-3.5 text-[#35c9b3]" aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Verified highlights strip */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.highlights.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-md border border-[#35c9b3]/25 bg-[#35c9b3]/10 px-2.5 py-1 text-xs font-medium text-[#35c9b3]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Bullet contributions */}
                  <ul className="mt-5 space-y-2.5 text-sm sm:text-[0.95rem] text-[#93a8a5] leading-relaxed">
                    {exp.contributions.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff8a42]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#eef4f2]/8 pt-4">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#eef4f2]/10 bg-[#0a1416]/70 px-2.5 py-1 text-xs text-[#eef4f2]/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
