import { Car, Clock, MessageCircle, Navigation, Phone } from 'lucide-react';
import { IMAGES } from '../data/images';
import { COPY, type Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface LocationSectionProps {
  lang: Lang;
  onReserveClick: () => void;
}

export function LocationSection({ lang, onReserveClick }: LocationSectionProps) {
  const t = COPY[lang];

  return (
    <>
      <section id="location" className="scroll-mt-20 w-full py-16 lg:py-20 bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Location Map Visual Card */}
            <div className="lg:col-span-7">
              <div className="w-full h-80 sm:h-96 rounded-2xl shadow-lg relative overflow-hidden bg-base-300 border border-base-300">
                <SafeImage
                  asset={IMAGES.locationMap}
                  lang={lang}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062010]/40 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 inset-x-4 bg-base-100/95 backdrop-blur-md p-4 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-3 border border-base-300/70">
                  <div>
                    <p className="font-editorial text-xl font-bold text-primary">{t.brandName}</p>
                    <p className="text-xs sm:text-sm text-[#424843]">{t.location.address}</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=High+Garden+Rooftop+Amman"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm font-semibold gap-1.5 border-none"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{t.location.directions}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Practical Location & Valet Details */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-widest text-secondary">{t.location.kicker}</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-primary mt-1 mb-5">
                {t.location.title}
              </h2>

              <div className="space-y-5 mb-7">
                <div className="flex items-start gap-3.5">
                  <Car className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-primary">{t.location.valetTitle}</h3>
                    <p className="text-sm text-[#424843] mt-0.5">{t.location.valetDesc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-primary">{t.location.hoursTitle}</h3>
                    <div className="text-sm text-[#424843] mt-0.5 space-y-0.5">
                      <p className="font-semibold text-base-content">{t.location.hoursLine1}</p>
                      <p>{t.location.hoursLine2}</p>
                      <p>{t.location.hoursLine3}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-primary">{t.location.conciergeTitle}</h3>
                    <p className="text-sm text-[#424843] mt-0.5 tabular-nums" dir="ltr">
                      <a href="tel:+96265900000" className="hover:text-secondary transition-colors">
                        +962 6 590 0000
                      </a>
                      {' · '}
                      <a href="tel:+962791234567" className="hover:text-secondary transition-colors">
                        +962 79 123 4567
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onReserveClick}
                className="btn btn-primary btn-block font-semibold border-none shadow-sm"
              >
                {t.location.reserveToday}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final Terracotta Conversion Bar */}
      <section className="w-full bg-secondary text-secondary-content py-14 lg:py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <p className="text-xs font-semibold tracking-wider text-[#ffdbcd] mb-2">
            {t.finalCta.kicker}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] lg:leading-[50px] font-bold text-white mb-3 max-w-3xl mx-auto">
            {t.finalCta.title}
          </h2>
          <p className="text-base sm:text-lg text-[#ffdbcd] max-w-2xl mx-auto mb-8">
            {t.finalCta.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onReserveClick}
              className="btn bg-base-100 hover:bg-base-200 text-primary border-none font-bold px-7 shadow-md"
            >
              {t.finalCta.primaryBtn}
            </button>
            <a
              href="https://wa.me/962791234567"
              target="_blank"
              rel="noreferrer"
              className="btn bg-[#281800] hover:bg-black text-white border-none font-semibold px-7 shadow-md gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.finalCta.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
