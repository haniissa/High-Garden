import { MENU_ITEMS, type Lang, type MenuCategoryId, type MenuItem, type SeatingZoneId } from '../data/translations';

export interface ReservationInput {
  date: string;
  customDate?: string;
  timeSlot: string;
  guests: string;
  zone: SeatingZoneId;
  fullName: string;
  phone: string;
  notes?: string;
}

export interface ReservationRecord extends ReservationInput {
  id: string;
  confirmationCode: string;
  status: 'confirmed';
  createdAt: string;
}

export interface EventInquiryInput {
  packageId: string;
  fullName: string;
  phone: string;
  guestsCount: number;
  preferredDate: string;
  notes?: string;
}

export interface EventInquiryRecord extends EventInquiryInput {
  id: string;
  referenceCode: string;
  createdAt: string;
}

export interface AvailabilityResult {
  date: string;
  timeSlot: string;
  zone: SeatingZoneId;
  remainingTables: number;
  status: 'available' | 'limited' | 'waitlist';
  recentBookingsCount: number;
}

const ZONE_CAPACITY: Record<SeatingZoneId, number> = {
  skyline: 6,
  canopy: 8,
  indoor: 10,
  vip: 4,
};

const SLOT_BASE_DEMAND: Record<string, number> = {
  '10:00 AM': 2,
  '12:30 PM': 2,
  '6:00 PM': 4,
  '8:30 PM': 3,
  '10:00 PM': 2,
};

export function formatPrice(amountJod: number, lang: Lang): string {
  const formatted = amountJod.toFixed(2);
  return lang === 'ar' ? `${formatted} د.أ` : `${formatted} JOD`;
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?\d{8,15}$/.test(cleaned);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateReservationInput(
  input: Partial<ReservationInput>
): { valid: true } | { valid: false; field: string; code: string } {
  const fullName = (input.fullName ?? '').trim();
  if (fullName.length < 2) {
    return { valid: false, field: 'fullName', code: 'nameRequired' };
  }
  const phone = (input.phone ?? '').trim();
  if (!validatePhone(phone)) {
    return { valid: false, field: 'phone', code: 'phoneRequired' };
  }
  if (!input.date || !input.timeSlot || !input.guests || !input.zone) {
    return { valid: false, field: 'slot', code: 'slotRequired' };
  }
  if (input.date === 'custom' && !(input.customDate ?? '').trim()) {
    return { valid: false, field: 'customDate', code: 'dateRequired' };
  }
  return { valid: true };
}

export function validateEventInquiryInput(
  input: Partial<EventInquiryInput>
): { valid: true } | { valid: false; field: string; code: string } {
  if ((input.fullName ?? '').trim().length < 2) {
    return { valid: false, field: 'fullName', code: 'nameRequired' };
  }
  if (!validatePhone((input.phone ?? '').trim())) {
    return { valid: false, field: 'phone', code: 'phoneRequired' };
  }
  const guests = Number(input.guestsCount);
  if (!Number.isFinite(guests) || guests < 2 || guests > 220) {
    return { valid: false, field: 'guestsCount', code: 'guestsInvalid' };
  }
  if (!(input.packageId ?? '').trim()) {
    return { valid: false, field: 'packageId', code: 'packageRequired' };
  }
  return { valid: true };
}

export function generateCode(prefix: string, seedNumber?: number): string {
  const num =
    typeof seedNumber === 'number'
      ? Math.abs(seedNumber) % 9000 + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

export function computeAvailability(
  params: { date: string; timeSlot: string; zone: SeatingZoneId },
  existingReservations: ReservationRecord[]
): AvailabilityResult {
  const capacity = ZONE_CAPACITY[params.zone] ?? 6;
  const baseDemand = SLOT_BASE_DEMAND[params.timeSlot] ?? 2;
  const dateBump = params.date === 'today' || params.date === 'saturday' ? 1 : 0;

  const matchingBooked = existingReservations.filter(
    (r) =>
      r.date === params.date &&
      r.timeSlot === params.timeSlot &&
      r.zone === params.zone
  ).length;

  const remainingTables = Math.max(0, capacity - baseDemand - dateBump - matchingBooked);
  const status: AvailabilityResult['status'] =
    remainingTables === 0 ? 'waitlist' : remainingTables <= 2 ? 'limited' : 'available';

  return {
    date: params.date,
    timeSlot: params.timeSlot,
    zone: params.zone,
    remainingTables,
    status,
    recentBookingsCount: 4 + existingReservations.length,
  };
}

export function filterMenuItems(
  category?: MenuCategoryId | 'all',
  query?: string
): MenuItem[] {
  let items = MENU_ITEMS;
  if (category && category !== 'all') {
    items = items.filter((item) => item.category === category);
  }
  const q = (query ?? '').trim().toLowerCase();
  if (q) {
    items = items.filter(
      (item) =>
        item.name.en.toLowerCase().includes(q) ||
        item.name.ar.includes(q) ||
        item.description.en.toLowerCase().includes(q) ||
        item.description.ar.includes(q)
    );
  }
  return items;
}
