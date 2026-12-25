import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import MonogramLogo from '../ui/MonogramLogo';
import { PROFILE } from '../../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#eef4f2]/10 bg-[#081012]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <MonogramLogo size={32} />
            <div>
              <p className="font-display text-sm font-semibold text-[#eef4f2]">{PROFILE.name}</p>
              <p className="text-xs text-[#93a8a5]">{PROFILE.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f] px-3 py-2 text-xs font-medium text-[#93a8a5] transition-colors hover:border-[#35c9b3]/40 hover:text-[#eef4f2]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f] px-3 py-2 text-xs font-medium text-[#93a8a5] transition-colors hover:border-[#35c9b3]/40 hover:text-[#eef4f2]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/10 bg-[#0e1c1f] px-3 py-2 text-xs font-medium text-[#93a8a5] transition-colors hover:border-[#ff8a42]/45 hover:text-[#ff8a42]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#35c9b3]/30 bg-[#122428] px-3 py-2 text-xs font-medium text-[#35c9b3] transition-colors hover:bg-[#35c9b3]/15"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#eef4f2]/8 pt-6 text-xs text-[#8a9f9c] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Vite · {PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
