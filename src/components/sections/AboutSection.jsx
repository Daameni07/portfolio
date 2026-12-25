import { Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { ABOUT_DATA } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';

const ICON_MAP = {
  Layers,
  Sparkles,
  ShieldCheck,
  Cpu,
};

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-[#eef4f2]/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={ABOUT_DATA.kicker} title={ABOUT_DATA.heading} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-5 space-y-5">
            {ABOUT_DATA.paragraphs.map((text, idx) => (
              <p key={idx} className="text-base text-[#93a8a5] leading-relaxed">
                {text}
              </p>
            ))}

            <div className="pt-3 flex flex-wrap gap-2">
              {[
                'MERN Stack',
                'Open-Source LLMs',
                'OpenAI Whisper',
                'RBAC Security',
                'REST APIs',
                'DSA & OOP',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#35c9b3]/25 bg-[#122428]/70 px-3 py-1 text-xs font-medium text-[#35c9b3]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Numbered 2x2 Architectural Capability Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#eef4f2]/10 bg-[#eef4f2]/10 sm:grid-cols-2">
            {ABOUT_DATA.pillars.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.icon] || Layers;
              const isOrange = pillar.accent === 'orange';
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <Reveal
                  key={pillar.id}
                  delay={idx * 0.05}
                  className="bg-[#0d191c] p-6 sm:p-7 transition-colors hover:bg-[#112125]"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isOrange
                          ? 'border-[#ff8a42]/30 bg-[#ff8a42]/10 text-[#ff8a42]'
                          : 'border-[#35c9b3]/30 bg-[#35c9b3]/10 text-[#35c9b3]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-semibold tracking-widest text-[#8a9f9c]">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#eef4f2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#93a8a5] leading-relaxed">
                    {pillar.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
