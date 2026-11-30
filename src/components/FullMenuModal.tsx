import { useMemo, useState } from 'react';
import { Printer, Search, X } from 'lucide-react';
import { COPY, MENU_ITEMS, type Lang, type MenuCategoryId } from '../data/translations';
import { filterMenuItems, formatPrice } from '../lib/bookingLogic';

interface FullMenuModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onBookTable: () => void;
}

export function FullMenuModal({ open, lang, onClose, onBookTable }: FullMenuModalProps) {
  const t = COPY[lang];
  const [selectedCat, setSelectedCat] = useState<MenuCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');

  const items = useMemo(() => filterMenuItems(selectedCat, query), [selectedCat, query]);

  if (!open) return null;

  return (
    <dialog open className="modal modal-open z-50" aria-label={t.modal.fullMenuTitle}>
      <div className="modal-box bg-base-100 border border-base-300 max-w-4xl w-full max-h-[88vh] flex flex-col p-0 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-base-300 flex items-center justify-between gap-4 bg-base-200">
          <div>
            <p className="text-xs font-bold tracking-widest text-secondary">{t.brandName}</p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-primary">
              {t.modal.fullMenuTitle}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-outline btn-primary btn-xs sm:btn-sm gap-1.5 hidden sm:inline-flex"
            >
              <Printer className="w-4 h-4" />
              <span>{t.modal.printMenu}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.done}
              className="btn btn-ghost btn-sm btn-circle"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="p-4 sm:px-6 border-b border-base-300/70 space-y-3 bg-base-100">
          <div className="relative">
            <Search className="w-4 h-4 text-[#424843] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t.modal.fullMenuSearch}
              placeholder={t.modal.fullMenuSearch}
              className="input input-bordered input-sm sm:input-md w-full ps-10 bg-base-200 border-base-300 focus:border-secondary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`btn btn-xs sm:btn-sm rounded-lg border-none ${
                selectedCat === 'all'
                  ? 'bg-primary text-primary-content'
                  : 'bg-base-200 text-[#424843] hover:bg-base-300'
              }`}
            >
              {lang === 'ar' ? `الكل (${MENU_ITEMS.length})` : `All (${MENU_ITEMS.length})`}
            </button>
            {t.culinary.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`btn btn-xs sm:btn-sm rounded-lg border-none ${
                  selectedCat === cat.id
                    ? 'bg-primary text-primary-content'
                    : 'bg-base-200 text-[#424843] hover:bg-base-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {items.length === 0 ? (
            <p className="text-center text-sm text-[#424843] py-10">
              {lang === 'ar' ? 'لم يتم العثور على أصناف مطابقة.' : 'No dishes match your search.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-base-200 border border-base-300/70 rounded-xl p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-semibold text-primary text-sm sm:text-base">
                      {item.name[lang]}
                    </h4>
                    <p className="text-xs text-[#424843] mt-1 leading-relaxed">
                      {item.description[lang]}
                    </p>
                    <p className="text-[11px] text-secondary font-semibold mt-1.5">
                      {item.servingNote[lang]}
                    </p>
                  </div>
                  <span className="font-editorial text-lg font-bold text-secondary whitespace-nowrap shrink-0 tabular-nums">
                    {formatPrice(item.priceJod, lang)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:px-6 border-t border-base-300 bg-base-200 flex items-center justify-between gap-3">
          <span className="text-xs text-[#424843]">
            {lang === 'ar' ? 'جميع الأسعار بالدينار الأردني' : 'All prices in Jordanian Dinars (JOD)'}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookTable();
            }}
            className="btn btn-secondary btn-sm font-semibold border-none"
          >
            {t.nav.reserveCta}
          </button>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop bg-black/55 backdrop-blur-xs">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
