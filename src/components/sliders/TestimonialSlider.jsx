import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const cardRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
    );
  }, [index]);

  const item = TESTIMONIALS[index];

  return (
    <section className="py-16 sm:py-20 bg-brand-orchard text-white relative overflow-hidden">
      <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-brand-crimson/20 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto mb-6 text-brand-gold">
          <Quote className="w-6 h-6" />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-3">
          {t('Trusted By Farmers & Wholesale Buyers', 'शेतकरी व होलसेल व्यापाऱ्यांचा विश्वास')}
        </p>

        <div ref={cardRef} className="min-h-[170px] flex flex-col justify-center">
          <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl font-medium leading-relaxed text-white/95 mb-6">
            “{t(item.quote, item.quoteMr)}”
          </blockquote>
          <div>
            <p className="font-bold text-lg text-white">{t(item.name, item.nameMr)}</p>
            <p className="text-sm text-brand-gold/90">
              {t(item.role, item.roleMr)} — {t(item.location, item.locationMr)}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="flex gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === index ? 'w-7 bg-brand-gold' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
