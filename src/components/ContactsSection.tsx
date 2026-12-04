import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageView } from './Navbar';

interface ContactsSectionProps {
  onNavigateView: (view: PageView, sectionId?: string) => void;
}

export function ContactsSection({ onNavigateView }: ContactsSectionProps) {
  return (
    <>
      <section id="contacts" className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Contact details card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-teal-700">Как нас найти</p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  Renew Clinic на ул. Ерниязова, 5
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {CLINIC_INFO.landmark}.
                </p>

                <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Адрес</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">{CLINIC_INFO.fullAddress}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Регистратура и WhatsApp</dt>
                      <dd className="mt-0.5 font-mono-tabular font-semibold text-slate-900">
                        <a href={CLINIC_INFO.phoneHref} className="hover:text-teal-700 transition-colors">
                          {CLINIC_INFO.phoneDisplay}
                        </a>
                        <span className="block text-xs font-normal text-slate-600 mt-0.5">
                          WhatsApp: {CLINIC_INFO.whatsappDisplay}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Режим работы</dt>
                      <dd className="mt-0.5 font-mono-tabular text-slate-900">
                        {CLINIC_INFO.hoursWeekdays} · {CLINIC_INFO.hoursSaturday} · {CLINIC_INFO.hoursSunday}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Электронная почта</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">
                        <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-teal-700 transition-colors">
                          {CLINIC_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Clean architectural street schematic for ul. Yerniyazov, 5 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">Схема проезда</p>
                  <p className="text-sm font-semibold text-slate-900">
                    г. Атырау, ул. Ерниязова, 5 — 1-й этаж, отдельный вход
                  </p>
                </div>
                <span className="text-xs text-slate-500">Парковка для пациентов у входа</span>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <svg
                  viewBox="0 0 720 340"
                  className="h-64 w-full sm:h-72"
                  role="img"
                  aria-label="Схема расположения клиники Renew Clinic по адресу улица Ерниязова, 5"
                >
                  <rect width="720" height="340" fill="#F8FAFC" />
                  {/* City grid blocks */}
                  <rect x="40" y="36" width="190" height="90" rx="8" fill="#F1F5F9" stroke="#E2E8F0" />
                  <rect x="270" y="36" width="210" height="90" rx="8" fill="#F1F5F9" stroke="#E2E8F0" />
                  <rect x="520" y="36" width="160" height="90" rx="8" fill="#F1F5F9" stroke="#E2E8F0" />

                  <rect x="40" y="185" width="190" height="115" rx="8" fill="#F1F5F9" stroke="#E2E8F0" />
                  <rect x="520" y="185" width="160" height="115" rx="8" fill="#F1F5F9" stroke="#E2E8F0" />

                  {/* Main Avenue Azattyk */}
                  <line x1="0" y1="156" x2="720" y2="156" stroke="#CBD5E1" strokeWidth="18" />
                  <line x1="0" y1="156" x2="720" y2="156" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="8 8" />

                  {/* Street Yerniyazov */}
                  <line x1="250" y1="0" x2="250" y2="340" stroke="#CBD5E1" strokeWidth="14" />
                  <line x1="500" y1="0" x2="500" y2="340" stroke="#E2E8F0" strokeWidth="10" />

                  {/* Renew Clinic Building Footprint */}
                  <rect x="274" y="190" width="202" height="106" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
                  <rect x="290" y="206" width="84" height="34" rx="6" fill="#CCFBF1" />
                  <text x="332" y="227" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
                    Вход · Пандус
                  </text>

                  {/* Clinic pin & label */}
                  <circle cx="430" cy="236" r="10" fill="#0F766E" />
                  <circle cx="430" cy="236" r="4" fill="#FFFFFF" />
                  <text x="375" y="272" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Manrope, sans-serif">
                    Renew Clinic · Ерниязова, 5
                  </text>

                  {/* Street labels */}
                  <text x="115" y="160" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
                    пр. Азаттык
                  </text>
                  <text x="250" y="24" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
                    ул. Ерниязова
                  </text>
                  <text x="375" y="85" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="Manrope, sans-serif">
                    Гостевая парковка (6 мест)
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="font-display text-lg font-bold text-slate-900">{CLINIC_INFO.brand}</p>
            <p className="mt-1 text-xs text-slate-500">
              {CLINIC_INFO.fullAddress} · {CLINIC_INFO.licenseNumber}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600" aria-label="Ссылки подвала">
            <button
              type="button"
              onClick={() => onNavigateView('home', 'services')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Услуги
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'doctors')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Врачи
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'pricing')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Прайс
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('renew-clinic')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Страница Renew Clinic
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'booking')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Онлайн-запись
            </button>
          </nav>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {CLINIC_INFO.brand}
          </p>
        </div>
      </footer>
    </>
  );
}
