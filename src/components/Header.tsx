import { useState } from 'react';
import { CalendarCheck, Globe, Menu, Phone, X } from 'lucide-react';
import { COPY, type Lang } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  activeSection: string;
  bookingsCount: number;
  onOpenBookings: () => void;
  onReserveClick: () => void;
}

export function Header({
  lang,
  onToggleLang,
  activeSection,
  bookingsCount,
  onOpenBookings,
  onReserveClick,
}: HeaderProps) {
  const t = COPY[lang];
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { id: 'experience', label: t.nav.experience },
    { id: 'culinary', label: t.nav.culinary },
    { id: 'events', label: t.nav.events },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'location', label: t.nav.location },
  ];

  const handleLinkClick = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-base-100/90 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(6,32,16,0.08)] border-b border-base-300/70 pt-safe">
        <div className="max-w-7xl mx-auto h-14 lg:h-20 px-4 sm:px-6 flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-2 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={lang === 'ar' ? 'فتح القائمة الرئيسية' : 'Open navigation menu'}
              className="btn btn-ghost btn-square btn-sm lg:hidden text-primary shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
            >
              <BrandLogo className="w-7 h-7 lg:w-9 lg:h-9 shrink-0" />
              <span className="font-editorial text-lg sm:text-xl lg:text-2xl font-semibold text-primary tracking-tight whitespace-nowrap">
                {t.brandName}
              </span>
            </a>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-6"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors border-b-2 ${
                    isActive
                      ? 'text-primary border-secondary font-semibold'
                      : 'text-[#424843] border-transparent hover:text-primary hover:border-base-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
              className="btn btn-ghost btn-sm text-xs font-semibold text-primary hover:bg-base-200 whitespace-nowrap shrink-0 gap-1.5 px-2.5"
            >
              <Globe className="w-4 h-4 text-secondary" />
              <span>{t.nav.langSwitch}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBookings}
              aria-label={t.nav.myBookings}
              className="btn btn-ghost btn-sm text-primary hover:bg-base-200 whitespace-nowrap shrink-0 gap-1.5 relative px-2.5"
            >
              <CalendarCheck className="w-4 h-4 text-primary" />
              <span className="hidden xl:inline text-xs font-semibold">{t.nav.myBookings}</span>
              {bookingsCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[11px] font-bold rounded-full bg-secondary text-secondary-content tabular-nums">
                  {bookingsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onReserveClick}
              className="hidden sm:inline-flex btn btn-secondary btn-sm lg:btn-md font-semibold text-xs lg:text-sm tracking-wide shadow-sm whitespace-nowrap shrink-0 border-none"
            >
              {t.nav.reserveCta}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'القائمة الجانبية' : 'Mobile Navigation'}
        >
          <div
            className="fixed inset-0 bg-primary/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-base-100 h-full shadow-2xl flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-base-300">
                <div className="flex items-center gap-2.5">
                  <BrandLogo className="w-8 h-8" />
                  <div>
                    <p className="font-editorial text-lg font-semibold text-primary leading-none">
                      {t.brandName}
                    </p>
                    <p className="text-[11px] text-secondary font-medium mt-0.5">{t.brandSub}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                  className="btn btn-ghost btn-sm btn-circle"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 mt-5">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-primary text-primary-content'
                        : 'text-base-content hover:bg-base-200'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-5 border-t border-base-300">
              <a
                href="tel:+96265900000"
                className="btn btn-outline btn-primary btn-block btn-sm gap-2"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>+962 6 590 0000</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onReserveClick();
                }}
                className="btn btn-secondary btn-block"
              >
                {t.nav.reserveCta}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
