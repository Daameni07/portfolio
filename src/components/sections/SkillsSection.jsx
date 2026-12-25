import {
  AudioLines,
  Binary,
  BookOpenCheck,
  Bot,
  Braces,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  LayoutGrid,
  Lock,
  Network,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import {
  SiC,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

const SKILL_ICON_MAP = {
  c: SiC,
  python: SiPython,
  sql: Database,
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  responsive: LayoutGrid,
  react: SiReact,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  api: Server,
  llm: Sparkles,
  whisper: Bot,
  mic: AudioLines,
  qa: BookOpenCheck,
  pipeline: Workflow,
  files: FileText,
  rbac: KeyRound,
  lock: Lock,
  dsa: Binary,
  oop: Braces,
  system: Network,
  dbms: HardDrive,
  os: Cpu,
  git: SiGit,
  github: SiGithub,
  vscode: Terminal,
};

const CATEGORY_ICON_MAP = {
  languages: Code2,
  frontend: Globe,
  fullstack: Server,
  'ai-llm': Sparkles,
  security: Shield,
  'cs-core': Cpu,
  tools: GitBranch,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[#eef4f2]/8 bg-[#0c181b]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Technical Skills"
          title="Core Technologies & Engineering Stack."
          subtitle="Structured across programming languages, full-stack web engineering, AI/LLM integration, security, and computer science fundamentals."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Code2;
            const isOrange = category.accent === 'orange';
            const spanClass =
              category.id === 'ai-llm' || category.id === 'cs-core'
                ? 'lg:col-span-2'
                : '';

            return (
              <Reveal key={category.id} delay={idx * 0.04} className={spanClass}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isOrange
                          ? 'border-[#ff8a42]/30 bg-[#ff8a42]/10 text-[#ff8a42]'
                          : 'border-[#35c9b3]/30 bg-[#35c9b3]/10 text-[#35c9b3]'
                      }`}
                    >
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#eef4f2]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = SKILL_ICON_MAP[skill.iconKey] || Code2;
                      return (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#eef4f2]/10 bg-[#0a1416]/80 px-3 py-2 text-xs sm:text-[0.83rem] font-medium text-[#eef4f2]/90 transition-colors hover:border-[#35c9b3]/45 hover:text-[#eef4f2]"
                        >
                          <SkillIcon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isOrange ? 'text-[#ff8a42]' : 'text-[#35c9b3]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
