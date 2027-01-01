import { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { GALLERY_ITEMS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { t } = useLanguage();

  const items = GALLERY_ITEMS;

  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="bg-gradient-to-b from-brand-cream via-rose-50/25 to-brand-cream">
      <PageHeader
        badge={t('Visual Showcase', 'फोटो संग्रह')}
        title={t('Orchards, Grading & Dispatch Gallery', 'बागा, ग्रेडिंग व डिस्पॅच गॅलरी')}
        subtitle={t(
          'A closer look at our fresh harvest lots, sorting standards, and wholesale dispatch operations.',
          'आमच्या ताज्या फळांचे लॉट्स, ग्रेडिंग गुणवत्ता आणि होलसेल रवानगीची झलक.'
        )}
        bgImage="/images/slider-orchard.jpg"
      />

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Symmetrical 3-Column Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative text-left rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden bg-stone-200">
                <img
                  src={item.src}
                  alt={t(item.title, item.titleMr)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-brand-crimson/90 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-sm">
                  {t(item.category, item.categoryMr)}
                </span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity w-12 h-12 rounded-full bg-white text-brand-ink flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1">
                <h3 className="font-display font-bold text-lg text-brand-ink group-hover:text-brand-crimson transition-colors">
                  {t(item.title, item.titleMr)}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
                  {t(item.caption, item.captionMr)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal with Prev / Next */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/65 hover:bg-brand-crimson text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-brand-crimson text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-brand-crimson text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <img
              src={selected.src}
              alt={t(selected.title, selected.titleMr)}
              className="w-full max-h-[55vh] sm:max-h-[70vh] object-cover"
            />
            <div className="p-4 sm:p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
                {t(selected.category, selected.categoryMr)}
              </span>
              <h3 className="font-display font-bold text-2xl text-brand-ink mt-1">
                {t(selected.title, selected.titleMr)}
              </h3>
              <p className="text-sm text-stone-600 mt-1">{t(selected.caption, selected.captionMr)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
