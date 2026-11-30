import { createApiApp, type ApiStorage } from './app';
import type { EventInquiryRecord, ReservationRecord } from '../lib/bookingLogic';

const STORAGE_KEYS = {
  reservations: 'hg_rooftop_reservations_v1',
  inquiries: 'hg_rooftop_inquiries_v1',
  guestbook: 'hg_rooftop_guestbook_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function createBrowserStorage(): ApiStorage {
  return {
    getReservations: () => readJson<ReservationRecord[]>(STORAGE_KEYS.reservations, []),
    saveReservation: (record) => {
      const list = readJson<ReservationRecord[]>(STORAGE_KEYS.reservations, []);
      list.unshift(record);
      writeJson(STORAGE_KEYS.reservations, list);
    },
    deleteReservation: (id) => {
      const list = readJson<ReservationRecord[]>(STORAGE_KEYS.reservations, []);
      const next = list.filter((item) => item.id !== id);
      if (next.length === list.length) return false;
      writeJson(STORAGE_KEYS.reservations, next);
      return true;
    },
    saveEventInquiry: (record) => {
      const list = readJson<EventInquiryRecord[]>(STORAGE_KEYS.inquiries, []);
      list.unshift(record);
      writeJson(STORAGE_KEYS.inquiries, list);
    },
    getEventInquiries: () => readJson<EventInquiryRecord[]>(STORAGE_KEYS.inquiries, []),
    saveGuestbookEmail: (email) => {
      const list = readJson<string[]>(STORAGE_KEYS.guestbook, []);
      const normalized = email.trim().toLowerCase();
      if (list.includes(normalized)) return false;
      list.push(normalized);
      writeJson(STORAGE_KEYS.guestbook, list);
      return true;
    },
  };
}

let browserHonoApp: ReturnType<typeof createApiApp> | null = null;
let useInBrowserHono =
  import.meta.env.VITE_STATIC_DEMO === 'true' ||
  (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io'));

function getBrowserHonoApp() {
  if (!browserHonoApp) {
    browserHonoApp = createApiApp(createBrowserStorage());
  }
  return browserHonoApp;
}

/**
 * Calls the live HonoJS Node server at `/api/*` when available,
 * and seamlessly executes the exact same HonoJS app directly in-browser
 * (backed by localStorage) when hosted statically on GitHub Pages.
 */
export async function apiRequest<T>(
  path: string,
  init?: RequestInit
): Promise<{ ok: boolean; status: number; data: T }> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (!useInBrowserHono) {
    try {
      const res = await fetch(normalizedPath, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(init?.headers ?? {}),
        },
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = (await res.json()) as T;
        return { ok: res.ok, status: res.status, data };
      }
      // Static host returned HTML (e.g. GitHub Pages 404 or index.html) -> switch to in-browser Hono
      useInBrowserHono = true;
    } catch {
      useInBrowserHono = true;
    }
  }

  const app = getBrowserHonoApp();
  const url = `https://high-garden.local${normalizedPath}`;
  const req = new Request(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  const res = await app.fetch(req);
  const data = (await res.json()) as T;
  return { ok: res.ok, status: res.status, data };
}
