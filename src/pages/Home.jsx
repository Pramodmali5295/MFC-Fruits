import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShieldCheck,
  Truck,
  Scale,
  Users,
  ArrowRight,
  Phone,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import HeroSlider from '../components/sliders/HeroSlider';
import ProduceSlider from '../components/sliders/ProduceSlider';
import TestimonialSlider from '../components/sliders/TestimonialSlider';
import { CLIENT_INFO, STATS, SERVICES, MARKET_NETWORK } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-card', {
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 95%',
          once: true,
        },
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform',
      });

      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 95%',
          once: true,
        },
        y: 24,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
      });
    }, pageRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1. Full-Width Hero Image Slider */}
      <HeroSlider />

      {/* Trade Highlight Strip */}
      <div className="bg-brand-orchard text-brand-cream border-y border-brand-gold/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm font-medium">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            {t('Bhagwa Pomegranates (All 3 Bahars)', 'भगवा डाळिंब (तिन्ही बहार उपलब्ध)')}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            {t('Direct Farm-to-APMC Auction', 'थेट बागेतून APMC लिलाव')}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            {t('Transparent Digital Weighment', 'पारदर्शक डिजिटल वजनकाटा')}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            {t('Nimgaon Ketki • Indapur • Dist. Pune', 'निमगाव केतकी • इंदापूर • जि. पुणे')}
          </span>
        </div>
      </div>

      {/* 2. Stats & Trust Strip */}
      <section className="relative z-20 mt-8 sm:mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => {
            const cardThemes = [
              'from-rose-50 to-white border-t-brand-crimson',
              'from-emerald-50 to-white border-t-brand-orchard',
              'from-amber-50 to-white border-t-brand-gold',
              'from-red-50 to-white border-t-brand-ruby',
            ];
            const numColors = [
              'text-brand-crimson',
              'text-brand-orchard',
              'text-amber-600',
              'text-brand-ruby',
            ];
            return (
              <div
                key={stat.label}
                className={`stat-card text-center bg-gradient-to-br ${cardThemes[idx % 4]} rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-stone-200/80 border-t-4`}
              >
                <p className={`font-display font-bold text-3xl sm:text-4xl ${numColors[idx % 4]} mb-1`}>
                  {stat.value}
                </p>
                <p className="font-bold text-brand-ink text-sm sm:text-base">{t(stat.label, stat.labelMr)}</p>
                <p className="text-xs text-stone-600 mt-1">{t(stat.detail, stat.detailMr)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Introduction / About Snapshot */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
              <img
                src="/images/fruit-pomegranate.jpg"
                alt="Fresh Bhagwa Pomegranates at MFC Fruit Pvt. Ltd."
                className="w-full h-[340px] sm:h-[410px] object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 bg-brand-orchard/95 backdrop-blur-md border border-brand-gold/40 text-white p-5 rounded-2xl shadow-xl max-w-xs">
              <p className="text-xs uppercase tracking-widest text-brand-gold font-bold mb-1">
                {t(CLIENT_INFO.tagline, CLIENT_INFO.taglineMr)}
              </p>
              <p className="font-display font-bold text-lg leading-snug">
                {t(
                  `Prop. ${CLIENT_INFO.proprietors[0].name} & ${CLIENT_INFO.proprietors[1].name}`,
                  `प्रोप्रा. ${CLIENT_INFO.proprietors[0].nameMr} व ${CLIENT_INFO.proprietors[1].nameMr}`
                )}
              </p>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                {t('Nimgaon Ketki, Tal. Indapur', 'निमगाव केतकी, ता. इंदापूर')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson mb-3">
              {t(`Welcome to ${CLIENT_INFO.businessName}`, `${CLIENT_INFO.businessNameMr} मध्ये स्वागत आहे`)}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink leading-tight mb-5">
              {t(
                'Bridging Indapur’s Finest Orchards with India’s Leading Fruit Markets',
                'इंदापूरच्या बागांना देशातील प्रमुख फळ मार्केटशी जोडणारे विश्वासार्ह केंद्र'
              )}
            </h2>
            <p className="text-stone-600 text-base leading-relaxed mb-6">
              {t(
                `Located in the heart of Maharashtra’s renowned pomegranate belt at Nimgaon Ketki, Tal. Indapur, Dist. Pune, ${CLIENT_INFO.businessName} operates as a dedicated Fruit Commission Agent committed to honest trade, accurate grading, and maximum value for farmers and wholesale buyers alike.`,
                `महाराष्ट्रातील प्रसिद्ध डाळिंब पट्ट्यातील निमगाव केतकी, ता. इंदापूर, जि. पुणे येथे स्थित ${CLIENT_INFO.businessNameMr} ही एक विश्वासार्ह फ्रूट कमिशन एजन्सी असून शेतकरी व व्यापाऱ्यांना योग्य दर, अचूक ग्रेडिंग आणि पारदर्शक व्यवहार देण्यासाठी कार्यरत आहे.`
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {(lang === 'mr'
                ? [
                    'थेट बागेतून खरेदी व लिलाव',
                    'आकार व रंगानुसार ग्रेडिंग क्रेट',
                    'देशभरात वाहतूक नेटवर्क',
                    'अचूक वजन व वेळेत पेमेंट',
                  ]
                : [
                    'Direct Orchard Sourcing & Auction',
                    'Size & Color Graded Crates',
                    'Pan-India Transport Network',
                    'Transparent Weight & Prompt Payouts',
                  ]
              ).map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-semibold text-stone-800 bg-white border border-stone-200/80 rounded-xl px-3.5 py-2.5 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-orchard shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white font-semibold text-sm transition-colors"
              >
                {t('Read Our Story', 'आमची माहिती वाचा')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-stone-300 hover:border-brand-crimson text-brand-ink hover:text-brand-crimson font-semibold text-sm transition-colors"
              >
                {t('Get In Touch', 'संपर्क साधा')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Produce Slider */}
      <ProduceSlider />

      {/* 5. Core Services Highlight */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson block mb-2">
            {t('What We Do', 'आमचे कार्य')}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mb-4">
            {t('End-to-End Fruit Commission Services', 'संपूर्ण फळ कमिशन व पुरवठा सेवा')}
          </h2>
          <p className="text-stone-600 text-base">
            {t(
              'From orchard harvest coordination to wholesale mandi auction and interstate dispatch, we handle every step with accountability.',
              'बागेतील काढणीपासून ते होलसेल मंडी लिलाव आणि देशभर वाहतुकीपर्यंत प्रत्येक टप्पा आम्ही जबाबदारीने पूर्ण करतो.'
            )}
          </p>
        </div>

        <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Scale, service: SERVICES[0], cardBg: 'from-rose-50/70 to-white border-rose-200/70', iconBg: 'bg-brand-crimson text-white' },
            { icon: ShieldCheck, service: SERVICES[1], cardBg: 'from-emerald-50/70 to-white border-emerald-200/70', iconBg: 'bg-brand-orchard text-white' },
            { icon: Truck, service: SERVICES[2], cardBg: 'from-amber-50/70 to-white border-amber-200/70', iconBg: 'bg-brand-gold text-brand-ink' },
            { icon: Users, service: SERVICES[3], cardBg: 'from-red-50/70 to-white border-red-200/70', iconBg: 'bg-brand-ruby text-white' },
          ].map(({ icon: Icon, service, cardBg, iconBg }) => (
            <div
              key={service.id}
              className={`feature-card bg-gradient-to-br ${cardBg} rounded-2xl p-6 border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col`}
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl ${iconBg} shadow-sm flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-display font-bold text-2xl text-stone-300">
                  {service.number}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-brand-ink mb-2">
                {t(service.title, service.titleMr)}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed flex-1 mb-4">
                {t(service.shortDesc, service.shortDescMr)}
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-crimson hover:text-brand-ruby"
              >
                {t('Learn more', 'अधिक पहा')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white font-semibold text-sm transition-colors shadow-sm"
          >
            {t('Explore All Services', 'सर्व सेवा सविस्तर पहा')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6. Pan-India Market Dispatch Network */}
      <section className="py-12 sm:py-16 bg-white border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orchard block mb-2">
              {t('Pan-India Mandi Reach', 'देशभरातील मार्केट नेटवर्क')}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mb-3">
              {t('Major Destination Markets We Supply', 'आम्ही माल पाठवत असलेली प्रमुख शहरे')}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              {t(
                'Daily highway dispatch from Nimgaon Ketki, Indapur to India’s busiest APMC wholesale hubs.',
                'निमगाव केतकी, इंदापूर येथून देशातील प्रमुख APMC होलसेल मार्केट्सकडे दररोज वाहतूक.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MARKET_NETWORK.map((m) => (
              <div
                key={m.city}
                className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/50 border border-emerald-200/70 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-orchard text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-ink">{t(m.city, m.cityMr)}</h3>
                  <p className="text-xs font-semibold text-brand-crimson mt-0.5">{t(m.transit, m.transitMr)}</p>
                  <p className="text-xs text-stone-600 mt-1">{t(m.focus, m.focusMr)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Slider */}
      <TestimonialSlider />

      {/* 8. Bottom CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-brand-crimson via-brand-ruby to-brand-orchard text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            {t(
              'Ready to Supply Your Harvest or Source Bulk Fruit Crates?',
              'तुमचा शेतमाल पाठवण्यासाठी किंवा होलसेल खरेदीसाठी तयार आहात?'
            )}
          </h2>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            {t(
              `Connect directly with ${CLIENT_INFO.proprietors[0].name} at ${CLIENT_INFO.businessName}, ${CLIENT_INFO.address.full}`,
              `${CLIENT_INFO.businessNameMr}, ${CLIENT_INFO.address.fullMr} येथे प्रोप्रा. प्रकाश हेगडे यांच्याशी थेट संपर्क साधा.`
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-brand-gold hover:bg-amber-400 text-brand-ink font-bold shadow-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              {t('Call', 'कॉल करा')} {CLIENT_INFO.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm font-semibold transition-all"
            >
              {t('Send Wholesale Inquiry', 'होलसेल चौकशी पाठवा')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
