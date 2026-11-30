import { Hono } from 'hono';
import { MENU_ITEMS, REVIEWS, EVENT_PACKAGES, type MenuCategoryId, type SeatingZoneId } from '../data/translations';
import {
  computeAvailability,
  filterMenuItems,
  generateCode,
  validateEmail,
  validateEventInquiryInput,
  validateReservationInput,
  type EventInquiryRecord,
  type ReservationInput,
  type ReservationRecord,
} from '../lib/bookingLogic';

export interface ApiStorage {
  getReservations(): ReservationRecord[];
  saveReservation(record: ReservationRecord): void;
  deleteReservation(id: string): boolean;
  saveEventInquiry(record: EventInquiryRecord): void;
  getEventInquiries(): EventInquiryRecord[];
  saveGuestbookEmail(email: string): boolean;
}

export function createMemoryStorage(): ApiStorage {
  const reservations: ReservationRecord[] = [];
  const inquiries: EventInquiryRecord[] = [];
  const emails = new Set<string>();

  return {
    getReservations: () => [...reservations],
    saveReservation: (record) => {
      reservations.unshift(record);
    },
    deleteReservation: (id) => {
      const idx = reservations.findIndex((r) => r.id === id);
      if (idx === -1) return false;
      reservations.splice(idx, 1);
      return true;
    },
    saveEventInquiry: (record) => {
      inquiries.unshift(record);
    },
    getEventInquiries: () => [...inquiries],
    saveGuestbookEmail: (email) => {
      const normalized = email.trim().toLowerCase();
      const existed = emails.has(normalized);
      emails.add(normalized);
      return !existed;
    },
  };
}

export function createApiApp(storage: ApiStorage = createMemoryStorage()) {
  const app = new Hono().basePath('/api');

  app.get('/health', (c) =>
    c.json({
      ok: true,
      service: 'high-garden-rooftop-hono',
      timestamp: new Date().toISOString(),
    })
  );

  app.get('/menu', (c) => {
    const category = c.req.query('category') as MenuCategoryId | 'all' | undefined;
    const q = c.req.query('q');
    const items = filterMenuItems(category, q);
    const featured = MENU_ITEMS.filter((item) => item.featured);
    return c.json({ items, featured, total: items.length });
  });

  app.get('/reviews', (c) => {
    return c.json({
      rating: 4.8,
      totalReviews: 850,
      reviews: REVIEWS,
    });
  });

  app.get('/events/packages', (c) => {
    return c.json({ packages: EVENT_PACKAGES });
  });

  app.get('/availability', (c) => {
    const date = c.req.query('date') || 'today';
    const timeSlot = c.req.query('timeSlot') || '8:30 PM';
    const zone = (c.req.query('zone') || 'skyline') as SeatingZoneId;
    const result = computeAvailability({ date, timeSlot, zone }, storage.getReservations());
    return c.json(result);
  });

  app.get('/reservations', (c) => {
    return c.json({ reservations: storage.getReservations() });
  });

  app.post('/reservations', async (c) => {
    let body: Partial<ReservationInput>;
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON payload', code: 'invalidJson' }, 400);
    }

    const validation = validateReservationInput(body);
    if (!validation.valid) {
      return c.json({ error: 'Validation failed', field: validation.field, code: validation.code }, 400);
    }

    const record: ReservationRecord = {
      id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      confirmationCode: generateCode('HG'),
      date: body.date!,
      customDate: body.customDate?.trim() || undefined,
      timeSlot: body.timeSlot!,
      guests: body.guests!,
      zone: body.zone!,
      fullName: body.fullName!.trim(),
      phone: body.phone!.trim(),
      notes: body.notes?.trim() || undefined,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    storage.saveReservation(record);

    const availability = computeAvailability(
      { date: record.date, timeSlot: record.timeSlot, zone: record.zone },
      storage.getReservations()
    );

    return c.json({ reservation: record, availability }, 201);
  });

  app.delete('/reservations/:id', (c) => {
    const id = c.req.param('id');
    const deleted = storage.deleteReservation(id);
    if (!deleted) {
      return c.json({ error: 'Reservation not found' }, 404);
    }
    return c.json({ deleted: true, id });
  });

  app.post('/events/inquire', async (c) => {
    let body: Partial<EventInquiryRecord>;
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON payload' }, 400);
    }

    const validation = validateEventInquiryInput(body);
    if (!validation.valid) {
      return c.json({ error: 'Validation failed', field: validation.field, code: validation.code }, 400);
    }

    const inquiry: EventInquiryRecord = {
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      referenceCode: generateCode('HGE'),
      packageId: body.packageId!,
      fullName: body.fullName!.trim(),
      phone: body.phone!.trim(),
      guestsCount: Number(body.guestsCount),
      preferredDate: (body.preferredDate ?? '').trim() || 'Flexible',
      notes: body.notes?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    storage.saveEventInquiry(inquiry);
    return c.json({ inquiry }, 201);
  });

  app.post('/guestbook', async (c) => {
    let body: { email?: string };
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON payload' }, 400);
    }

    const email = (body.email ?? '').trim();
    if (!validateEmail(email)) {
      return c.json({ error: 'Invalid email address', code: 'emailInvalid' }, 400);
    }

    const isNew = storage.saveGuestbookEmail(email);
    return c.json({ subscribed: true, isNew, email }, 201);
  });

  return app;
}
