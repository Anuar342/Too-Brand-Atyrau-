import { FormEvent, useMemo, useState } from 'react';
import { Check, MessageSquarePlus } from 'lucide-react';
import { DOCTORS, PATIENT_REVIEWS, PatientReview } from '../data/clinicData';

const REVIEW_DIRECTIONS: Array<'Все отзывы' | PatientReview['direction']> = [
  'Все отзывы',
  'Головная боль',
  'Боль в спине',
  'Детская неврология',
  'Реабилитация',
];

export function ReviewsSection() {
  const [reviews, setReviews] = useState<PatientReview[]>(PATIENT_REVIEWS);
  const [activeDirection, setActiveDirection] = useState<'Все отзывы' | PatientReview['direction']>('Все отзывы');
  const [showForm, setShowForm] = useState(false);

  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [direction, setDirection] = useState<PatientReview['direction']>('Головная боль');
  const [doctorName, setDoctorName] = useState(DOCTORS[0].name);
  const [beforeText, setBeforeText] = useState('');
  const [outcomeText, setOutcomeText] = useState('');
  const [quote, setQuote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const filteredReviews = useMemo(() => {
    if (activeDirection === 'Все отзывы') return reviews;
    return reviews.filter((r) => r.direction === activeDirection);
  }, [reviews, activeDirection]);

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !quote.trim()) {
      setFormError('Пожалуйста, укажите ваше имя и текст отзыва.');
      return;
    }

    const newReview: PatientReview = {
      id: `rev-${Date.now()}`,
      patientName: patientName.trim(),
      patientAge: patientAge.trim() || 'г. Атырау',
      direction,
      doctorName,
      visitDate: 'Декабрь 2026',
      beforeText: beforeText.trim() || 'Первичное обращение по неврологическому профилю.',
      outcomeText: outcomeText.trim() || 'Проведён осмотр и назначена индивидуальная терапия.',
      quote: quote.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setActiveDirection('Все отзывы');
    setPatientName('');
    setPatientAge('');
    setBeforeText('');
    setOutcomeText('');
    setQuote('');
    setFormError('');
    setShowForm(false);
    setSubmittedNotice(true);
  };

  return (
    <section id="reviews" className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700">Истории выздоровления</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Отзывы пациентов
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSubmittedNotice(false);
            }}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-teal-700 hover:text-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 md:self-auto"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            {showForm ? 'Скрыть форму отзыва' : 'Оставить отзыв'}
          </button>
        </div>

        {/* Direction Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 w-fit max-w-full">
          {REVIEW_DIRECTIONS.map((dir) => {
            const active = activeDirection === dir;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => setActiveDirection(dir)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dir}
              </button>
            );
          })}
        </div>

        {submittedNotice && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-sm text-teal-900">
            <Check className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>Спасибо! Ваш отзыв опубликован в разделе отзывов Renew Clinic.</span>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmitReview}
            className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
          >
            <h3 className="text-base font-semibold text-slate-900">Поделиться опытом лечения</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="review-name" className="block text-xs font-medium text-slate-700">
                  Имя и фамилия *
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Например, Алия Садыкова"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-age" className="block text-xs font-medium text-slate-700">
                  Возраст / город
                </label>
                <input
                  id="review-age"
                  type="text"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  placeholder="38 лет, г. Атырау"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-direction" className="block text-xs font-medium text-slate-700">
                  Направление
                </label>
                <select
                  id="review-direction"
                  value={direction}
                  onChange={(e) => setDirection(e.target.value as PatientReview['direction'])}
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  <option value="Головная боль">Головная боль</option>
                  <option value="Боль в спине">Боль в спине</option>
                  <option value="Детская неврология">Детская неврология</option>
                  <option value="Реабилитация">Реабилитация</option>
                </select>
              </div>
              <div>
                <label htmlFor="review-doctor" className="block text-xs font-medium text-slate-700">
                  Лечащий врач
                </label>
                <select
                  id="review-doctor"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.name}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="review-before" className="block text-xs font-medium text-slate-700">
                  С какой проблемой обратились
                </label>
                <input
                  id="review-before"
                  type="text"
                  value={beforeText}
                  onChange={(e) => setBeforeText(e.target.value)}
                  placeholder="Кратко опишите симптомы до приёма"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-outcome" className="block text-xs font-medium text-slate-700">
                  Результат лечения
                </label>
                <input
                  id="review-outcome"
                  type="text"
                  value={outcomeText}
                  onChange={(e) => setOutcomeText(e.target.value)}
                  placeholder="Что изменилось после курса"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="review-quote" className="block text-xs font-medium text-slate-700">
                Ваш отзыв *
              </label>
              <textarea
                id="review-quote"
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Расскажите о приёме, враче и впечатлениях от клиники на Ерниязова, 5"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            {formError && <p className="mt-2 text-xs font-medium text-red-700">{formError}</p>}

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-teal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
              >
                Опубликовать отзыв
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {review.direction} · Врач: {review.doctorName}
                  </span>
                  <span>{review.visitDate}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-800 sm:text-base">
                  «{review.quote}»
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500">До обращения</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{review.beforeText}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-teal-700">Результат</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-900">{review.outcomeText}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 text-xs">
                <span className="font-semibold text-slate-900">{review.patientName}</span>
                <span className="text-slate-500"> · {review.patientAge}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
