import { useEffect, useRef, useState } from 'react';
import { Download, Eye, Menu, X } from 'lucide-react';
import MonogramLogo from '../ui/MonogramLogo';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const progressBarRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      if (progressBarRef.current && !prefersReducedMotion) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      firstMobileLinkRef.current?.focus();
    }
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a1416]/88 backdrop-blur-xl border-b border-[#eef4f2]/10 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
          : 'bg-[#0a1416]/65 backdrop-blur-md border-b border-[#eef4f2]/5'
      }`}
    >
      {/* Top reading progress hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#35c9b3] via-[#ff8a42] to-[#35c9b3] transition-transform duration-75 ease-out"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <MonogramLogo size={32} />
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#eef4f2]">
            Daameni <span className="text-[#ff8a42]">Govathoti</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-[#eef4f2]/8 bg-[#0e1c1f]/75 px-2 py-1.5">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[0.83rem] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#122428] text-[#eef4f2] border border-[#35c9b3]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                    : 'text-[#93a8a5] border border-transparent hover:text-[#eef4f2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Resume actions */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef4f2]/12 bg-[#0e1c1f] px-3 py-2 text-xs font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/45 hover:text-[#35c9b3]"
            aria-label="View Resume PDF in new tab"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Resume</span>
          </a>
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff8a42] px-3.5 py-2 text-xs font-semibold text-[#0a1416] transition-all hover:bg-[#ffa066]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#eef4f2]/12 bg-[#0e1c1f] text-[#eef4f2] transition-colors hover:border-[#35c9b3]/45"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#eef4f2]/10 bg-[#0a1416]/98 backdrop-blur-xl px-4 pb-6 pt-3 shadow-2xl"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={idx === 0 ? firstMobileLinkRef : null}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#122428] text-[#eef4f2] border border-[#35c9b3]/30'
                      : 'text-[#93a8a5] hover:bg-[#0e1c1f] hover:text-[#eef4f2]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#35c9b3]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#eef4f2]/10 pt-4">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eef4f2]/15 bg-[#0e1c1f] px-3 py-2.5 text-xs font-medium text-[#eef4f2]"
            >
              <Eye className="h-4 w-4 text-[#35c9b3]" aria-hidden="true" />
              <span>View Resume</span>
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff8a42] px-3 py-2.5 text-xs font-semibold text-[#0a1416]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
