import { CalendarCheck, MapPin, MessageCircle, Sparkles, UtensilsCrossed } from 'lucide-react';
import { COPY, type Lang } from '../data/translations';

interface MobileDockProps {
  lang: Lang;
  onReserveClick: () => void;
}

export function MobileDock({ lang, onReserveClick }: MobileDockProps) {
  const t = COPY[lang];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={lang === 'ar' ? 'شريط التنقل السريع' : 'Mobile quick navigation'}
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-base-100/95 backdrop-blur-xl border-t border-base-300 shadow-[0_-8px_24px_-6px_rgba(6,32,16,0.1)]"
    >
      <div className="h-14 max-w-md mx-auto px-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollTo('culinary')}
          className="flex-1 flex flex-col items-center justify-center h-full text-[#424843] hover:text-primary gap-0.5"
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileDock.menu}</span>
        </button>

        <button
          type="button"
          onClick={() => scrollTo('location')}
          className="flex-1 flex flex-col items-center justify-center h-full text-[#424843] hover:text-primary gap-0.5"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileDock.location}</span>
        </button>

        <div className="relative -top-3 flex-1 flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={onReserveClick}
            aria-label={t.nav.reserveCta}
            className="w-11 h-11 rounded-full bg-secondary text-white shadow-[0_10px_20px_-4px_rgba(153,70,28,0.45)] flex items-center justify-center active:scale-95 transition-transform"
          >
            <CalendarCheck className="w-5 h-5" />
          </button>
          <span className="text-[10px] font-bold text-secondary leading-none mt-0.5 whitespace-nowrap">
            {t.mobileDock.reserve}
          </span>
        </div>

        <a
          href="https://wa.me/962791234567"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex flex-col items-center justify-center h-full text-[#424843] hover:text-primary gap-0.5"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileDock.whatsapp}</span>
        </a>

        <button
          type="button"
          onClick={() => scrollTo('events')}
          className="flex-1 flex flex-col items-center justify-center h-full text-[#424843] hover:text-primary gap-0.5"
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileDock.events}</span>
        </button>
      </div>
    </nav>
  );
}
