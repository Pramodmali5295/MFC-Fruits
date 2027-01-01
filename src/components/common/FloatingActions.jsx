import { Phone, MessageCircle } from 'lucide-react';
import { CLIENT_INFO } from '../../data/siteData';

export default function FloatingActions() {
  const telHref = `tel:${CLIENT_INFO.phoneIntl.replace(/\s+/g, '')}`;
  const waHref = `https://wa.me/91${CLIENT_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello ${CLIENT_INFO.businessName}, I would like to enquire about fruit supply / mandi rates.`
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2.5 sm:gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Inquiry"
        className="group flex items-center justify-center gap-2.5 p-3.5 sm:pl-3.5 sm:pr-4 sm:py-3 rounded-full bg-[#1E8E4E] hover:bg-[#16733E] text-white shadow-lg shadow-emerald-900/25 transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-xs font-bold tracking-wide hidden sm:inline">WhatsApp</span>
      </a>

      <a
        href={telHref}
        aria-label={`Call ${CLIENT_INFO.phoneDisplay}`}
        title={`Call ${CLIENT_INFO.phoneDisplay}`}
        className="group flex items-center justify-center gap-2.5 p-3.5 sm:pl-3.5 sm:pr-4 sm:py-3 rounded-full bg-brand-crimson hover:bg-brand-ruby text-white shadow-lg shadow-brand-crimson/30 transition-all hover:scale-105"
      >
        <Phone className="w-5 h-5 shrink-0" />
        <span className="text-xs font-bold tracking-wide hidden sm:inline">Call Desk</span>
      </a>
    </div>
  );
}
