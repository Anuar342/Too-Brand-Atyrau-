import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { formatKzt, PRICE_CATALOG, PriceItem } from '../data/clinicData';

interface PricingSectionProps {
  onSelectPriceItemForBooking: (item: PriceItem) => void;
}

const CATEGORIES: Array<'Все услуги' | PriceItem['category']> = [
  'Все услуги',
  'Приёмы врачей',
  'Диагностика',
  'Процедуры и блокады',
  'Реабилитация',
];

export function PricingSection({ onSelectPriceItemForBooking }: PricingSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Все услуги' | PriceItem['category']>('Все услуги');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRICE_CATALOG.filter((item) => {
      const matchesCategory = selectedCategory === 'Все услуги' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="pricing" className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700">Прозрачная стоимость</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Каталог услуг и прайс-лист
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Актуальные цены на консультации неврологов, нейродиагностику и лечебные процедуры в тенге (₸). Скрытые доплаты исключены.
          </p>
        </div>

        {/* Filter bar & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
            role="tablist"
            aria-label="Категории прайс-листа"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск: ЭЭГ, блокада, мигрень..."
              aria-label="Поиск по каталогу услуг и цен"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Price Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {filteredItems.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                По запросу «{searchQuery}» ничего не найдено
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Попробуйте изменить формулировку или сбросить фильтр категории.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Все услуги');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 px-5 py-4 sm:px-6 md:flex-row md:items-center md:justify-between hover:bg-slate-50/80 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-tabular font-medium text-slate-700">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.durationMinutes} мин</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.note}</p>
                  </div>

                  <div className="flex items-center justify-between gap-5 md:justify-end shrink-0">
                    <span className="font-mono-tabular text-base font-semibold text-slate-900">
                      {formatKzt(item.priceKzt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPriceItemForBooking(item)}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900 hover:border-teal-700 hover:bg-teal-700 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Выбрать
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
