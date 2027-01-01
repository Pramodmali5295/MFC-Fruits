import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCE_ITEMS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function ProduceSlider() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const manualPauseUntilRef = useRef(0);
  const posRef = useRef(0);
  const { t } = useLanguage();

  // Duplicate items for seamless infinite continuous scrolling
  const marqueeItems = [...PRODUCE_ITEMS, ...PRODUCE_ITEMS];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 55;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const isManuallyPaused = now < manualPauseUntilRef.current;
      if (!pausedRef.current && !isManuallyPaused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          // Keep float position in sync if user scrolled manually
          if (Math.abs(track.scrollLeft - posRef.current) > 2) {
            posRef.current = track.scrollLeft;
          }
          posRef.current += speedPxPerSec * dt;
          if (posRef.current >= halfWidth) {
            posRef.current -= halfWidth;
          }
          track.scrollLeft = posRef.current;
        }
      } else {
        posRef.current = track.scrollLeft;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-rose-50/50 via-white to-amber-50/40 border-y border-rose-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {t('Direct From Indapur & Pune Orchards', 'थेट इंदापूर व पुणे बागांमधून')}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink">
              {t('Our Signature Wholesale Produce', 'आमची प्रमुख होलसेल फळे')}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/produce"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-crimson hover:text-brand-ruby"
            >
              {t('View Full Catalog', 'संपूर्ण यादी पहा')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Horizontal Continuous Slider Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            manualPauseUntilRef.current = performance.now() + 1200;
            pausedRef.current = false;
          }}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4"
        >
          {marqueeItems.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className="shrink-0 w-[82vw] max-w-[320px] sm:w-[340px] bg-white rounded-2xl border border-rose-200/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-stone-200">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-crimson text-white text-xs font-bold shadow-sm">
                  {t(item.category, item.categoryMr)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-brand-crimson uppercase tracking-wider mb-1">
                  {t(item.season, item.seasonMr)}
                </p>
                <h3 className="font-display font-bold text-xl text-brand-ink mb-2">
                  {t(item.name, item.nameMr)}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4 flex-1">
                  {t(item.description, item.descriptionMr)}
                </p>
                <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-500">
                  <span className="font-medium text-stone-700">{t(item.origin, item.originMr)}</span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-brand-crimson hover:underline"
                  >
                    {t('Enquire', 'चौकशी करा')} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
