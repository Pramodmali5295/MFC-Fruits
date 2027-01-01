import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MapPin, Menu, X, Sprout, Languages } from 'lucide-react';
import { CLIENT_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

const NAV_LINKS = [
  { label: 'Home', labelMr: 'मुख्यपृष्ठ', to: '/' },
  { label: 'About Us', labelMr: 'आमच्याविषयी', to: '/about' },
  { label: 'Services', labelMr: 'सेवा', to: '/services' },
  { label: 'Produce', labelMr: 'फळे / उत्पादने', to: '/produce' },
  { label: 'Gallery', labelMr: 'गॅलरी', to: '/gallery' },
  { label: 'Contact Us', labelMr: 'संपर्क', to: '/contact' },
];

export default function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLanguage();

  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar */}
      <div className="bg-brand-orchard text-brand-cream/90 text-[11px] sm:text-xs py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-2">
          <div className="hidden md:flex items-center justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              {t(CLIENT_INFO.address.full, 'मु. पो. निमगाव केतकी, ता. इंदापूर, जि. पुणे - ४१३ १२०')}
            </span>
          </div>

          <div className="flex items-center justify-center text-center">
            <span className="text-brand-gold font-semibold tracking-wide">
              {CLIENT_INFO.blessings.join('   •   ')}
            </span>
          </div>

          <div className="hidden md:flex items-center justify-end">
            <a
              href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              {t(`Prop. ${CLIENT_INFO.proprietors[0].name}: ${CLIENT_INFO.phoneDisplay}`, `प्रोप्रा. प्रकाश हेगडे: ${CLIENT_INFO.phoneDisplay}`)}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-stone-200/80 py-3'
            : 'bg-brand-cream/95 backdrop-blur-sm border-stone-200/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-brand-crimson to-brand-ruby flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <span className="font-display font-bold text-base sm:text-xl md:text-2xl tracking-tight text-brand-ink block leading-none truncate">
                {t(CLIENT_INFO.businessName, CLIENT_INFO.businessNameMr)}
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-brand-orchard mt-1 block truncate">
                {t(CLIENT_INFO.tagline, 'फ्रूट कमिशन एजंट')}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-crimson/10 text-brand-crimson'
                      : 'text-stone-700 hover:text-brand-crimson hover:bg-stone-100/80'
                  }`
                }
              >
                {t(link.label, link.labelMr)}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA + Language Toggle */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Marathi"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-white hover:border-brand-crimson text-xs font-bold text-brand-ink transition-colors"
            >
              <Languages className="w-4 h-4 text-brand-crimson" />
              <span>{lang === 'en' ? 'मराठी' : 'English'}</span>
            </button>

            <a
              href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-crimson text-white text-sm font-semibold shadow-sm hover:bg-brand-ruby transition-colors"
            >
              <Phone className="w-4 h-4" />
              {CLIENT_INFO.phoneDisplay}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-bold text-brand-ink"
            >
              <Languages className="w-3.5 h-3.5 text-brand-crimson" />
              {lang === 'en' ? 'मराठी' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1 shadow-lg">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-crimson text-white'
                      : 'text-stone-700 hover:bg-brand-sand'
                  }`
                }
              >
                {t(link.label, link.labelMr)}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-stone-100">
              <a
                href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-orchard text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                {t('Call', 'कॉल करा')} {CLIENT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
