import { ArrowRight, MapPin } from 'lucide-react';
import { CLINIC_INFO, FOUNDER_PORTRAIT_IMAGE } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onOpenClinicPage: () => void;
}

export function HeroSection({ onBookClick, onOpenClinicPage }: HeroSectionProps) {
  return (
    <section id="hero" className="bg-slate-50 pt-8 pb-12 lg:pt-12 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left column: Editorial proposition */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  {CLINIC_INFO.fullAddress}
                </span>
                <span aria-hidden="true">·</span>
                <span>Клиника неврологии</span>
                <span aria-hidden="true">·</span>
                <span>Работаем с 2018 года</span>
              </div>

              <h1 className="font-display mt-6 text-[clamp(2.125rem,3.8vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900">
                Доказательная неврология и восстановление в Renew Clinic
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Точная диагностика причин головной боли, заболеваний позвоночника и нарушений нервной системы у взрослых и детей. Приём длительностью 45 минут по адресу {CLINIC_INFO.address} — без очереди и лишних назначений.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-slate-100">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                Записаться на приём
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenClinicPage}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Подробнее о Renew Clinic
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: Doctor / founder portrait in Renew Clinic office */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-6">
            <ClinicImage
              src={FOUNDER_PORTRAIT_IMAGE}
              alt="Врач-невролог клиники Renew Clinic в кабинете по адресу Ерниязова, 5"
              fallbackTitle="Renew Clinic · ул. Ерниязова, 5"
              fallbackSubtitle="Клиника неврологии и нейрореабилитации"
              imgClassName="h-96 w-full object-cover object-[50%_38%] sm:h-[28rem] lg:h-full lg:max-h-[540px]"
            />
          </div>
        </div>

        {/* Full-width 4-column factual strip */}
        <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Адрес клиники</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{CLINIC_INFO.fullAddress}</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Стандарт консультации</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900 tabular-nums">45 минут осмотра и разбора МРТ</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Собственная диагностика</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">ЭЭГ, ЭНМГ и УЗДГ сосудов</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">График приёма</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900 tabular-nums">{CLINIC_INFO.hoursWeekdays} · {CLINIC_INFO.hoursSaturday}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
