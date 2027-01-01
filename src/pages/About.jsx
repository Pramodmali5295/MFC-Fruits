import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  HeartHandshake,
  Phone,
  Sprout,
  ArrowRight,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { CLIENT_INFO, STATS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const ref = useRef(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        scrollTrigger: { trigger: '.about-section', start: 'top 95%', once: true },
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

  const regionalAdvantages =
    lang === 'mr'
      ? [
          'मृग, हस्त आणि आंबे अशा तिन्ही बहारामध्ये भगवा डाळिंबाचे विक्रमी उत्पादन',
          'पुणे, मुंबई, सोलापूर आणि बेंगळुरू महामार्गाशी थेट आणि जलद जोडणी',
          'इंदापूर, बारामती आणि आसपासच्या ४५०+ बागायतदारांचे मजबूत नेटवर्क',
          'हवेशीर क्रेट पुरवठा, अचूक वजनकाटा आणि वेळेत बँक पेमेंट सुविधा',
        ]
      : [
          'Year-round Bhagwa Pomegranate supply across Mrig, Hasta & Ambe Bahar',
          'Fast highway connectivity to Pune, Mumbai, Solapur & Bengaluru markets',
          'Strong network of 450+ dedicated growers across Indapur & Baramati',
          'Ventilated crate supply, digital weighment & prompt farmer settlements',
        ];

  return (
    <div ref={ref} className="bg-gradient-to-b from-brand-cream via-rose-50/25 to-brand-cream">
      <PageHeader
        badge={t('Our Heritage & Leadership', 'आमची ओळख व नेतृत्व')}
        title={t(`About ${CLIENT_INFO.businessName}`, `${CLIENT_INFO.businessNameMr} विषयी`)}
        subtitle={t(
          'Built on generational trust with farmers in Nimgaon Ketki, Indapur — delivering fair market returns and farm-fresh produce across India.',
          'निमगाव केतकी, इंदापूर येथील शेतकऱ्यांच्या पिढ्यानपिढ्यांच्या विश्वासावर उभी असलेली संस्था — योग्य बाजारभाव आणि ताज्या फळांचा देशभर पुरवठा.'
        )}
        bgImage="/images/about-dispatch.jpg"
      />

      {/* Quick Stats Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => {
            const borders = [
              'border-t-brand-crimson from-rose-50 to-white',
              'border-t-brand-orchard from-emerald-50 to-white',
              'border-t-brand-gold from-amber-50 to-white',
              'border-t-brand-ruby from-red-50 to-white',
            ];
            return (
              <div
                key={stat.label}
                className={`text-center bg-gradient-to-br ${borders[idx % 4]} rounded-2xl p-5 sm:p-6 border border-stone-200/80 border-t-4 shadow-md`}
              >
                <p className="font-display font-bold text-2xl sm:text-3xl text-brand-crimson">
                  {stat.value}
                </p>
                <p className="font-bold text-brand-ink text-xs sm:text-sm mt-1">
                  {t(stat.label, stat.labelMr)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Story & Proprietors Section */}
      <section className="about-section py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 about-reveal">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson block mb-2">
              {t('Who We Are', 'आमची ओळख')}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mb-5 leading-tight">
              {t(
                'A Trusted Fruit Commission Agent in the Heart of Pune’s Pomegranate Belt',
                'पुणे जिल्ह्यातील डाळिंब पट्ट्यातील विश्वासार्ह फ्रूट कमिशन एजंट'
              )}
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              {t(
                `Headquartered at ${CLIENT_INFO.address.full}, ${CLIENT_INFO.businessName} has established itself as a dependable bridge between hardworking horticulturists and major wholesale fruit buyers across Maharashtra and India.`,
                `${CLIENT_INFO.address.fullMr} येथे स्थित ${CLIENT_INFO.businessNameMr} ही संस्था कष्टाळू बागायतदार शेतकरी आणि महाराष्ट्र व देशभरातील प्रमुख होलसेल फळ व्यापारी यांच्यातील एक विश्वासार्ह दुवा म्हणून ओळखली जाते.`
              )}
            </p>
            <p className="text-stone-600 leading-relaxed mb-6">
              {t(
                `Under the guidance of ${CLIENT_INFO.proprietors[1].name} and active leadership of ${CLIENT_INFO.proprietors[0].name}, our agency specializes in Bhagwa Pomegranates, Watermelon, Apple Bor, G9 Bananas, Papaya, Dragon Fruit, Muskmelon, Mosambi, Nagpur Oranges, Kesar & Alphonso Mangoes, Guavas, Grapes, Custard Apples, Chikoo, Purandar Figs, and Strawberries—ensuring every crate is graded fairly and dispatched on schedule.`,
                `श्री. मारुती हेगडे यांच्या मार्गदर्शनाखाली आणि प्रकाश हेगडे यांच्या सक्रिय नेतृत्वाखाली आमची एजन्सी भगवा डाळिंब, कलिंगड, अ‍ॅपल बोर, केळी, पपई, ड्रॅगन फ्रूट, खरबूज, मोसंबी, नागपुरी संत्री, केशर व हापूस आंबा, पेरू, द्राक्षे, सीताफळ, चिकू, पुरंदर अंजीर आणि स्ट्रॉबेरी यांच्या अचूक ग्रेडिंग व वेळेवर रवानगीसाठी कार्यरत आहे.`
              )}
            </p>

            <div className="p-6 rounded-3xl bg-white border border-stone-200/80 border-t-4 border-t-brand-crimson shadow-sm space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-orchard">
                {t('Proprietors & Management', 'प्रोप्रायटर व व्यवस्थापन')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CLIENT_INFO.proprietors.map((prop) => (
                  <div
                    key={prop.name}
                    className="bg-gradient-to-br from-brand-cream to-white p-4 rounded-2xl border border-stone-200/70"
                  >
                    <p className="font-display font-bold text-lg text-brand-ink">
                      {t(prop.name, prop.nameMr)}
                    </p>
                    {(prop.role || prop.roleMr) && (
                      <p className="text-xs text-stone-500 mt-0.5">{t(prop.role, prop.roleMr)}</p>
                    )}
                    {prop.phone && (
                      <a
                        href={`tel:${prop.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-crimson mt-3 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {prop.displayPhone}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 about-reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <img
                src="/images/about-dispatch.jpg"
                alt="Dispatch yard at MFC Fruit Pvt. Ltd."
                className="rounded-3xl h-64 sm:h-72 w-full object-cover shadow-lg col-span-2 border border-stone-200"
              />
              <img
                src="/images/slider-sorting.jpg"
                alt="Fruit sorting and grading"
                className="rounded-3xl h-44 sm:h-52 w-full object-cover shadow-md border border-stone-200"
              />
              <img
                src="/images/fruit-pomegranate.jpg"
                alt="Fresh Bhagwa pomegranates"
                className="rounded-3xl h-44 sm:h-52 w-full object-cover shadow-md border border-stone-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Nimgaon Ketki / Regional Advantage */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-brand-orchard via-brand-orchard to-brand-sage text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
              <MapPin className="w-4 h-4" />
              {t('Our Strategic Location', 'आमचे भौगोलिक महत्त्व')}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
              {t(
                'Why Nimgaon Ketki, Indapur is Maharashtra’s Fruit Hub',
                'निमगाव केतकी, इंदापूर हे फळ व्यापाराचे प्रमुख केंद्र का आहे?'
              )}
            </h2>
            <p className="text-stone-200 text-sm sm:text-base leading-relaxed mb-6">
              {t(
                'The Indapur taluka in Pune district is renowned across India for producing high-Brix, deep ruby-red Bhagwa pomegranates and premium guavas. Operating right at the source allows us to inspect orchards firsthand and dispatch fresher produce faster.',
                'पुणे जिल्ह्यातील इंदापूर तालुका हा उच्च गोडव्याच्या आणि गडद लाल रंगाच्या भगवा डाळिंबासाठी व पेरूसाठी देशभर प्रसिद्ध आहे. थेट उत्पादक भागात कार्यरत असल्यामुळे आम्ही बागेची प्रत्यक्ष पाहणी करून ताजा माल जलद गतीने रवाना करतो.'
              )}
            </p>
            <ul className="space-y-3">
              {regionalAdvantages.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/95">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: t('Direct Orchard Inspection', 'थेट बाग पाहणी'),
                desc: t(
                  'Quality checks right at harvest time before crate packing.',
                  'क्रेट पॅकिंगपूर्वी बागेतच गुणवत्तेची खात्रीशीर तपासणी.'
                ),
              },
              {
                icon: Truck,
                title: t('Same-Day Loading', 'त्याच दिवशी लोडिंग'),
                desc: t(
                  'Dedicated tempo & truck dispatch for metro APMC mandis.',
                  'प्रमुख APMC मंडीसाठी नियमित टेम्पो व ट्रक वाहतूक.'
                ),
              },
              {
                icon: HeartHandshake,
                title: t('Open-Book Accounting', 'पारदर्शक हिशोब'),
                desc: t(
                  'Clear crate weight and rate records with zero hidden fees.',
                  'क्रेट वजन व बाजारभावाचा स्पष्ट, पारदर्शक हिशोब.'
                ),
              },
              {
                icon: Award,
                title: t('Trusted Since 18+ Years', '१८+ वर्षांचा विश्वास'),
                desc: t(
                  'Serving growers and outstation buyers with consistency.',
                  'शेतकरी आणि बाहेरगावच्या व्यापाऱ्यांची अखंड सेवा.'
                ),
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold text-brand-ink flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-1.5">{title}</h3>
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-3xl text-brand-ink mb-3">
              {t('Our Guiding Principles', 'आमची कार्यतत्त्वे')}
            </h2>
            <p className="text-stone-600">
              {t(
                'Every transaction at MFC Fruit Pvt. Ltd. is built on integrity, speed, and respect for the grower.',
                'एमएफसी फ्रूट प्रा. लि. मधील प्रत्येक व्यवहार प्रामाणिकपणा, वेग आणि शेतकऱ्यांच्या सन्मानावर आधारित आहे.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: HeartHandshake,
                cardBg: 'from-rose-50/70 to-white border-rose-200/70 border-t-brand-crimson',
                iconBg: 'bg-brand-crimson',
                title: t('Farmer-First Transparency', 'शेतकरी-केंद्रित पारदर्शकता'),
                desc: t(
                  'Open-book commission rates, accurate electronic weighment, and zero hidden deductions so farmers receive every rupee they earn.',
                  'खुली कमिशन रचना, अचूक इलेक्ट्रॉनिक वजनकाटा आणि कोणतीही छुपी कपात नाही — जेणेकरून शेतकऱ्यांना त्यांच्या कष्टाचा पूर्ण मोबदला मिळेल.'
                ),
              },
              {
                icon: Award,
                cardBg: 'from-emerald-50/70 to-white border-emerald-200/70 border-t-brand-orchard',
                iconBg: 'bg-brand-orchard',
                title: t('Consistent Grade Quality', 'एकसमान ग्रेडिंग गुणवत्ता'),
                desc: t(
                  'Strict size, color, and freshness sorting so wholesale buyers across metro cities receive reliable crates every single time.',
                  'आकार, रंग आणि ताजेपणाची काटेकोर तपासणी जेणेकरून मोठ्या शहरांतील व्यापाऱ्यांना नेहमी दर्जेदार क्रेट मिळतील.'
                ),
              },
              {
                icon: Sprout,
                cardBg: 'from-amber-50/70 to-white border-amber-200/70 border-t-brand-gold',
                iconBg: 'bg-brand-gold text-brand-ink',
                title: t('Long-Term Relationships', 'दीर्घकालीन विश्वासार्ह नाते'),
                desc: t(
                  'Generations of growers in Indapur and Baramati trust us season after season for crate supply, market guidance, and prompt payouts.',
                  'क्रेट पुरवठा, बाजारभाव मार्गदर्शन आणि वेळेत पेमेंटसाठी इंदापूर व बारामतीतील शेतकरी पिढ्यानपिढ्या आमच्यावर विश्वास ठेवतात.'
                ),
              },
            ].map(({ icon: Icon, cardBg, iconBg, title, desc }) => (
              <div key={title} className={`p-7 rounded-2xl bg-gradient-to-br ${cardBg} border border-t-4 shadow-sm`}>
                <div className={`w-12 h-12 rounded-xl ${iconBg} text-white flex items-center justify-center mb-5`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-ink mb-2">{title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center flex flex-wrap justify-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-crimson hover:bg-brand-ruby text-white font-semibold text-sm transition-colors shadow-md"
            >
              {t('Explore Our Services', 'आमच्या सेवा पहा')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-stone-300 hover:border-brand-crimson text-brand-ink hover:text-brand-crimson font-semibold text-sm transition-colors"
            >
              {t('Contact Our Desk', 'संपर्क साधा')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
