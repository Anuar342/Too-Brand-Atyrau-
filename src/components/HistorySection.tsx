import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO, DIAGNOSTICS_IMAGE, HISTORY_MILESTONES } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HistorySectionProps {
  onOpenClinicPage: () => void;
}

export function HistorySection({ onOpenClinicPage }: HistorySectionProps) {
  return (
    <section id="history" className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-teal-700">История компании</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              От одного кабинета до профильного центра на Ерниязова, 5
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Renew Clinic создавалась в {CLINIC_INFO.city} как альтернатива поточному приёму: с достаточным временем на каждого пациента, доказательной фармакотерапией и собственной диагностической базой.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <ClinicImage
                src={DIAGNOSTICS_IMAGE}
                alt="Кабинет инструментальной нейродиагностики ЭЭГ и УЗДГ в Renew Clinic"
                fallbackTitle="Отделение нейродиагностики"
                fallbackSubtitle="ЭЭГ, ЭНМГ и УЗДГ сосудов"
                imgClassName="aspect-4/3 w-full object-cover"
              />
              <div className="border-t border-slate-200 p-5">
                <p className="text-xs text-slate-500">
                  {CLINIC_INFO.fullAddress} · {CLINIC_INFO.licenseNumber}
                </p>
                <button
                  type="button"
                  onClick={onOpenClinicPage}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 cursor-pointer whitespace-nowrap"
                >
                  Открыть страницу Renew Clinic
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right chronological timeline */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {HISTORY_MILESTONES.map((milestone) => (
                <div key={milestone.year} className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-sm font-semibold text-teal-700">
                      {milestone.year}
                    </span>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {milestone.metric}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
