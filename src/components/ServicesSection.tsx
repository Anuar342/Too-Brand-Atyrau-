import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { formatKzt, NeurologyService, SERVICES } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(SERVICES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="services" className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700">Направления клиники</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Услуги неврологии и нейрореабилитации
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            От первичной диагностики головной боли и патологии позвоночника до инструментальных исследований и восстановления после инсульта.
          </p>
        </div>

        {/* Asymmetric bento grid: first two featured items span 2 cols on lg inside a 4-col or 3-col grid -> 6 cols grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service: NeurologyService) => {
            const isExpanded = expandedId === service.id;
            const spanClass = service.featured ? 'lg:col-span-3' : 'lg:col-span-3';

            return (
              <article
                key={service.id}
                className={`${spanClass} flex flex-col justify-between rounded-2xl border transition-colors duration-150 ${
                  isExpanded
                    ? 'border-teal-700/40 bg-slate-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                } p-6 sm:p-7`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {service.category} · <span className="tabular-nums">{service.durationMinutes} мин</span>
                    </span>
                    <span className="font-mono-tabular font-medium text-slate-900">
                      от {formatKzt(service.priceKzt)}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
                    {service.number}. {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>

                  {isExpanded && (
                    <div className="mt-5 space-y-4 border-t border-slate-200 pt-5">
                      <p className="text-sm leading-relaxed text-slate-700">
                        {service.fullDesc}
                      </p>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold text-slate-900">Когда стоит обратиться</p>
                          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                            {service.symptoms.map((symptom) => (
                              <li key={symptom} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                                <span>{symptom}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900">Методы и протоколы</p>
                          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                            {service.methods.map((method) => (
                              <li key={method} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                                <span>{method}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isExpanded ? (
                      <>
                        Свернуть описание
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Подробнее об услуге
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-teal-700 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Записаться
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
