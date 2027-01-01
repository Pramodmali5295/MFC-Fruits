import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Phone } from 'lucide-react';
import { HERO_SLIDES } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

const SLIDES_MR = [
  {
    badge: 'इंदापूरमधील अग्रगण्य फ्रूट कमिशन एजंट',
    title: 'थेट बागेतून मार्केटपर्यंत ताजे व दर्जेदार भगवा डाळिंब',
    subtitle:
      'निमगाव केतकी व इंदापूर परिसरातील शेतकऱ्यांचा माल पारदर्शक व्यवहार आणि योग्य बाजारभावासह देशभरातील मोठ्या व्यापाऱ्यांपर्यंत पोहोचवणारे केंद्र.',
    ctaPrimary: 'फळे व उत्पादने पहा',
    ctaSecondary: 'आमच्याशी जोडा',
  },
  {
    badge: 'अचूक ग्रेडिंग आणि गुणवत्ता तपासणी',
    title: 'आधुनिक सॉर्टिंग, ग्रेडिंग आणि एक्सपोर्ट-दर्जाचे क्रेट पॅकिंग',
    subtitle:
      'प्रत्येक लॉटची आकार व रंगानुसार काटेकोर निवड करून हवेशीर क्रेटमध्ये पॅकिंग केले जाते, जेणेकरून दूरच्या प्रवासातही फळांचा ताजेपणा टिकून राहतो.',
    ctaPrimary: 'आमच्या सेवा पहा',
    ctaSecondary: 'गॅलरी पहा',
  },
  {
    badge: 'देशभरात जलद होलसेल वाहतूक',
    title: 'प्रमुख APMC आणि मेट्रो फळ बाजारांत दररोजची विश्वसनीय रवानगी',
    subtitle:
      'निमगाव केतकी, जि. पुणे येथे प्रकाश हेगडे आणि श्री. मारुती हेगडे यांच्या नेतृत्वाखाली तत्पर वाहतूक व वेळेत पेमेंट सुविधा.',
    ctaPrimary: 'आमच्याविषयी',
    ctaSecondary: 'कॉल 9011 96 6783',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const contentRef = useRef(null);
  const progressRef = useRef(null);
  const total = HERO_SLIDES.length;
  const { t } = useLanguage();

  const goTo = (index) => {
    setCurrent((index + total) % total);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [total]);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 6.5, ease: 'none', transformOrigin: 'left center' }
        );
      }
    }, contentRef);

    return () => ctx.revert();
  }, [current]);

  const slide = HERO_SLIDES[current];
  const slideMr = SLIDES_MR[current];

  return (
    <section className="relative w-full min-h-[440px] sm:min-h-[520px] lg:min-h-[560px] flex items-center overflow-hidden bg-brand-ink py-14 sm:py-16">
      {/* Background Slides */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            className={`w-full h-full object-cover ${idx === current ? 'slider-image-active' : ''}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>
      ))}

      {/* Foreground Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center pb-10 sm:pb-8"
      >
        <div className="max-w-4xl flex flex-col items-center">
          <span className="hero-stagger inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-brand-ink/80 border border-brand-gold/60 text-brand-gold text-xs sm:text-sm md:text-base font-semibold tracking-wide mb-4 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-brand-gold animate-pulse shrink-0" />
            {t(slide.badge, slideMr.badge)}
          </span>

          <h1 className="hero-stagger font-display font-bold text-2xl sm:text-4xl md:text-5xl lg:text-[56px] text-white leading-[1.35] sm:leading-[1.28] mb-4 drop-shadow-[0_3px_12px_rgba(0,0,0,0.75)]">
            {t(slide.title, slideMr.title)}
          </h1>

          <p className="hero-stagger text-sm sm:text-lg md:text-xl lg:text-[21px] text-white/95 leading-relaxed mb-6 sm:mb-7 max-w-3xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
            {t(slide.subtitle, slideMr.subtitle)}
          </p>

          <div className="hero-stagger flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              to={slide.ctaPrimary.to}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white font-semibold text-sm sm:text-base shadow-lg shadow-brand-crimson/30 transition-all hover:-translate-y-0.5"
            >
              {t(slide.ctaPrimary.label, slideMr.ctaPrimary)}
              <ArrowRight className="w-4 h-4" />
            </Link>

            {slide.ctaSecondary.to ? (
              <Link
                to={slide.ctaSecondary.to}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md font-semibold text-sm sm:text-base transition-all"
              >
                {t(slide.ctaSecondary.label, slideMr.ctaSecondary)}
              </Link>
            ) : (
              <a
                href={slide.ctaSecondary.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md font-semibold text-sm sm:text-base transition-all"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                {t(slide.ctaSecondary.label, slideMr.ctaSecondary)}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Controls: Dots */}
      <div className="absolute bottom-6 sm:bottom-7 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === current ? 'w-9 bg-brand-gold' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

      </div>

      {/* Slide Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-20">
        <div ref={progressRef} className="h-full bg-brand-gold w-full" />
      </div>
    </section>
  );
}
