import { Award, Cloud, Code2, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';

const CERT_ICON_MAP = {
  'infosys-fullstack': Code2,
  'infosys-python': Code2,
  'gcp-genai': Sparkles,
  'aws-cloud': Cloud,
  'oci-ai': Award,
};

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-t border-[#eef4f2]/8 bg-[#0c181b]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left sticky editorial overview */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader
              kicker="Certifications"
              title="Verified Credentials & Continuous Learning."
              subtitle="Industry-recognized certifications spanning full-stack web engineering, Python development, cloud foundations, and generative AI."
            />
            <div className="rounded-2xl border border-[#eef4f2]/10 bg-[#0e1c1f]/90 p-5">
              <p className="font-display text-3xl font-bold text-[#35c9b3] tabular-nums">
                {CERTIFICATIONS.length}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-[#eef4f2]">
                Verified Certifications
              </p>
              <p className="mt-1 text-xs text-[#93a8a5] leading-relaxed">
                Across Infosys Springboard, Google Cloud, AWS Academy, and Oracle Cloud Infrastructure.
              </p>
            </div>
          </div>

          {/* Right structured credential ledger */}
          <div className="lg:col-span-8 divide-y divide-[#eef4f2]/10 rounded-2xl border border-[#eef4f2]/10 bg-[#0d191c]/85">
            {CERTIFICATIONS.map((cert, idx) => {
              const Icon = CERT_ICON_MAP[cert.id] || Award;
              const isOrange = cert.accent === 'orange';
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <Reveal key={cert.id} delay={idx * 0.04}>
                  <div className="flex flex-col gap-4 p-5 sm:p-6 sm:flex-row sm:items-center sm:justify-between transition-colors hover:bg-[#112125]/70">
                    <div className="flex items-start gap-4">
                      <div
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          isOrange
                            ? 'border-[#ff8a42]/30 bg-[#ff8a42]/10 text-[#ff8a42]'
                            : 'border-[#35c9b3]/30 bg-[#35c9b3]/10 text-[#35c9b3]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-[0.7rem] font-semibold tracking-widest text-[#8a9f9c]">
                            {indexLabel}
                          </span>
                          <span className="text-xs font-medium text-[#35c9b3]">{cert.issuer}</span>
                        </div>
                        <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-[#eef4f2] leading-snug">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    <span className="self-start sm:self-center shrink-0 rounded-full border border-[#eef4f2]/10 bg-[#0a1416]/85 px-3 py-1 text-xs font-medium text-[#93a8a5]">
                      {cert.category}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
