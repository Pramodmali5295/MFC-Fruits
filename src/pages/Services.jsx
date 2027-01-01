import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  ChevronDown,
  Scale,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { SERVICES, CLIENT_INFO, FAQS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Orchard Harvest & Crate Supply',
    titleMr: 'बागेत काढणी व क्रेट पुरवठा',
    desc: 'We coordinate harvest timing with growers and arrange clean ventilated crates directly at the farm.',
    descMr: 'शेतकऱ्यांशी समन्वय साधून काढणीच्या वेळेनुसार स्वच्छ हवेशीर क्रेट थेट बागेत पाठवले जातात.',
  },
  {
    step: '02',
    title: 'Sorting, Grading & Weighment',
    titleMr: 'सॉर्टिंग, ग्रेडिंग आणि वजन',
    desc: 'Lots are carefully graded by size and color, weighed accurately, and packed for optimal transit protection.',
    descMr: 'आकार व रंगानुसार ग्रेडिंग, अचूक वजन आणि सुरक्षित प्रवासासाठी व्यवस्थित पॅकिंग केले जाते.',
  },
  {
    step: '03',
    title: 'Wholesale Auction & Buyer Match',
    titleMr: 'होलसेल लिलाव व खरेदीदार जोडणी',
    desc: 'Produce is matched with top-paying wholesale buyers across Mumbai, Pune, Delhi, Gujarat, and South India.',
    descMr: 'मुंबई, पुणे, दिल्ली, गुजरात व दक्षिण भारतातील सर्वोत्तम दर देणाऱ्या व्यापाऱ्यांशी जोडणी केली जाते.',
  },
  {
    step: '04',
    title: 'Same-Day Dispatch & Settlement',
    titleMr: 'त्याच दिवशी रवानगी व पेमेंट',
    desc: 'Loaded onto reliable highway transport with prompt, transparent financial settlement to the farmer.',
    descMr: 'विश्वसनीय वाहतुकीद्वारे रवानगी आणि शेतकऱ्यांना पारदर्शक व वेळेत पेमेंट दिले जाते.',
  },
];

const SERVICE_THEMES = [
  {
    icon: Scale,
    cardBg: 'from-rose-50/70 to-white border-rose-200/80 border-t-brand-crimson',
    iconBg: 'bg-brand-crimson text-white',
    pillBg: 'bg-brand-crimson/10 text-brand-crimson',
  },
  {
    icon: ShieldCheck,
    cardBg: 'from-emerald-50/70 to-white border-emerald-200/80 border-t-brand-orchard',
    iconBg: 'bg-brand-orchard text-white',
    pillBg: 'bg-brand-orchard/10 text-brand-orchard',
  },
  {
    icon: Truck,
    cardBg: 'from-amber-50/70 to-white border-amber-200/80 border-t-brand-gold',
    iconBg: 'bg-brand-gold text-brand-ink',
    pillBg: 'bg-amber-500/15 text-amber-800',
  },
  {
    icon: Users,
    cardBg: 'from-red-50/70 to-white border-red-200/80 border-t-brand-ruby',
    iconBg: 'bg-brand-ruby text-white',
    pillBg: 'bg-brand-ruby/10 text-brand-ruby',
  },
];

export default function Services() {
  const ref = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        scrollTrigger: { trigger: '.services-list', start: 'top 95%', once: true },
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform',
      });
    }, ref);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={ref} className="bg-gradient-to-b from-brand-cream via-rose-50/25 to-brand-cream">
      <PageHeader
        badge={t('Commission Agency Operations', 'कमिशन एजन्सी कामकाज')}
        title={t('Our Fruit Commission & Logistics Services', 'आमच्या फळ कमिशन व वाहतूक सेवा')}
        subtitle={t(
          'Complete wholesale fruit handling from farm-gate grading and packaging to pan-India mandi dispatch.',
          'शेतकऱ्यांच्या बांधावरून ग्रेडिंग व पॅकिंगपासून ते देशभरातील प्रमुख मंडीपर्यंत संपूर्ण होलसेल फळ व्यवस्थापन.'
        )}
        bgImage="/images/slider-sorting.jpg"
      />

      {/* Detailed Services Grid */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson block mb-2">
            {t('What We Offer', 'आमच्या प्रमुख सेवा')}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink">
            {t('Comprehensive Trade & Mandi Support', 'शेतकरी व व्यापाऱ्यांसाठी संपूर्ण सेवा')}
          </h2>
        </div>

        <div className="services-list grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICES.map((service, idx) => {
            const theme = SERVICE_THEMES[idx % SERVICE_THEMES.length];
            const Icon = theme.icon;
            return (
              <div
                key={service.id}
                className={`service-card bg-gradient-to-br ${theme.cardBg} rounded-3xl p-8 border border-t-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${theme.iconBg} shadow-sm flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-3.5 py-1 rounded-full ${theme.pillBg} text-xs font-bold uppercase tracking-wider`}>
                      {t(`Service ${service.number}`, `सेवा ${service.number}`)}
                    </span>
                  </div>
                  <span className="font-display font-bold text-3xl text-stone-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-brand-ink mb-3">
                  {t(service.title, service.titleMr)}
                </h3>
                <p className="text-stone-600 mb-6 leading-relaxed">
                  {t(service.shortDesc, service.shortDescMr)}
                </p>

                <ul className="space-y-3 border-t border-stone-200/70 pt-5 mt-auto">
                  {(lang === 'mr' ? service.detailsMr : service.details).map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-sm text-stone-700">
                      <CheckCircle2 className="w-5 h-5 text-brand-orchard shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Farm to Market Process */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-brand-orchard via-brand-orchard to-brand-sage text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold block mb-2">
              {t('How We Work', 'आमची कार्यपद्धती')}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3">
              {t('Seamless Farm-to-Mandi Workflow', 'शेतापासून मंडीपर्यंत सुलभ प्रक्रिया')}
            </h2>
            <p className="text-stone-200 text-sm sm:text-base">
              {t(
                'A disciplined 4-step process designed to protect fruit freshness and maximize farmer returns.',
                'फळांचा ताजेपणा टिकवून शेतकऱ्यांना सर्वाधिक नफा मिळवून देणारी ४-टप्प्यांची कार्यपद्धती.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors rounded-2xl p-6"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-gold text-brand-ink font-display font-bold text-lg mb-4 shadow-sm">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {t(item.title, item.titleMr)}
                </h3>
                <p className="text-sm text-stone-200 leading-relaxed">
                  {t(item.desc, item.descMr)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gold text-brand-ink font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg"
            >
              {t('Book Crate Pickup / Mandi Slot', 'क्रेट बुकिंग / मंडी स्लॉट घ्या')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              {t('Call', 'कॉल करा')} {CLIENT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson block mb-2">
            {t('Common Questions', 'नेहमीचे प्रश्न')}
          </span>
          <h2 className="font-display font-bold text-3xl text-brand-ink">
            {t('Farmer & Buyer FAQs', 'शेतकरी व व्यापारी प्रश्नोत्तरे')}
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`bg-white rounded-2xl border transition-all overflow-hidden shadow-sm ${
                  isOpen ? 'border-brand-crimson/50 shadow-md' : 'border-stone-200/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-brand-ink hover:text-brand-crimson transition-colors"
                >
                  <span>{t(faq.q, faq.qMr)}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-brand-crimson' : 'text-stone-400'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3 bg-rose-50/20">
                    {t(faq.a, faq.aMr)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
