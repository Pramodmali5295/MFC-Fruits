import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function PageHeader({ badge, title, subtitle, bgImage = '/images/slider-orchard.jpg' }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.page-header-anim',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [title]);

  return (
    <section ref={ref} className="relative py-12 sm:py-16 bg-brand-ink overflow-hidden">
      <img
        src={bgImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-65"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/55 via-brand-ink/45 to-brand-orchard/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {badge && (
          <span className="page-header-anim inline-block px-3 py-1 rounded-full bg-brand-crimson/80 text-white text-xs font-semibold uppercase tracking-wider mb-3">
            {badge}
          </span>
        )}

        <h1 className="page-header-anim font-display font-bold text-3xl sm:text-5xl lg:text-[52px] text-white mb-4 max-w-4xl leading-[1.3]">
          {title}
        </h1>

        {subtitle && (
          <p className="page-header-anim text-lg sm:text-xl text-stone-200 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
