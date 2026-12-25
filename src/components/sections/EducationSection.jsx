import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" className="border-t border-[#eef4f2]/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Education"
          title="Academic Foundation."
          subtitle="Consistent academic excellence across undergraduate Computer Science (AI & ML), Higher Secondary, and Secondary education."
        />

        {/* Architectural Academic Ledger */}
        <div className="divide-y divide-[#eef4f2]/10 rounded-2xl border border-[#eef4f2]/10 bg-[#0d191c]/80">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.06}>
              <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center transition-colors hover:bg-[#112125]/70">
                {/* Left milestone & score column */}
                <div className="lg:col-span-4 flex flex-wrap items-center justify-between gap-4 lg:flex-col lg:items-start lg:gap-2">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#35c9b3]/30 bg-[#35c9b3]/10 text-[#35c9b3]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold text-[#eef4f2]">
                      {edu.duration}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 lg:mt-2">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#ff8a42] tabular-nums">
                      {edu.scoreValue}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#93a8a5]">
                      {edu.scoreLabel}
                    </span>
                  </div>
                </div>

                {/* Right institution & degree details */}
                <div className="lg:col-span-8 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#eef4f2]">
                      {edu.degree}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-medium ${
                        idx === 0
                          ? 'border-[#35c9b3]/35 bg-[#35c9b3]/10 text-[#35c9b3]'
                          : 'border-[#eef4f2]/12 bg-[#0a1416]/75 text-[#93a8a5]'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-[#35c9b3]">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-[#93a8a5] leading-relaxed">{edu.field}</p>

                  {edu.minor && (
                    <div className="mt-1.5 inline-flex self-start items-center gap-1.5 rounded-lg border border-[#ff8a42]/25 bg-[#ff8a42]/10 px-3 py-1 text-xs font-medium text-[#ff8a42]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{edu.minor}</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
