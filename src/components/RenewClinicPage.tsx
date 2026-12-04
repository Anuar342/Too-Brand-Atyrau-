import { ArrowLeft, ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, DIAGNOSTICS_IMAGE, DOCTORS, HERO_IMAGE } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface RenewClinicPageProps {
  onBackHome: () => void;
  onBookClick: () => void;
}

const CLINIC_PRINCIPLES = [
  {
    number: '01',
    title: 'Приём длительностью 45 минут',
    description:
      'Врач не ограничен 10-минутным нормативом: этого времени достаточно, чтобы провести полноценный неврологический осмотр, просмотреть диски МРТ и ответить на все вопросы пациента.',
  },
  {
    number: '02',
    title: 'Только доказательная неврология',
    description:
      'Мы не назначаем препараты с недоказанной эффективностью и «профилактические» капельницы. Все схемы лечения опираются на международные гайдлайны EAN, AAN и IHS.',
  },
  {
    number: '03',
    title: 'Диагностика и реабилитация под одной крышей',
    description:
      'В здании на ул. Ерниязова, 5 объединены консультативные кабинеты, лаборатория ЭЭГ/ЭНМГ/УЗДГ, дневной стационар и зал нейрореабилитации PNF.',
  },
];

const EQUIPMENT_LIST = [
  {
    title: 'Цифровой комплекс видео-ЭЭГ (24 канала)',
    spec: 'Регистрация биоэлектрической активности мозга в состоянии бодрствования и сна у взрослых и детей с 3 лет.',
  },
  {
    title: 'Электронейромиограф (ЭНМГ) экспертного класса',
    spec: 'Точная оценка проведения импульса по периферическим нервам при полинейропатиях, радикулопатии и туннельных синдромах.',
  },
  {
    title: 'УЗИ-система с высокочастотными сосудистыми датчиками',
    spec: 'Дуплексное сканирование брахиоцефальных артерий и УЗИ-навигация при выполнении прицельных лечебных блокад.',
  },
  {
    title: 'Реабилитационный зал и дневной стационар',
    spec: 'Безбарьерное пространство на 1-м этаже для постинсультного восстановления, кинезиотерапии и инфузионной терапии.',
  },
];

export function RenewClinicPage({ onBackHome, onBookClick }: RenewClinicPageProps) {
  return (
    <main className="bg-slate-50 pb-20">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-slate-600 hover:text-teal-700 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Вернуться на главную страницу
          </button>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-teal-700">
                Страница клиники · {CLINIC_INFO.fullAddress}
              </p>
              <h1 className="font-display mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
                Renew Clinic — пространство спокойной и точной неврологии
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Мы объединили клинических неврологов, функциональных диагностов и специалистов по нейрореабилитации, чтобы пациенты в Атырау получали диагноз и понятный план восстановления в одном месте — на ул. Ерниязова, 5.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Записаться на приём
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-slate-500">
                  Главный врач: {DOCTORS[0].name}
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-6">
              <ClinicImage
                src={HERO_IMAGE}
                alt="Холл и зона ожидания медицинского центра Renew Clinic на ул. Ерниязова, 5"
                fallbackTitle="Renew Clinic"
                fallbackSubtitle={CLINIC_INFO.fullAddress}
                imgClassName="aspect-16/10 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-teal-700">Клинический стандарт</p>
          <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Три принципа работы Renew Clinic
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLINIC_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <span className="font-mono-tabular text-xs font-semibold text-teal-700">
                  {item.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Space */}
      <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5">
              <ClinicImage
                src={DIAGNOSTICS_IMAGE}
                alt="Диагностический кабинет Renew Clinic с оборудованием ЭЭГ и УЗИ"
                fallbackTitle="Диагностическая база"
                fallbackSubtitle="ЭЭГ · ЭНМГ · УЗДГ"
                imgClassName="aspect-4/3 w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-teal-700">Оснащение клиники</p>
              <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Точное оборудование для быстрой постановки диагноза
              </h2>

              <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
                {EQUIPMENT_LIST.map((eq) => (
                  <div key={eq.title} className="p-5">
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">{eq.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{eq.spec}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licensing & Direct address card */}
      <section className="border-t border-slate-200 bg-slate-50 pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{CLINIC_INFO.licenseNumber}</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold text-slate-900">
                Ждём вас на ул. Ерниязова, 5
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.fullAddress} · {CLINIC_INFO.hoursWeekdays} · {CLINIC_INFO.hoursSaturday}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Перейти к онлайн-записи
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
