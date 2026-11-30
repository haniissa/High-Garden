import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Sparkles, Users, X } from 'lucide-react';
import { apiRequest } from '../api/client';
import { COPY, type Lang } from '../data/translations';
import {
  validateReservationInput,
  type AvailabilityResult,
  type ReservationRecord,
} from '../lib/bookingLogic';
import type { BookingDraft } from './HeroSection';

interface BookingModalProps {
  open: boolean;
  lang: Lang;
  draft: BookingDraft;
  onClose: () => void;
  onSuccess: (record: ReservationRecord, availability: AvailabilityResult) => void;
  onViewBookings: () => void;
}

export function BookingModal({
  open,
  lang,
  draft,
  onClose,
  onSuccess,
  onViewBookings,
}: BookingModalProps) {
  const t = COPY[lang];
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      setConfirmed(null);
    }
  }, [open]);

  if (!open) return null;

  const dateLabel =
    draft.date === 'custom' && draft.customDate
      ? draft.customDate
      : t.booking.dates.find((d) => d.value === draft.date)?.label ?? draft.date;
  const timeLabel =
    t.booking.times.find((slot) => slot.value === draft.timeSlot)?.label ?? draft.timeSlot;
  const guestsLabel =
    t.booking.guestOptions.find((g) => g.value === draft.guests)?.label ?? draft.guests;
  const zoneLabel =
    t.booking.zones.find((z) => z.value === draft.zone)?.label ?? draft.zone;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const payload = {
      date: draft.date,
      customDate: draft.customDate,
      timeSlot: draft.timeSlot,
      guests: draft.guests,
      zone: draft.zone,
      fullName,
      phone,
      notes,
    };

    const validation = validateReservationInput(payload);
    if (!validation.valid) {
      if (validation.code === 'nameRequired') {
        setErrorMsg(t.errors.nameRequired);
      } else if (validation.code === 'phoneRequired') {
        setErrorMsg(t.errors.phoneRequired);
      } else {
        setErrorMsg(t.errors.nameRequired);
      }
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{
        reservation?: ReservationRecord;
        availability?: AvailabilityResult;
        code?: string;
      }>('/api/reservations', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (!res.ok || !res.data.reservation || !res.data.availability) {
        setErrorMsg(
          res.data.code === 'phoneRequired' ? t.errors.phoneRequired : t.errors.nameRequired
        );
        return;
      }

      setConfirmed(res.data.reservation);
      onSuccess(res.data.reservation, res.data.availability);
      setFullName('');
      setPhone('');
      setNotes('');
    } catch {
      setErrorMsg(t.errors.phoneRequired);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog open className="modal modal-open z-50" aria-label={t.modal.bookingTitle}>
      <div className="modal-box bg-base-100 border border-base-300 max-w-lg p-6 sm:p-7 rounded-2xl shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.cancel}
          className="btn btn-sm btn-circle btn-ghost absolute top-4 end-4 text-[#424843]"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="text-center py-2 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                {t.modal.confirmedBadge}
              </p>
              <h3 className="font-editorial text-3xl font-semibold text-primary mt-1">
                {t.modal.confirmedHeading}
              </h3>
            </div>

            <div className="bg-base-200 border border-base-300 rounded-xl p-4 text-start space-y-2 text-sm">
              <div className="flex items-center justify-between pb-2 border-b border-base-300">
                <span className="text-xs text-[#424843]">{t.modal.confirmationCode}</span>
                <span
                  className="font-mono text-base font-bold text-secondary tabular-nums"
                  data-testid="confirmation-code"
                >
                  {confirmed.confirmationCode}
                </span>
              </div>
              <p className="font-semibold text-primary">{confirmed.fullName}</p>
              <p className="text-xs text-[#424843]">
                {dateLabel} · {timeLabel}
              </p>
              <p className="text-xs text-[#424843]">
                {guestsLabel} · {zoneLabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewBookings();
                }}
                className="btn btn-outline btn-primary btn-sm sm:btn-md font-semibold"
              >
                {t.modal.viewMyBookings}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary btn-sm sm:btn-md font-semibold border-none"
              >
                {t.modal.done}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5 pe-8">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-primary leading-tight">
                  {t.modal.bookingTitle}
                </h3>
                <p className="text-xs text-[#424843]">{t.modal.bookingSub}</p>
              </div>
            </div>

            {/* Selected Slot Summary */}
            <div className="bg-base-200 border border-base-300/80 rounded-xl p-3.5 mb-5 grid grid-cols-2 gap-2.5 text-xs">
              <div className="flex items-center gap-1.5 text-primary font-semibold">
                <Calendar className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="truncate">{dateLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 text-primary font-semibold">
                <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="truncate">{timeLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#424843]">
                <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="truncate">{guestsLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#424843]">
                <Sparkles className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="truncate">{zoneLabel}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label
                  htmlFor="modal-full-name"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.fullName}
                </label>
                <input
                  id="modal-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.modal.fullNamePlaceholder}
                  className="input input-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.phone}
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.modal.phonePlaceholder}
                  className="input input-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.notes}
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.modal.notesPlaceholder}
                  className="textarea textarea-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="alert alert-error py-2.5 px-3.5 text-xs rounded-lg">
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="modal-action pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-ghost btn-sm sm:btn-md text-[#424843]"
                >
                  {t.modal.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-secondary btn-sm sm:btn-md font-semibold border-none shadow-sm"
                >
                  {submitting ? t.modal.submitting : t.modal.submit}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
      <form method="dialog" className="modal-backdrop bg-black/55 backdrop-blur-xs">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
