import { BookOpen, ChefHat, Flame, Utensils } from 'lucide-react';
import { IMAGES } from '../data/images';
import { COPY, type Lang, type MenuCategoryId, type MenuItem } from '../data/translations';
import { formatPrice } from '../lib/bookingLogic';
import { SafeImage } from './SafeImage';

interface CulinarySectionProps {
  lang: Lang;
  activeCategory: MenuCategoryId;
  onSelectCategory: (cat: MenuCategoryId) => void;
  categoryItems: MenuItem[];
  featuredItems: MenuItem[];
  loadingMenu: boolean;
  onOpenFullMenu: () => void;
  onBookForSlot: (timeSlot: string) => void;
}

export function CulinarySection({
  lang,
  activeCategory,
  onSelectCategory,
  categoryItems,
  featuredItems,
  loadingMenu,
  onOpenFullMenu,
  onBookForSlot,
}: CulinarySectionProps) {
  const t = COPY[lang];
  const spotlight = t.culinary.spotlights[activeCategory];

  const spotlightImageMap = {
    breakfast: IMAGES.breakfastSpread,
    mezze: IMAGES.crispyBites,
    mains: IMAGES.tenderloin,
    mixology: IMAGES.botanicalElixir,
  };

  const recommendedSlotMap: Record<MenuCategoryId, string> = {
    breakfast: '10:00 AM',
    mezze: '6:00 PM',
    mains: '8:30 PM',
    mixology: '10:00 PM',
  };

  return (
    <section id="culinary" className="scroll-mt-20 w-full py-16 lg:py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading + Category Filter Controls */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold tracking-widest text-secondary">{t.culinary.kicker}</p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] font-semibold text-primary mt-1">
            {t.culinary.title}
          </h2>
          <p className="text-base sm:text-lg text-[#424843] mt-2">{t.culinary.subtitle}</p>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'فئات القائمة' : 'Menu categories'}
            className="flex flex-wrap items-center justify-center gap-2 mt-6"
          >
            {t.culinary.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`btn btn-sm sm:btn-md rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-all border ${
                    active
                      ? 'bg-primary text-primary-content border-primary shadow-sm'
                      : 'bg-base-100 text-base-content border-base-300 hover:bg-base-300'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Category Spotlight Card */}
        <div className="bg-base-100 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-sm border border-base-300/80 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-xl overflow-hidden shadow-md aspect-[4/3] lg:h-[380px] lg:aspect-auto bg-base-300">
                <SafeImage
                  asset={spotlightImageMap[activeCategory]}
                  lang={lang}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:end-4 bg-[#ffddb1] text-[#291800] p-3.5 rounded-xl shadow-md flex items-center gap-3">
                <Flame className="w-5 h-5 text-secondary shrink-0" />
                <div>
                  <p className="text-xs font-bold">{spotlight.badgeTitle}</p>
                  <p className="text-xs opacity-90">{spotlight.badgeHours}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 text-secondary text-xs font-bold mb-1">
                <ChefHat className="w-4 h-4 shrink-0" />
                <span>{spotlight.kicker}</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-primary mb-2.5">
                {spotlight.title}
              </h3>
              <p className="text-sm sm:text-base text-[#424843] mb-5">{spotlight.description}</p>

              {/* Dynamic Menu Items from Hono /api/menu */}
              <div className="space-y-3" data-testid="spotlight-menu-list">
                {loadingMenu ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((n) => (
                      <div key={n} className="skeleton h-16 w-full rounded-lg bg-base-200" />
                    ))}
                  </div>
                ) : (
                  categoryItems.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 bg-base-200 p-3.5 rounded-xl border border-base-300/60"
                    >
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-semibold text-primary">
                          {item.name[lang]}
                        </h4>
                        <p className="text-xs text-[#424843] mt-0.5 line-clamp-2">
                          {item.description[lang]}
                        </p>
                      </div>
                      <span className="font-editorial text-lg sm:text-xl font-bold text-secondary whitespace-nowrap shrink-0 tabular-nums">
                        {formatPrice(item.priceJod, lang)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookForSlot(recommendedSlotMap[activeCategory])}
                  className="btn btn-secondary btn-md font-semibold border-none shadow-sm"
                >
                  {spotlight.cta}
                </button>
                <span className="text-xs text-[#424843]">{spotlight.ctaNote}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Signature Highlight Dishes Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {featuredItems.map((dish) => {
            const imgAsset =
              dish.imageKey && dish.imageKey in IMAGES
                ? IMAGES[dish.imageKey]
                : IMAGES.culinaryArtistry;

            return (
              <article
                key={dish.id}
                className="card bg-base-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-base-300/80"
              >
                <figure className="h-56 w-full overflow-hidden relative bg-base-300">
                  <SafeImage
                    asset={imgAsset}
                    lang={lang}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {dish.badge && (
                    <span className="absolute top-3 end-3 bg-primary text-primary-content text-xs font-semibold px-2.5 py-1 rounded-md">
                      {dish.badge[lang]}
                    </span>
                  )}
                </figure>
                <div className="card-body p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-primary">
                      {dish.name[lang]}
                    </h3>
                    <span className="font-editorial text-xl font-bold text-secondary whitespace-nowrap tabular-nums">
                      {formatPrice(dish.priceJod, lang)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#424843] mb-3 leading-relaxed">
                    {dish.description[lang]}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#281800]">
                    <Utensils className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span>{dish.servingNote[lang]}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Seasonal Offerings Action Banner */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between bg-[#f0eee8] border border-base-300/80 p-6 rounded-2xl gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-content shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-primary">
                {t.culinary.bannerTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#424843] mt-0.5">{t.culinary.bannerSub}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenFullMenu}
              className="btn btn-primary btn-sm sm:btn-md font-semibold border-none"
            >
              {t.culinary.fullMenuBtn}
            </button>
            <button
              type="button"
              onClick={() => onBookForSlot('8:30 PM')}
              className="btn btn-secondary btn-sm sm:btn-md font-semibold border-none"
            >
              {t.culinary.reserveBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
