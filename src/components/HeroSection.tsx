import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  MessageCircle,
  Sparkles,
  Sun,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { IMAGES } from '../data/images';
import { COPY, type Lang, type SeatingZoneId } from '../data/translations';
import type { AvailabilityResult } from '../lib/bookingLogic';
import { SafeImage } from './SafeImage';

export interface BookingDraft {
  date: string;
  customDate: string;
  timeSlot: string;
  guests: string;
  zone: SeatingZoneId;
}

interface HeroSectionProps {
  lang: Lang;
  draft: BookingDraft;
  onChangeDraft: (patch: Partial<BookingDraft>) => void;
  availability: AvailabilityResult | null;
  loadingAvailability: boolean;
  onOpenBookingModal: () => void;
  onScrollToMenu: () => void;
}

export function HeroSection({
  lang,
  draft,
  onChangeDraft,
  availability,
  loadingAvailability,
  onOpenBookingModal,
  onScrollToMenu,
}: HeroSectionProps) {
  const t = COPY[lang];
  const isRtl = lang === 'ar';

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBookingModal();
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-base-200 pt-20 lg:pt-28 pb-12 lg:pb-20"
    >
      {/* Subtle Ambient Warm Glows matching Stitch design */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -left-28 w-96 h-96 rounded-full bg-[#ffddb1]/30 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -right-28 w-96 h-96 rounded-full bg-[#ffdbcd]/25 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Desktop Social Proof Ribbon */}
        <div className="hidden lg:flex flex-wrap items-center justify-between gap-4 mb-6 text-xs text-[#424843]">
          <div className="inline-flex items-center gap-2 font-semibold text-primary">
            <Award className="w-4 h-4 text-secondary shrink-0" />
            <span>{t.hero.awardRibbon}</span>
          </div>
          <div className="inline-flex items-center gap-2 font-medium text-[#424843]">
            <Clock className="w-4 h-4 text-secondary shrink-0" />
            <span>{t.hero.urgency}</span>
          </div>
        </div>

        {/* MOBILE EDITORIAL HERO CARD (< lg) faithful to Mobile EN/AR Stitch design */}
        <div className="lg:hidden mb-6">
          <div className="relative w-full rounded-2xl overflow-hidden shadow-xl aspect-[4/5] max-h-[500px] bg-base-300">
            <SafeImage
              asset={IMAGES.heroMobile}
              lang={lang}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#062010]/90 via-[#062010]/30 to-transparent" />

            <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs font-semibold">
              <span className="bg-base-100/90 backdrop-blur-md text-primary px-3 py-1 rounded-lg shadow-sm tabular-nums">
                4.8 ★ · 850+
              </span>
              <span className="bg-[#1c3524]/85 text-white backdrop-blur-md px-3 py-1 rounded-lg">
                {lang === 'ar' ? 'جبل عمّان' : 'Jabal Amman'}
              </span>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col gap-2">
              <p className="text-[11px] font-semibold tracking-wider text-[#ffdbcd]">
                {t.hero.kicker}
              </p>
              <h1 className="font-editorial text-3xl font-semibold text-white leading-tight">
                {t.hero.mobileHeadline}
              </h1>
              <p className="text-xs text-[#f6f3ed]/90 line-clamp-2">{t.hero.subhead}</p>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href="#hero-booking-form"
                  className="btn btn-secondary flex-1 btn-sm h-11 font-semibold border-none"
                >
                  {t.nav.reserveCta}
                </a>
                <button
                  type="button"
                  onClick={onScrollToMenu}
                  className="btn bg-base-100/95 text-primary hover:bg-base-100 btn-sm h-11 font-semibold border-none"
                >
                  {t.hero.viewMenuBtn}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile TripAdvisor Compact Banner */}
          <div className="mt-4 bg-[#f0eee8] rounded-xl p-4 flex items-center gap-3.5 border border-base-300/70">
            <div className="w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-white flex items-center justify-center p-1">
              <SafeImage
                asset={IMAGES.tripadvisorBadge}
                lang={lang}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-secondary">{t.accolades.tripYear}</p>
              <p className="font-editorial text-base font-semibold text-primary truncate">
                {t.hero.accoladeSub}
              </p>
              <p className="text-xs text-[#424843] line-clamp-1">{t.accolades.rankSub}</p>
            </div>
          </div>
        </div>

        {/* DESKTOP ASYMMETRIC 12-COL HERO SPLIT (lg+) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch mb-12">
          {/* Narrative Column */}
          <div className="col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold tracking-widest text-secondary mb-2">
              {t.hero.kicker}
            </p>
            <h1
              className={`font-editorial font-medium text-primary tracking-tight mb-4 ${
                isRtl
                  ? 'text-4xl xl:text-[46px] xl:leading-[58px] font-bold'
                  : 'text-5xl xl:text-[56px] xl:leading-[64px]'
              }`}
            >
              {t.hero.headline}
            </h1>
            <p className="text-lg leading-7 text-[#424843] mb-7 max-w-xl">{t.hero.subhead}</p>

            {/* 3 Micro Metric Surfaces */}
            <div className="grid grid-cols-3 gap-3.5">
              {t.hero.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-base-100 p-4 rounded-xl border border-base-300/80 shadow-xs"
                >
                  <span className="block font-editorial text-2xl font-semibold text-primary tabular-nums">
                    {m.value}
                  </span>
                  <span className="text-xs text-[#424843] mt-0.5 block">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="col-span-6 relative flex flex-col">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-base-300 flex-1 min-h-[430px]">
              <SafeImage
                asset={IMAGES.heroTerrace}
                lang={lang}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062010]/85 via-[#062010]/20 to-transparent" />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                <div className="bg-base-100/92 backdrop-blur-md px-3.5 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
                  <Sun className="w-4 h-4 text-secondary shrink-0" />
                  <span className="text-xs font-semibold text-primary">{t.hero.openDaily}</span>
                </div>
                <span className="bg-secondary text-white px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t.hero.mustVisit}
                </span>
              </div>

              <div className="absolute bottom-5 start-5 max-w-[58%] text-white">
                <p className="font-editorial text-2xl font-semibold text-white leading-snug">
                  {t.hero.terraceTitle}
                </p>
                <p className="text-xs text-[#b1ceb5] mt-0.5">{t.hero.terraceSub}</p>
              </div>
            </div>

            {/* Overlapping TripAdvisor Accolade Card (opposite corner from caption — zero overlap) */}
            <div className="absolute -bottom-5 -end-4 flex items-center gap-3 bg-base-100 p-3.5 rounded-xl shadow-xl border border-base-300/70 max-w-[260px]">
              <div className="w-11 h-11 rounded-lg bg-base-300 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary leading-tight">{t.hero.accoladeTitle}</p>
                <p className="text-xs text-[#424843] mt-0.5">{t.hero.accoladeSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* INSTANT ROOFTOP RESERVATION ENGINE (Full-width row below hero split) */}
        <div
          id="hero-booking-form"
          className="scroll-mt-24 w-full bg-base-100 rounded-2xl shadow-[0_20px_45px_-12px_rgba(6,32,16,0.12)] border border-base-300/80 p-5 sm:p-7 lg:p-8 relative z-20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="w-5 h-5 text-secondary shrink-0" />
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-primary">
                  {t.booking.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#424843] mt-0.5">{t.booking.subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2 className="w-4 h-4" />
                {t.booking.instantConfirm}
              </span>
              <span className="inline-flex items-center gap-1.5 text-secondary">
                <Clock className="w-4 h-4" />
                {t.booking.freeCancel}
              </span>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5"
          >
            {/* Date */}
            <div className="bg-base-200 p-3 rounded-xl border border-base-300/60 flex flex-col gap-1">
              <label
                htmlFor="booking-date"
                className="text-[11px] font-semibold text-[#424843] flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-secondary" />
                {t.booking.dateLabel}
              </label>
              <select
                id="booking-date"
                value={draft.date}
                onChange={(e) => onChangeDraft({ date: e.target.value })}
                className="select select-ghost select-sm px-0 text-sm font-semibold text-primary focus:outline-none bg-transparent min-h-0 h-8"
              >
                {t.booking.dates.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {draft.date === 'custom' && (
                <input
                  type="date"
                  aria-label={t.booking.customDateLabel}
                  value={draft.customDate}
                  onChange={(e) => onChangeDraft({ customDate: e.target.value })}
                  className="input input-xs input-bordered mt-1 bg-base-100 text-primary"
                />
              )}
            </div>

            {/* Time Slot */}
            <div className="bg-base-200 p-3 rounded-xl border border-base-300/60 flex flex-col gap-1">
              <label
                htmlFor="booking-time"
                className="text-[11px] font-semibold text-[#424843] flex items-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5 text-secondary" />
                {t.booking.timeLabel}
              </label>
              <select
                id="booking-time"
                value={draft.timeSlot}
                onChange={(e) => onChangeDraft({ timeSlot: e.target.value })}
                className="select select-ghost select-sm px-0 text-sm font-semibold text-primary focus:outline-none bg-transparent min-h-0 h-8"
              >
                {t.booking.times.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Party Size */}
            <div className="bg-base-200 p-3 rounded-xl border border-base-300/60 flex flex-col gap-1">
              <label
                htmlFor="booking-guests"
                className="text-[11px] font-semibold text-[#424843] flex items-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5 text-secondary" />
                {t.booking.guestsLabel}
              </label>
              <select
                id="booking-guests"
                value={draft.guests}
                onChange={(e) => onChangeDraft({ guests: e.target.value })}
                className="select select-ghost select-sm px-0 text-sm font-semibold text-primary focus:outline-none bg-transparent min-h-0 h-8"
              >
                {t.booking.guestOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Seating Zone */}
            <div className="bg-base-200 p-3 rounded-xl border border-base-300/60 flex flex-col gap-1">
              <label
                htmlFor="booking-zone"
                className="text-[11px] font-semibold text-[#424843] flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-secondary" />
                {t.booking.zoneLabel}
              </label>
              <select
                id="booking-zone"
                value={draft.zone}
                onChange={(e) => onChangeDraft({ zone: e.target.value as SeatingZoneId })}
                className="select select-ghost select-sm px-0 text-sm font-semibold text-primary focus:outline-none bg-transparent min-h-0 h-8"
              >
                {t.booking.zones.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit CTA */}
            <div className="flex items-stretch">
              <button
                type="submit"
                className="btn btn-secondary w-full h-auto min-h-[60px] rounded-xl shadow-md flex flex-col items-center justify-center gap-0.5 border-none transition-transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-1.5 font-bold text-sm">
                  <span>{t.booking.ctaTitle}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </span>
                <span className="text-[11px] font-normal opacity-90">{t.booking.ctaSub}</span>
              </button>
            </div>
          </form>

          {/* Interactive Quick Zone Selector Bar (Mobile-first highlight + Desktop convenience) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-base-300/70">
            <div className="flex flex-wrap items-center gap-2">
              {t.booking.zones.map((z) => {
                const active = draft.zone === z.value;
                return (
                  <button
                    key={z.value}
                    type="button"
                    onClick={() => onChangeDraft({ zone: z.value })}
                    className={`btn btn-xs sm:btn-sm rounded-lg font-semibold transition-colors border-none ${
                      active
                        ? 'bg-primary text-primary-content'
                        : 'bg-base-200 text-[#424843] hover:bg-base-300'
                    }`}
                  >
                    {z.short}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#424843]">
              <span className="inline-flex items-center gap-1.5 font-medium tabular-nums" data-testid="availability-status">
                <Flame className="w-4 h-4 text-secondary shrink-0" />
                {loadingAvailability ? (
                  <span>...</span>
                ) : availability ? (
                  <span>
                    {t.booking.availabilityText(availability.remainingTables)} ·{' '}
                    {availability.recentBookingsCount} {t.booking.trendingSuffix}
                  </span>
                ) : (
                  <span>
                    {t.booking.trendingPrefix} 4 {t.booking.trendingSuffix}
                  </span>
                )}
              </span>

              <a
                href="https://wa.me/962791234567"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:text-secondary font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>{t.booking.whatsappPrompt}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
