import { BadgeCheck, Star } from 'lucide-react';
import { IMAGES } from '../data/images';
import { COPY, REVIEWS, type Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface AccoladesSectionProps {
  lang: Lang;
}

export function AccoladesSection({ lang }: AccoladesSectionProps) {
  const t = COPY[lang];

  return (
    <section id="reviews" className="scroll-mt-20 w-full py-16 lg:py-20 bg-base-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* TripAdvisor Deep Forest Green Showcase Banner */}
        <div className="bg-primary text-primary-content rounded-3xl p-6 sm:p-10 lg:p-12 mb-10 shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -end-20 -bottom-20 w-80 h-80 rounded-full bg-secondary/20 blur-2xl pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[#f2be71] text-xs font-bold tracking-wider mb-3">
                <BadgeCheck className="w-4 h-4 shrink-0" />
                <span>{t.accolades.verified}</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] lg:leading-[50px] font-semibold text-white mb-4">
                {t.accolades.title}
              </h2>

              <p className="text-base sm:text-lg text-[#b1ceb5] mb-6 leading-relaxed">
                {t.accolades.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="font-editorial text-4xl sm:text-[44px] leading-none text-[#ffddb1] font-bold tabular-nums">
                    4.8
                  </span>
                  <div className="flex items-center gap-0.5 text-[#f2be71] mt-1.5" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-white/75 mt-1 block">{t.accolades.reviewsCount}</span>
                </div>

                <div className="h-12 w-px bg-white/20 hidden sm:block" aria-hidden="true" />

                <div>
                  <p className="font-editorial text-xl sm:text-2xl text-white font-bold">
                    {t.accolades.rankTitle}
                  </p>
                  <p className="text-sm text-[#b1ceb5]">{t.accolades.rankSub}</p>
                </div>
              </div>
            </div>

            {/* TripAdvisor Travelers' Choice Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm w-full text-center">
                <div className="w-24 h-24 mx-auto mb-3 rounded-xl overflow-hidden bg-base-200 flex items-center justify-center p-2">
                  <SafeImage
                    asset={IMAGES.tripadvisorBadge}
                    lang={lang}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="font-editorial text-2xl text-primary font-bold">{t.accolades.tripTitle}</p>
                <p className="text-xs text-secondary font-bold tracking-widest uppercase mt-1">
                  {t.accolades.tripYear}
                </p>
                <p className="text-xs sm:text-sm text-[#424843] mt-2 leading-relaxed">
                  {t.accolades.tripQuote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Verified Guest Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-base-200 border border-base-300/70 p-6 rounded-2xl flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-500 mb-3" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h3 className="font-editorial text-xl font-bold text-primary mb-2">
                  {review.headline[lang]}
                </h3>
                <p className="text-sm leading-6 text-[#424843]">{review.quote[lang]}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-base-300/70 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${review.avatarTone}`}
                >
                  {review.initials[lang]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-primary truncate">{review.author[lang]}</p>
                  <p className="text-xs text-[#424843] truncate">{review.meta[lang]}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
