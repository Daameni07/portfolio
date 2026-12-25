import Reveal from '../animations/Reveal';

export default function SectionHeader({ kicker, title, subtitle, align = 'left' }) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col mb-12 max-w-2xl ${alignClasses}`}>
      <div className="inline-flex items-center gap-3 text-xs font-display font-semibold uppercase tracking-[0.16em] text-[#ff8a42] mb-3.5">
        <span className="h-px w-6 bg-[#ff8a42]/70" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#eef4f2] leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-[1.03rem] text-[#93a8a5] leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
