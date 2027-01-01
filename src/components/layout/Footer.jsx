import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Sprout, ArrowUpRight } from 'lucide-react';
import { CLIENT_INFO } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-ink text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-brand-crimson flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white leading-none">
                  {t(CLIENT_INFO.businessName, CLIENT_INFO.businessNameMr)}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.16em] text-brand-gold font-semibold mt-1">
                  {t(CLIENT_INFO.tagline, 'फ्रूट कमिशन एजंट')}
                </p>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-3">
              {t(
                'Trusted wholesale fruit commission agency in Nimgaon Ketki, Tal. Indapur, bridging regional orchardists with major Indian fruit markets.',
                'निमगाव केतकी, ता. इंदापूर येथील विश्वासार्ह फ्रूट कमिशन एजन्सी — शेतकऱ्यांचा शेतमाल योग्य दरात प्रमुख मार्केटपर्यंत पोहोचवणारे केंद्र.'
              )}
            </p>
            <p className="text-[11px] text-brand-gold/90 font-medium">
              {CLIENT_INFO.blessings.join(' • ')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              {t('Quick Links', 'महत्त्वाच्या लिंक')}
            </h4>
            <ul className="space-y-1.5 text-sm">
              {[
                { label: 'Home', labelMr: 'मुख्यपृष्ठ', to: '/' },
                { label: 'About Us', labelMr: 'आमच्याविषयी', to: '/about' },
                { label: 'Our Services', labelMr: 'आमच्या सेवा', to: '/services' },
                { label: 'Seasonal Produce', labelMr: 'हंगामी फळे', to: '/produce' },
                { label: 'Photo Gallery', labelMr: 'फोटो गॅलरी', to: '/gallery' },
                { label: 'Contact Us', labelMr: 'संपर्क साधा', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 text-stone-400 hover:text-brand-gold transition-colors"
                  >
                    {t(item.label, item.labelMr)}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Produce */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              {t('Major Produce', 'प्रमुख फळे')}
            </h4>
            <ul className="space-y-1.5 text-sm text-stone-400">
              <li>{t('Bhagwa Pomegranates (डाळिंब)', 'भगवा डाळिंब')}</li>
              <li>{t('Kesar & Alphonso Mangoes', 'केशर आणि हापूस आंबा')}</li>
              <li>{t('Taiwan Pink & Lucknow Guava', 'तैवान पिंक व लखनौ पेरू')}</li>
              <li>{t('Thompson Seedless Grapes', 'थॉमसन व सोनाका द्राक्षे')}</li>
              <li>{t('Balanagar Custard Apples', 'बालानगर सीताफळ')}</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              {t('Contact Details', 'संपर्क माहिती')}
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-1" />
                <p className="text-stone-300 leading-relaxed">
                  {t(CLIENT_INFO.address.line1, 'मु. पो. निमगाव केतकी, ता. इंदापूर,')}
                  <br />
                  {t(CLIENT_INFO.address.line2, 'जि. पुणे - ४१३ १२०, महाराष्ट्र')}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0 mt-1" />
                <div>
                  <a
                    href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
                    className="text-white font-semibold hover:text-brand-gold transition-colors block"
                  >
                    {CLIENT_INFO.phoneIntl}
                  </a>
                  <span className="text-xs text-stone-400">
                    {t(
                      `Prop. ${CLIENT_INFO.proprietors[0].name} & ${CLIENT_INFO.proprietors[1].name}`,
                      'प्रोप्रा. प्रकाश हेगडे आणि श्री. मारुती हेगडे'
                    )}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-1" />
                <p className="text-stone-400">
                  {t(CLIENT_INFO.hours, 'सोमवार – रविवार: सकाळी ६:०० – रात्री ८:००')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            © {year} {t(CLIENT_INFO.businessName, CLIENT_INFO.businessNameMr)}.{' '}
            {t('All rights reserved.', 'सर्व हक्क राखीव.')}
          </p>
          <p>
            Design &amp; Developed by{' '}
            <a
              href="https://wa.me/919503035935"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-gold hover:text-white font-semibold transition-colors"
            >
              Pramod Mali (9503035935)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
