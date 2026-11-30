import { useEffect, useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { apiRequest } from '../api/client';
import { COPY, EVENT_PACKAGES, type Lang } from '../data/translations';
import { validateEventInquiryInput, type EventInquiryRecord } from '../lib/bookingLogic';

interface EventInquiryModalProps {
  open: boolean;
  lang: Lang;
  initialPackageId: string;
  onClose: () => void;
}

export function EventInquiryModal({
  open,
  lang,
  initialPackageId,
  onClose,
}: EventInquiryModalProps) {
  const t = COPY[lang];
  const [packageId, setPackageId] = useState(initialPackageId || EVENT_PACKAGES[0].id);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [guestsCount, setGuestsCount] = useState('12');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<EventInquiryRecord | null>(null);

  useEffect(() => {
    if (open) {
      setPackageId(initialPackageId || EVENT_PACKAGES[0].id);
      setErrorMsg('');
      setSubmittedRecord(null);
    }
  }, [open, initialPackageId]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const payload = {
      packageId,
      fullName,
      phone,
      guestsCount: Number(guestsCount),
      preferredDate,
      notes,
    };

    const validation = validateEventInquiryInput(payload);
    if (!validation.valid) {
      if (validation.code === 'phoneRequired') setErrorMsg(t.errors.phoneRequired);
      else if (validation.code === 'guestsInvalid') setErrorMsg(t.errors.guestsInvalid);
      else setErrorMsg(t.errors.nameRequired);
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ inquiry?: EventInquiryRecord; code?: string }>(
        '/api/events/inquire',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok || !res.data.inquiry) {
        setErrorMsg(t.errors.nameRequired);
        return;
      }

      setSubmittedRecord(res.data.inquiry);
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
    <dialog open className="modal modal-open z-50" aria-label={t.modal.eventModalTitle}>
      <div className="modal-box bg-base-100 border border-base-300 max-w-lg p-6 sm:p-7 rounded-2xl shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.cancel}
          className="btn btn-sm btn-circle btn-ghost absolute top-4 end-4 text-[#424843]"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRecord ? (
          <div className="text-center py-3 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-editorial text-3xl font-semibold text-primary">
                {t.modal.eventConfirmed}
              </h3>
              <p className="text-sm text-[#424843] mt-1">{t.modal.eventConfirmedDesc}</p>
            </div>
            <div className="bg-base-200 border border-base-300 rounded-xl p-4 text-sm">
              <span className="text-xs text-[#424843] block">{t.modal.confirmationCode}</span>
              <span className="font-mono text-lg font-bold text-secondary tabular-nums">
                {submittedRecord.referenceCode}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary btn-md font-semibold border-none"
            >
              {t.modal.done}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5 pe-8">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-primary leading-tight">
                  {t.modal.eventModalTitle}
                </h3>
                <p className="text-xs text-[#424843]">{t.events.responseNote}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label
                  htmlFor="event-package"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.eventPackageLabel}
                </label>
                <select
                  id="event-package"
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="select select-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none"
                >
                  {EVENT_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="event-guests"
                    className="block text-xs font-semibold text-[#424843] mb-1"
                  >
                    {t.modal.eventGuestsLabel}
                  </label>
                  <input
                    id="event-guests"
                    type="number"
                    min={2}
                    max={220}
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="input input-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-semibold text-[#424843] mb-1"
                  >
                    {t.modal.eventDateLabel}
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="input input-bordered w-full bg-base-200 border-base-300 text-base-content focus:border-secondary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="event-name"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.fullName}
                </label>
                <input
                  id="event-name"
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
                  htmlFor="event-phone"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.phone}
                </label>
                <input
                  id="event-phone"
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
                  htmlFor="event-notes"
                  className="block text-xs font-semibold text-[#424843] mb-1"
                >
                  {t.modal.notes}
                </label>
                <textarea
                  id="event-notes"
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
                  className="btn btn-primary btn-sm sm:btn-md font-semibold border-none"
                >
                  {submitting ? t.modal.submitting : t.modal.eventSubmit}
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
