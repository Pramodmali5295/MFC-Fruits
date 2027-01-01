import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { PackageCheck, Calendar, MapPin, ArrowRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { PRODUCE_ITEMS, HARVEST_CALENDAR } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = [
  { key: 'All', mr: 'सर्व' },
  { key: 'Pomegranates', mr: 'डाळिंब' },
  { key: 'Year-Round', mr: 'बारमाही फळे' },
  { key: 'Citrus & Melons', mr: 'मोसंबी, संत्री व कलिंगड' },
  { key: 'Mangoes', mr: 'आंबा' },
  { key: 'Guavas', mr: 'पेरू' },
  { key: 'Grapes', mr: 'द्राक्षे' },
  { key: 'Seasonal', mr: 'हंगामी फळे' },
];

export default function Produce() {
  const [activeCat, setActiveCat] = useState('All');
  const gridRef = useRef(null);
  const { lang, t } = useLanguage();

  const filtered =
    activeCat === 'All'
      ? PRODUCE_ITEMS
      : PRODUCE_ITEMS.filter((item) => item.category === activeCat);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.produce-card',
        { y: 18 },
        { y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [activeCat]);

  return (
    <div className="bg-gradient-to-b from-brand-cream via-rose-50/25 to-brand-cream">
      <PageHeader
        badge={t('Fresh From Maharashtra Orchards', 'महाराष्ट्रातील बागांमधून ताजी फळे')}
        title={t('Our Wholesale Fruit Produce', 'आमची होलसेल फळे व उत्पादने')}
        subtitle={t(
          'Year-round and seasonal fruits sourced directly from trusted farms in Nimgaon Ketki, Indapur, and surrounding horticulture belts.',
          'निमगाव केतकी, इंदापूर आणि परिसरातील विश्वासू बागांमधून वर्षभर व हंगामानुसार मिळणारी ताजी फळे.'
        )}
        bgImage="/images/fruit-seasonal.jpg"
      />

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCat(cat.key)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCat === cat.key
                  ? 'bg-brand-crimson text-white shadow-md'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-brand-crimson hover:text-brand-crimson'
              }`}
            >
              {t(cat.key, cat.mr)}
            </button>
          ))}
        </div>

        {/* Symmetrical Produce Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="produce-card bg-white rounded-3xl border border-stone-200/80 border-t-4 border-t-brand-crimson overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-stone-200">
                <img
                  src={item.image}
                  alt={t(item.name, item.nameMr)}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-crimson/90 text-white text-xs font-bold shadow-sm backdrop-blur-sm">
                  {t(item.category, item.categoryMr)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="font-display font-bold text-2xl text-brand-ink mb-2">
                  {t(item.name, item.nameMr)}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed mb-5">
                  {t(item.description, item.descriptionMr)}
                </p>

                <div className="space-y-2.5 text-xs text-stone-700 bg-gradient-to-br from-rose-50/50 to-amber-50/40 border border-stone-200/60 p-4 rounded-2xl mb-5">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5" />
                    <span>
                      <strong>{t('Season:', 'हंगाम:')}</strong> {t(item.season, item.seasonMr)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-brand-orchard shrink-0 mt-0.5" />
                    <span>
                      <strong>{t('Origin:', 'उगमस्थान:')}</strong> {t(item.origin, item.originMr)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <PackageCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{t('Packaging:', 'पॅकिंग:')}</strong> {t(item.packaging, item.packagingMr)}
                    </span>
                  </div>
                </div>

                <div className="mt-auto">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    {t('Available Grades', 'उपलब्ध ग्रेड्स')}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(lang === 'mr' ? item.gradesMr : item.grades).map((grade) => (
                      <span
                        key={grade}
                        className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-medium"
                      >
                        {grade}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white text-sm font-semibold transition-colors"
                  >
                    {t('Request Today’s Mandi Rate', 'आजचा बाजारभाव विचारा')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Seasonal Harvest Calendar */}
        <div className="mt-16 sm:mt-20 bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-orchard to-brand-sage text-white">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold block mb-1">
              {t('Buyer Planning Guide', 'खरेदीदार नियोजन मार्गदर्शक')}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              {t('Seasonal Harvest & Supply Calendar', 'हंगामी फळ उपलब्धता वेळापत्रक')}
            </h2>
          </div>

          {/* Mobile Card View (< md) */}
          <div className="md:hidden divide-y divide-stone-200/80 px-4 py-2">
            {HARVEST_CALENDAR.map((row) => (
              <div key={row.fruit} className="py-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-brand-ink text-sm">{t(row.fruit, row.fruitMr)}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-orchard/10 text-brand-orchard text-xs font-semibold">
                    {t(row.bahar, row.baharMr)}
                  </span>
                </div>
                <p className="text-xs text-stone-700">
                  <strong className="text-stone-500">{t('Peak Months:', 'पीक महिने:')}</strong>{' '}
                  {t(row.peakMonths, row.peakMonthsMr)}
                </p>
                <p className="text-xs text-stone-600">
                  <strong className="text-stone-500">{t('Crate Pack:', 'क्रेट पॅकिंग:')}</strong>{' '}
                  {t(row.crateUnit, row.crateUnitMr)}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Table View (>= md) */}
          <div className="hidden md:block p-6 sm:p-8 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                  <th className="py-3.5 pr-4 font-bold">{t('Fruit Variety', 'फळांचा प्रकार')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('Peak Harvest Months', 'पीक महिने')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('Season / Bahar', 'हंगाम / बहार')}</th>
                  <th className="py-3.5 pl-4 font-bold">{t('Standard Crate Pack', 'क्रेट पॅकिंग')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {HARVEST_CALENDAR.map((row) => (
                  <tr key={row.fruit} className="hover:bg-rose-50/40 transition-colors">
                    <td className="py-4 pr-4 font-semibold text-brand-ink">{t(row.fruit, row.fruitMr)}</td>
                    <td className="py-4 px-4 text-stone-700">{t(row.peakMonths, row.peakMonthsMr)}</td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-brand-orchard/10 text-brand-orchard text-xs font-semibold">
                        {t(row.bahar, row.baharMr)}
                      </span>
                    </td>
                    <td className="py-4 pl-4 text-stone-600">{t(row.crateUnit, row.crateUnitMr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
