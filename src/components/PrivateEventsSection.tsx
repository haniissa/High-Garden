import { Building2, Cake, Heart, MessageCircle, Sparkles, Star, UserCheck, UtensilsCrossed } from 'lucide-react';
import { COPY, EVENT_PACKAGES, type EventPackage, type Lang } from '../data/translations';

interface PrivateEventsSectionProps {
  lang: Lang;
  onSelectPackage: (pkgId: string) => void;
}

function PackageIcon({ icon }: { icon: EventPackage['icon'] }) {
  switch (icon) {
    case 'heart':
      return <Heart className="w-5 h-5" />;
    case 'cake':
      return <Cake className="w-5 h-5" />;
    case 'building':
      return <Building2 className="w-5 h-5" />;
    case 'star':
      return <Star className="w-5 h-5" />;
  }
}

export function PrivateEventsSection({ lang, onSelectPackage }: PrivateEventsSectionProps) {
  const t = COPY[lang];
  const featureIcons = [UserCheck, UtensilsCrossed, Sparkles];

  return (
    <section id="events" className="scroll-mt-20 w-full py-16 lg:py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Narrative & Direct Inquiry */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-secondary">{t.events.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] lg:leading-[50px] font-semibold text-primary mt-1 mb-4">
              {t.events.title}
            </h2>
            <p className="text-base sm:text-lg text-[#424843] mb-6 leading-relaxed">
              {t.events.subtitle}
            </p>

            <div className="space-y-4 mb-8">
              {t.events.features.map((feat, idx) => {
                const Icon = featureIcons[idx];
                return (
                  <div key={feat.title} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-base-100 border border-base-300/70 flex items-center justify-center text-secondary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-primary">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-[#424843] mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectPackage(EVENT_PACKAGES[0].id)}
                className="btn btn-primary btn-md font-semibold border-none shadow-sm"
              >
                {t.events.inquireBtn}
              </button>

              <a
                href="https://wa.me/962791234567?text=Hi%20High%20Garden,%20I'd%20like%20to%20inquire%20about%20a%20private%20celebration"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-primary btn-md font-semibold gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>{t.events.whatsappBtn}</span>
              </a>
            </div>
            <p className="text-xs text-[#424843] mt-3">{t.events.responseNote}</p>
          </div>

          {/* 2x2 Clickable Package Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EVENT_PACKAGES.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => onSelectPackage(pkg.id)}
                className="text-start bg-base-100 p-6 rounded-2xl border border-base-300/80 shadow-xs hover:shadow-md hover:border-secondary/60 transition-all flex flex-col justify-between group focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-lg ${pkg.iconBg} ${pkg.iconColor} flex items-center justify-center mb-3.5`}
                  >
                    <PackageIcon icon={pkg.icon} />
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-primary mb-1.5 group-hover:text-secondary transition-colors">
                    {pkg.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#424843] leading-relaxed mb-4">
                    {pkg.description[lang]}
                  </p>
                </div>
                <span className="text-xs font-bold text-secondary">{pkg.priceTag[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
