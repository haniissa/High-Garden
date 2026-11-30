import { Calendar, Clock, Sparkles, Trash2, Users, X } from 'lucide-react';
import { COPY, type Lang } from '../data/translations';
import type { ReservationRecord } from '../lib/bookingLogic';

interface ReservationsDrawerProps {
  open: boolean;
  lang: Lang;
  reservations: ReservationRecord[];
  onClose: () => void;
  onCancelReservation: (id: string) => void;
  onNewReservation: () => void;
}

export function ReservationsDrawer({
  open,
  lang,
  reservations,
  onClose,
  onCancelReservation,
  onNewReservation,
}: ReservationsDrawerProps) {
  const t = COPY[lang];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.modal.myBookingsTitle}
    >
      <div className="fixed inset-0 bg-primary/45 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md bg-base-100 h-full shadow-2xl flex flex-col">
        <div className="p-5 sm:p-6 border-b border-base-300 flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-primary">
              {t.modal.myBookingsTitle}
            </h2>
            <p className="text-xs text-[#424843] mt-0.5 tabular-nums">
              {reservations.length} {lang === 'ar' ? 'حجوزات مؤكدة' : 'confirmed'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.done}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {reservations.length === 0 ? (
            <div className="bg-base-200 border border-base-300/70 rounded-2xl p-6 text-center space-y-4">
              <p className="text-sm text-[#424843] leading-relaxed">{t.modal.myBookingsEmpty}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNewReservation();
                }}
                className="btn btn-secondary btn-sm font-semibold border-none"
              >
                {t.nav.reserveCta}
              </button>
            </div>
          ) : (
            reservations.map((res) => {
              const dateLabel =
                res.date === 'custom' && res.customDate
                  ? res.customDate
                  : t.booking.dates.find((d) => d.value === res.date)?.label ?? res.date;
              const zoneLabel =
                t.booking.zones.find((z) => z.value === res.zone)?.label ?? res.zone;

              return (
                <article
                  key={res.id}
                  className="bg-base-200 border border-base-300/80 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-secondary tabular-nums">
                        {res.confirmationCode}
                      </span>
                      <h3 className="text-base font-semibold text-primary">{res.fullName}</h3>
                      <p className="text-xs text-[#424843]" dir="ltr">
                        {res.phone}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md">
                      {t.modal.confirmedBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#424843] pt-2 border-t border-base-300/70">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="truncate">{dateLabel}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="truncate">{res.timeSlot}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>
                        {res.guests} {lang === 'ar' ? 'ضيوف' : 'guests'}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="truncate">{zoneLabel}</span>
                    </span>
                  </div>

                  {res.notes && (
                    <p className="text-xs italic text-[#424843] bg-base-100 rounded-lg px-3 py-2">
                      {res.notes}
                    </p>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onCancelReservation(res.id)}
                      aria-label={`${t.modal.cancelBooking} ${res.confirmationCode}`}
                      className="btn btn-ghost btn-xs text-error hover:bg-error/10 gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.modal.cancelBooking}</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
