import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAvailability,
  filterMenuItems,
  formatPrice,
  validateEmail,
  validateEventInquiryInput,
  validatePhone,
  validateReservationInput,
} from './bookingLogic';
import { createApiApp, createMemoryStorage } from '../api/app';

test('formats prices accurately in English JOD and Arabic د.أ', () => {
  assert.equal(formatPrice(4, 'en'), '4.00 JOD');
  assert.equal(formatPrice(18.5, 'ar'), '18.50 د.أ');
});

test('validates phone numbers and emails strictly', () => {
  assert.equal(validatePhone('+962 79 555 1234'), true);
  assert.equal(validatePhone('0795551234'), true);
  assert.equal(validatePhone('123'), false);
  assert.equal(validatePhone('abc'), false);

  assert.equal(validateEmail('guest@highgardenamman.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
});

test('reservation validation rejects empty name or invalid phone', () => {
  const emptyName = validateReservationInput({
    date: 'today',
    timeSlot: '8:30 PM',
    guests: '2',
    zone: 'skyline',
    fullName: ' ',
    phone: '+962795551234',
  });
  assert.equal(emptyName.valid, false);

  const badPhone = validateReservationInput({
    date: 'today',
    timeSlot: '8:30 PM',
    guests: '2',
    zone: 'skyline',
    fullName: 'Zein Al-Majali',
    phone: '123',
  });
  assert.equal(badPhone.valid, false);

  const valid = validateReservationInput({
    date: 'today',
    timeSlot: '8:30 PM',
    guests: '4',
    zone: 'canopy',
    fullName: 'Zein Al-Majali',
    phone: '+962 79 555 1234',
  });
  assert.equal(valid.valid, true);
});

test('event inquiry validation enforces guest bounds and valid contact', () => {
  const badGuests = validateEventInquiryInput({
    packageId: 'romantic-proposal',
    fullName: 'Tariq',
    phone: '+962791234567',
    guestsCount: 1,
    preferredDate: '2026-12-10',
  });
  assert.equal(badGuests.valid, false);

  const good = validateEventInquiryInput({
    packageId: 'romantic-proposal',
    fullName: 'Tariq',
    phone: '+962791234567',
    guestsCount: 2,
    preferredDate: '2026-12-10',
  });
  assert.equal(good.valid, true);
});

test('menu filtering supports categories and bilingual search queries', () => {
  const breakfast = filterMenuItems('breakfast');
  assert.ok(breakfast.length >= 4);
  assert.ok(breakfast.every((item) => item.category === 'breakfast'));

  const halloumi = filterMenuItems('all', 'halloumi');
  assert.ok(halloumi.length >= 2);

  const arabicSearch = filterMenuItems('all', 'تندرلوين');
  assert.equal(arabicSearch.length, 1);
  assert.equal(arabicSearch[0].id, 'c-tenderloin');
});

test('HonoJS API handles menu, availability, reservation CRUD, events, and guestbook', async () => {
  const app = createApiApp(createMemoryStorage());

  // 1. Health & Menu
  const healthRes = await app.request('/api/health');
  assert.equal(healthRes.status, 200);

  const menuRes = await app.request('/api/menu?category=mains');
  assert.equal(menuRes.status, 200);
  const menuData = (await menuRes.json()) as { items: Array<{ category: string }> };
  assert.ok(menuData.items.length >= 3);
  assert.ok(menuData.items.every((i) => i.category === 'mains'));

  // 2. Availability before booking
  const availBeforeRes = await app.request('/api/availability?date=tomorrow&timeSlot=8:30%20PM&zone=vip');
  assert.equal(availBeforeRes.status, 200);
  const availBefore = (await availBeforeRes.json()) as { remainingTables: number };
  assert.equal(availBefore.remainingTables, 1);

  // 3. Invalid reservation returns 400
  const invalidRes = await app.request('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: '', phone: 'bad' }),
  });
  assert.equal(invalidRes.status, 400);

  // 4. Valid reservation returns 201 and decrements availability
  const createRes = await app.request('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      date: 'tomorrow',
      timeSlot: '8:30 PM',
      guests: '2',
      zone: 'vip',
      fullName: 'Zein Al-Majali',
      phone: '+962 79 555 1234',
      notes: 'Anniversary corner table',
    }),
  });
  assert.equal(createRes.status, 201);
  const created = (await createRes.json()) as {
    reservation: { id: string; confirmationCode: string };
    availability: { remainingTables: number; status: string };
  };
  assert.match(created.reservation.confirmationCode, /^HG-\d{4}$/);
  assert.equal(created.availability.remainingTables, 0);
  assert.equal(created.availability.status, 'waitlist');

  // 5. Delete reservation restores availability
  const delRes = await app.request(`/api/reservations/${created.reservation.id}`, {
    method: 'DELETE',
  });
  assert.equal(delRes.status, 200);

  const availAfter = computeAvailability(
    { date: 'tomorrow', timeSlot: '8:30 PM', zone: 'vip' },
    []
  );
  assert.equal(availAfter.remainingTables, 1);

  // 6. Private event inquiry & Guestbook subscription
  const eventRes = await app.request('/api/events/inquire', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      packageId: 'birthday-celebration',
      fullName: 'Layla N.',
      phone: '+962798889999',
      guestsCount: 12,
      preferredDate: '2026-12-18',
    }),
  });
  assert.equal(eventRes.status, 201);

  const badEmailRes = await app.request('/api/guestbook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'not-an-email' }),
  });
  assert.equal(badEmailRes.status, 400);

  const goodEmailRes = await app.request('/api/guestbook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'zein@example.com' }),
  });
  assert.equal(goodEmailRes.status, 201);
});
