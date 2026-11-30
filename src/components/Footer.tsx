import { useState } from 'react';
import { Car, CheckCircle2, Clock, Headphones, Instagram, MapPin, Wine } from 'lucide-react';
import { apiRequest } from '../api/client';
import { COPY, type Lang } from '../data/translations';
import { validateEmail } from '../lib/bookingLogic';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = COPY[lang];
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [infoTopic, setInfoTopic] = useState<string | null>(null);

  const handleJoinGuestbook = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!validateEmail(email)) {
      setErrorMsg(t.errors.emailInvalid);
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ subscribed?: boolean; error?: string }>('/api/guestbook', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        setErrorMsg(t.errors.emailInvalid);
      } else {
        setSuccessMsg(t.footer.joinedSuccess);
        setEmail('');
      }
    } catch {
      setErrorMsg(t.errors.emailInvalid);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-base-200 text-[#424843] pt-14 pb-24 lg:pb-12 border-t border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Hours */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-editorial text-xl font-semibold text-primary">{t.footer.hoursTitle}</h3>
            </div>
            <p className="text-sm font-semibold text-base-content mb-1">{t.footer.hoursSub}</p>
            <p className="text-sm mb-2">{t.footer.hoursMain}</p>
            <p className="text-xs leading-5">
              {t.footer.hoursDetail1}
              <br />
              {t.footer.hoursDetail2}
            </p>
          </div>

          {/* Column 2: Location & Access */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-editorial text-xl font-semibold text-primary">
                {t.footer.locationTitle}
              </h3>
            </div>
            <p className="text-sm text-base-content">{t.footer.addressFull}</p>
            <p className="text-xs text-secondary font-semibold mt-1.5 mb-3 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 shrink-0" />
              <span>{t.footer.valetNote}</span>
            </p>
            <div className="flex items-center gap-4 text-xs">
              <a
                href="https://maps.google.com/?q=High+Garden+Rooftop+Amman"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-secondary underline transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.footer.mapsLink}</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-secondary underline transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{t.footer.instaLink}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Reservations Desk */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Headphones className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-editorial text-xl font-semibold text-primary">{t.footer.deskTitle}</h3>
            </div>
            <p className="text-sm text-base-content tabular-nums" dir="ltr">
              {t.footer.directLine}
            </p>
            <p className="text-sm text-base-content mb-2 tabular-nums" dir="ltr">
              {t.footer.whatsappLine}
            </p>
            <p className="text-xs">concierge@highgardenamman.com</p>
          </div>

          {/* Column 4: Secret Tastings Guestbook */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wine className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-editorial text-xl font-semibold text-primary">
                {t.footer.guestbookTitle}
              </h3>
            </div>
            <p className="text-xs leading-5 mb-3">{t.footer.guestbookSub}</p>
            <form onSubmit={handleJoinGuestbook} noValidate className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label={t.footer.emailPlaceholder}
                  placeholder={t.footer.emailPlaceholder}
                  className="input input-sm bg-base-300 text-base-content flex-1 focus:outline-none focus:border-secondary border-transparent"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-sm font-semibold border-none shrink-0"
                >
                  {t.footer.joinBtn}
                </button>
              </div>
              {errorMsg && (
                <p className="text-xs text-error font-medium" role="alert">
                  {errorMsg}
                </p>
              )}
              {successMsg && (
                <p className="text-xs text-emerald-800 font-semibold flex items-center gap-1" role="status">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{successMsg}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-base-300 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            {[
              { id: 'privacy', label: t.footer.privacy },
              { id: 'terms', label: t.footer.terms },
              { id: 'press', label: t.footer.press },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setInfoTopic(item.label)}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quiet Policy Info Modal */}
      {infoTopic && (
        <dialog open className="modal modal-open">
          <div className="modal-box bg-base-100 border border-base-300 max-w-md">
            <h3 className="font-editorial text-2xl font-semibold text-primary mb-2">{infoTopic}</h3>
            <p className="text-sm text-[#424843] leading-6">
              {lang === 'ar'
                ? 'يلتزم هاي جاردن روف توب في جبل عمّان بأعلى معايير الضيافة والخصوصية. الحجوزات قابلة للإلغاء المجاني حتى ساعتين قبل موعد الجلسة، وخدمة اصطفاف السيارات متوفرة مجاناً لجميع ضيوفنا.'
                : 'High Garden Rooftop in Jabal Amman upholds the highest hospitality and privacy standards. Table reservations include complimentary cancellation up to 2 hours prior to seating and complimentary valet service at the main tower entrance.'}
            </p>
            <div className="modal-action">
              <button
                type="button"
                onClick={() => setInfoTopic(null)}
                className="btn btn-primary btn-sm border-none"
              >
                {t.modal.done}
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button type="button" onClick={() => setInfoTopic(null)}>
              close
            </button>
          </form>
        </dialog>
      )}
    </footer>
  );
}
