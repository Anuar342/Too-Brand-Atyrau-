import { ArrowRight } from 'lucide-react';
import { DOCTORS, formatKzt } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface DoctorsSectionProps {
  onSelectDoctorForBooking: (doctorId: string) => void;
}

export function DoctorsSection({ onSelectDoctorForBooking }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700">Команда специалистов</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Врачи-неврологи Renew Clinic
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Узкопрофильные специалисты со стажем от 10 лет. Каждый врач ведёт приём в клинике на ул. Ерниязова, 5 и регулярно проходит клинические стажировки.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-row"
            >
              {/* Left portrait or typographic monogram block */}
              <div className="sm:w-52 sm:shrink-0 bg-slate-100">
                {doctor.imageUrl ? (
                  <ClinicImage
                    src={doctor.imageUrl}
                    alt={`${doctor.name} — ${doctor.role}`}
                    fallbackTitle={doctor.initials}
                    fallbackSubtitle={doctor.role}
                    imgClassName="h-72 w-full object-cover object-top sm:h-full"
                  />
                ) : (
                  <div className="flex h-56 flex-col justify-between bg-slate-900 p-6 text-white sm:h-full">
                    <span className="font-mono-tabular text-xs text-slate-400">
                      Нейродиагностика · ЛФК
                    </span>
                    <div>
                      <p className="font-display text-3xl font-bold tracking-tight text-teal-400">
                        {doctor.initials}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        ЭНМГ · УЗДГ сосудов · PNF-реабилитация
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-slate-500">
                    Стаж <span className="tabular-nums">{doctor.experienceYears}</span> лет · {doctor.category}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-teal-700">{doctor.role}</p>

                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    {doctor.education}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    «{doctor.approach}»
                  </p>

                  <p className="mt-3 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Специализация: </span>
                    {doctor.specializations.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="text-xs text-slate-600">
                    <span className="block font-medium text-slate-900 font-mono-tabular">
                      Приём {formatKzt(doctor.consultationPriceKzt)}
                    </span>
                    <span className="text-slate-500">{doctor.scheduleDays}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDoctorForBooking(doctor.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Записаться к врачу
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
