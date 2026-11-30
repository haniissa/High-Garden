import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from './api/client';
import { AccoladesSection } from './components/AccoladesSection';
import { BookingModal } from './components/BookingModal';
import { CulinarySection } from './components/CulinarySection';
import { EventInquiryModal } from './components/EventInquiryModal';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { FullMenuModal } from './components/FullMenuModal';
import { Header } from './components/Header';
import { HeroSection, type BookingDraft } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MobileDock } from './components/MobileDock';
import { PrivateEventsSection } from './components/PrivateEventsSection';
import { ReservationsDrawer } from './components/ReservationsDrawer';
import {
  EVENT_PACKAGES,
  MENU_ITEMS,
  type Lang,
  type MenuCategoryId,
  type MenuItem,
} from './data/translations';
import type { AvailabilityResult, ReservationRecord } from './lib/bookingLogic';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeSection, setActiveSection] = useState('experience');

  // Booking draft state
  const [draft, setDraft] = useState<BookingDraft>({
    date: 'today',
    customDate: '',
    timeSlot: '8:30 PM',
    guests: '2',
    zone: 'skyline',
  });

  // Live Hono API state
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);

  const [activeMenuCat, setActiveMenuCat] = useState<MenuCategoryId>('breakfast');
  const [categoryItems, setCategoryItems] = useState<MenuItem[]>(
    MENU_ITEMS.filter((i) => i.category === 'breakfast')
  );
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>(
    MENU_ITEMS.filter((i) => i.featured)
  );
  const [loadingMenu, setLoadingMenu] = useState(false);

  // Modals & Drawers
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [selectedEventPkg, setSelectedEventPkg] = useState<string>(EVENT_PACKAGES[0].id);

  // Sync HTML dir & lang attributes for seamless LTR/RTL switching
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Track visible section on scroll
  useEffect(() => {
    const ids = ['experience', 'culinary', 'events', 'reviews', 'location'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Load existing reservations on mount
  const fetchReservations = useCallback(async () => {
    const res = await apiRequest<{ reservations: ReservationRecord[] }>('/api/reservations');
    if (res.ok && Array.isArray(res.data.reservations)) {
      setReservations(res.data.reservations);
    }
  }, []);

  useEffect(() => {
    void fetchReservations();
  }, [fetchReservations]);

  // Fetch live availability from Hono API whenever draft slot changes
  const fetchAvailability = useCallback(async () => {
    setLoadingAvailability(true);
    try {
      const query = new URLSearchParams({
        date: draft.date,
        timeSlot: draft.timeSlot,
        zone: draft.zone,
      });
      const res = await apiRequest<AvailabilityResult>(`/api/availability?${query.toString()}`);
      if (res.ok) {
        setAvailability(res.data);
      }
    } finally {
      setLoadingAvailability(false);
    }
  }, [draft.date, draft.timeSlot, draft.zone]);

  useEffect(() => {
    void fetchAvailability();
  }, [fetchAvailability]);

  // Fetch menu category from Hono API
  useEffect(() => {
    let active = true;
    setLoadingMenu(true);
    apiRequest<{ items: MenuItem[]; featured: MenuItem[] }>(
      `/api/menu?category=${encodeURIComponent(activeMenuCat)}`
    )
      .then((res) => {
        if (!active || !res.ok) return;
        setCategoryItems(res.data.items);
        if (res.data.featured?.length) {
          setFeaturedItems(res.data.featured);
        }
      })
      .finally(() => {
        if (active) setLoadingMenu(false);
      });

    return () => {
      active = false;
    };
  }, [activeMenuCat]);

  const handleChangeDraft = (patch: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const handleScrollToBooking = (preferredTimeSlot?: string) => {
    if (preferredTimeSlot) {
      setDraft((prev) => ({ ...prev, timeSlot: preferredTimeSlot }));
    }
    const el = document.getElementById('hero-booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleBookingSuccess = (record: ReservationRecord, nextAvailability: AvailabilityResult) => {
    setReservations((prev) => [record, ...prev]);
    setAvailability(nextAvailability);
  };

  const handleCancelReservation = async (id: string) => {
    const res = await apiRequest<{ deleted?: boolean }>(`/api/reservations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setReservations((prev) => prev.filter((item) => item.id !== id));
      void fetchAvailability();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        activeSection={activeSection}
        bookingsCount={reservations.length}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onReserveClick={() => setBookingModalOpen(true)}
      />

      <main className="flex-1 w-full">
        <HeroSection
          lang={lang}
          draft={draft}
          onChangeDraft={handleChangeDraft}
          availability={availability}
          loadingAvailability={loadingAvailability}
          onOpenBookingModal={() => setBookingModalOpen(true)}
          onScrollToMenu={() => {
            const el = document.getElementById('culinary');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <ExperienceSection lang={lang} />

        <CulinarySection
          lang={lang}
          activeCategory={activeMenuCat}
          onSelectCategory={setActiveMenuCat}
          categoryItems={categoryItems}
          featuredItems={featuredItems}
          loadingMenu={loadingMenu}
          onOpenFullMenu={() => setFullMenuOpen(true)}
          onBookForSlot={(slot) => {
            setDraft((prev) => ({ ...prev, timeSlot: slot }));
            setBookingModalOpen(true);
          }}
        />

        <AccoladesSection lang={lang} />

        <PrivateEventsSection
          lang={lang}
          onSelectPackage={(pkgId) => {
            setSelectedEventPkg(pkgId);
            setEventModalOpen(true);
          }}
        />

        <LocationSection
          lang={lang}
          onReserveClick={() => handleScrollToBooking()}
        />
      </main>

      <Footer lang={lang} />

      <MobileDock lang={lang} onReserveClick={() => setBookingModalOpen(true)} />

      {/* Interactive DaisyUI Modals & Drawers */}
      <BookingModal
        open={bookingModalOpen}
        lang={lang}
        draft={draft}
        onClose={() => setBookingModalOpen(false)}
        onSuccess={handleBookingSuccess}
        onViewBookings={() => setBookingsDrawerOpen(true)}
      />

      <ReservationsDrawer
        open={bookingsDrawerOpen}
        lang={lang}
        reservations={reservations}
        onClose={() => setBookingsDrawerOpen(false)}
        onCancelReservation={handleCancelReservation}
        onNewReservation={() => setBookingModalOpen(true)}
      />

      <FullMenuModal
        open={fullMenuOpen}
        lang={lang}
        onClose={() => setFullMenuOpen(false)}
        onBookTable={() => setBookingModalOpen(true)}
      />

      <EventInquiryModal
        open={eventModalOpen}
        lang={lang}
        initialPackageId={selectedEventPkg}
        onClose={() => setEventModalOpen(false)}
      />
    </div>
  );
}
