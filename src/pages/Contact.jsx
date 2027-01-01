import { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  UserCheck,
  Send,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { CLIENT_INFO } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    role: 'Farmer / Grower',
    fruit: 'Bhagwa Pomegranate',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppUrl = () => {
    const text = [
      `*New Inquiry — ${CLIENT_INFO.businessName}*`,
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Category: ${form.role}`,
      `Fruit: ${form.fruit}`,
      form.message ? `Details: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/91${CLIENT_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-gradient-to-b from-brand-cream via-rose-50/30 to-brand-cream">
      <PageHeader
        badge={t('Get In Touch', 'संपर्क साधा')}
        title={t(`Contact ${CLIENT_INFO.businessName}`, `${CLIENT_INFO.businessNameMr} — संपर्क`)}
        subtitle={t(
          'Reach out directly to our commission desk in Nimgaon Ketki, Indapur for daily mandi rates, crate bookings, or bulk wholesale orders.',
          'दररोजचे बाजारभाव, क्रेट बुकिंग किंवा होलसेल ऑर्डरसाठी निमगाव केतकी, इंदापूर येथील आमच्या कार्यालयाशी थेट संपर्क साधा.'
        )}
        bgImage="/images/about-dispatch.jpg"
      />

      {/* Quick Action Cards Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href={`tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`}
            className="bg-gradient-to-br from-rose-50 to-white rounded-2xl p-6 border border-rose-200/80 border-t-4 border-t-brand-crimson shadow-md hover:shadow-xl transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-crimson text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
                {t('Direct Call Desk', 'थेट कॉल करा')}
              </p>
              <p className="font-display font-bold text-xl text-brand-ink">
                {CLIENT_INFO.phoneDisplay}
              </p>
              <p className="text-xs text-stone-600">
                {t(`Prop. ${CLIENT_INFO.proprietors[0].name}`, 'प्रोप्रा. प्रकाश हेगडे')}
              </p>
            </div>
          </a>

          <a
            href={`https://wa.me/91${CLIENT_INFO.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 border border-emerald-200/80 border-t-4 border-t-brand-orchard shadow-md hover:shadow-xl transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#1E8E4E] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-orchard">
                {t('WhatsApp Mandi Desk', 'WhatsApp संपर्क')}
              </p>
              <p className="font-display font-bold text-xl text-brand-ink">
                {t('Chat for Daily Rates', 'दररोजच्या भावासाठी चॅट')}
              </p>
              <p className="text-xs text-stone-600">
                {t('Instant crate & rate inquiry', 'क्रेट व बाजारभाव माहिती')}
              </p>
            </div>
          </a>

          <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 border border-amber-200/80 border-t-4 border-t-brand-gold shadow-md flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-gold text-brand-ink flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {t('Mandi Location', 'कार्यालय पत्ता')}
              </p>
              <p className="font-display font-bold text-lg text-brand-ink leading-snug">
                {t('Nimgaon Ketki, Indapur', 'निमगाव केतकी, इंदापूर')}
              </p>
              <p className="text-xs text-stone-600">
                {t('Dist. Pune - 413 120', 'जि. पुणे - ४१३ १२०')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Official Client Contact Info + Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 border-t-4 border-t-brand-orchard shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                  {t('Official Office Details', 'अधिकृत कार्यालय माहिती')}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-brand-orchard/10 text-brand-orchard text-[11px] font-bold">
                  {t('Open All Days', 'दररोज सुरू')}
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl text-brand-ink mb-1">
                {t(CLIENT_INFO.businessName, CLIENT_INFO.businessNameMr)}
              </h2>
              <p className="text-sm font-semibold text-brand-orchard mb-6">
                {t(CLIENT_INFO.tagline, CLIENT_INFO.taglineMr)}
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-brand-cream/70">
                  <div className="w-10 h-10 rounded-xl bg-brand-crimson text-white flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      {t('Proprietors', 'प्रोप्रायटर')}
                    </p>
                    <p className="font-semibold text-brand-ink">
                      {t(CLIENT_INFO.proprietors[0].name, CLIENT_INFO.proprietors[0].nameMr)}
                    </p>
                    <p className="text-sm text-stone-600">
                      {t(CLIENT_INFO.proprietors[1].name, CLIENT_INFO.proprietors[1].nameMr)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-brand-cream/70">
                  <div className="w-10 h-10 rounded-xl bg-brand-orchard text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      {t('Address', 'पत्ता')}
                    </p>
                    <p className="text-sm text-stone-700 leading-relaxed font-medium">
                      {t(CLIENT_INFO.address.line1, CLIENT_INFO.address.line1Mr)}
                      <br />
                      {t(CLIENT_INFO.address.line2, CLIENT_INFO.address.line2Mr)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-brand-cream/70">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold text-brand-ink flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      {t('Mandi Hours', 'कामकाजाची वेळ')}
                    </p>
                    <p className="text-sm text-stone-700 font-medium">
                      {t(CLIENT_INFO.hours, CLIENT_INFO.hoursMr)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Location Map */}
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex-1 flex flex-col min-h-[260px]">
              <iframe
                title="MFC Fruit Pvt. Ltd. Location — Nimgaon Ketki, Indapur"
                src="https://www.google.com/maps?q=Nimgaon+Ketki,+Indapur,+Pune,+Maharashtra+413120&output=embed"
                className="w-full flex-1 min-h-[210px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Nimgaon+Ketki+Indapur+Pune+413120"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-brand-sand/60 hover:bg-brand-sand text-xs font-bold text-brand-ink flex items-center justify-between transition-colors"
              >
                <span>{t('Open Location in Google Maps', 'Google Maps वर लोकेशन पहा')}</span>
                <ExternalLink className="w-4 h-4 text-brand-crimson" />
              </a>
            </div>
          </div>

          {/* Right: Inquiry Form with Direct WhatsApp Redirect */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200/80 border-t-4 border-t-brand-crimson shadow-sm h-full flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson block mb-2">
                {t('Fast Response Desk', 'त्वरित प्रतिसाद')}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mb-2">
                {t('Send a Supply or Buyer Inquiry', 'शेतमाल पुरवठा किंवा खरेदी चौकशी पाठवा')}
              </h2>
              <p className="text-sm text-stone-600 mb-8">
                {t(
                  'Whether you are a farmer planning your next harvest or a wholesale buyer looking for graded fruit crates, submit your details to send directly on WhatsApp.',
                  'तुम्ही शेतकरी असाल किंवा होलसेल खरेदीदार, खालील माहिती भरून सबमिट करा — तुमचा मेसेज थेट WhatsApp वर पाठवला जाईल.'
                )}
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-brand-orchard/10 border border-brand-orchard/30 text-center">
                  <CheckCircle2 className="w-12 h-12 text-brand-orchard mx-auto mb-3" />
                  <h3 className="font-display font-bold text-xl text-brand-ink mb-2">
                    {t(`Thank You, ${form.name}!`, `धन्यवाद, ${form.name}!`)}
                  </h3>
                  <p className="text-sm text-stone-700 mb-6">
                    {t(
                      `Your inquiry for ${form.fruit} is ready to send on WhatsApp to Prop. Prakash Hegade.`,
                      `${form.fruit} साठीची तुमची चौकशी प्रोप्रा. प्रकाश हेगडे यांच्या WhatsApp वर पाठवण्यासाठी तयार आहे.`
                    )}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E8E4E] hover:bg-[#16733E] text-white text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t('Open WhatsApp', 'WhatsApp उघडा')}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          role: 'Farmer / Grower',
                          fruit: 'Bhagwa Pomegranate',
                          message: '',
                        });
                      }}
                      className="px-5 py-3 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white text-sm font-semibold transition-colors"
                    >
                      {t('Send Another Inquiry', 'नवीन चौकशी पाठवा')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t('Your Full Name *', 'तुमचे पूर्ण नाव *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t('e.g., Ramesh Pawar', 'उदा. रमेश पवार')}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-brand-cream/40 focus:bg-white focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/20 outline-none text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t('Mobile Number *', 'मोबाईल नंबर *')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-brand-cream/40 focus:bg-white focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/20 outline-none text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t('I Am A', 'तुमची भूमिका')}
                      </label>
                      <select
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-brand-cream/40 focus:bg-white focus:border-brand-crimson outline-none text-sm transition-colors"
                      >
                        <option value="Farmer / Grower">{t('Farmer / Grower', 'शेतकरी / उत्पादक')}</option>
                        <option value="Wholesale Buyer / Trader">{t('Wholesale Buyer / Trader', 'होलसेल खरेदीदार / व्यापारी')}</option>
                        <option value="Transport / Logistics Partner">{t('Transport / Logistics Partner', 'वाहतूक पार्टनर')}</option>
                        <option value="Export Aggregator">{t('Export Aggregator', 'एक्सपोर्ट एजंट')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t('Primary Fruit', 'प्रमुख फळ')}
                      </label>
                      <select
                        value={form.fruit}
                        onChange={(e) => setForm({ ...form, fruit: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-brand-cream/40 focus:bg-white focus:border-brand-crimson outline-none text-sm transition-colors"
                      >
                        <option value="Bhagwa Pomegranate">{t('Bhagwa Pomegranate', 'भगवा डाळिंब')}</option>
                        <option value="Kesar / Alphonso Mango">{t('Kesar / Alphonso Mango', 'केशर / हापूस आंबा')}</option>
                        <option value="Taiwan Pink Guava">{t('Taiwan Pink Guava', 'तैवान पिंक पेरू')}</option>
                        <option value="Seedless Grapes">{t('Seedless Grapes', 'द्राक्षे')}</option>
                        <option value="Balanagar Custard Apple">{t('Balanagar Custard Apple', 'सीताफळ')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                      {t('Message / Estimated Quantity (Crates or Tons)', 'संदेश / अंदाजे प्रमाण (क्रेट किंवा टन)')}
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t(
                        'Share your village/city, estimated harvest date, or required crate volume...',
                        'तुमचे गाव/शहर, काढणीची तारीख किंवा क्रेटची संख्या लिहा...'
                      )}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-brand-cream/40 focus:bg-white focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/20 outline-none text-sm transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-crimson to-brand-ruby hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-brand-crimson/25 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    {t('Send Inquiry on WhatsApp', 'WhatsApp वर चौकशी पाठवा')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
