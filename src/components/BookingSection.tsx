import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
import {
  AVAILABLE_TIME_SLOTS,
  BookingRecord,
  CLINIC_INFO,
  DOCTORS,
  formatKzt,
  getUpcomingDates,
  PRICE_CATALOG,
} from '../data/clinicData';

interface BookingSectionProps {
  preselectedCatalogId: string;
  preselectedDoctorId: string;
}

export function BookingSection({
  preselectedCatalogId,
  preselectedDoctorId,
}: BookingSectionProps) {
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);

  const [selectedCatalogId, setSelectedCatalogId] = useState<string>(
    preselectedCatalogId || PRICE_CATALOG[0].id
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    preselectedDoctorId || DOCTORS[0].id
  );
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDates[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState<string>(AVAILABLE_TIME_SLOTS[1]);

  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [comment, setComment] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [bookedSlots, setBookedSlots] = useState<Record<string, string[]>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (preselectedCatalogId) {
      setSelectedCatalogId(preselectedCatalogId);
      setConfirmedBooking(null);
    }
  }, [preselectedCatalogId]);

  useEffect(() => {
    if (preselectedDoctorId) {
      setSelectedDoctorId(preselectedDoctorId);
      setConfirmedBooking(null);
    }
  }, [preselectedDoctorId]);

  const selectedServiceItem = useMemo(
    () => PRICE_CATALOG.find((item) => item.id === selectedCatalogId) || PRICE_CATALOG[0],
    [selectedCatalogId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((doc) => doc.id === selectedDoctorId) || DOCTORS[0],
    [selectedDoctorId]
  );

  const slotKey = `${selectedDoctorId}__${selectedDate}`;
  const occupiedTimes = bookedSlots[slotKey] || [];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedDigits = patientPhone.replace(/\D/g, '');

    if (patientName.trim().length < 2) {
      setErrorMsg('Укажите имя и фамилию пациента.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setErrorMsg('Введите корректный контактный номер телефона (например, +7 701 950 04 05).');
      return;
    }
    if (!selectedDate || !selectedTime) {
      setErrorMsg('Выберите дату и удобное время приёма.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Необходимо согласие на обработку контактных данных для записи.');
      return;
    }

    const bookingNumber = `RC-${Math.floor(100000 + Math.random() * 899999)}`;
    const dateObj = upcomingDates.find((d) => d.iso === selectedDate);
    const formattedDate = dateObj ? `${dateObj.label} (${dateObj.weekday})` : selectedDate;

    const record: BookingRecord = {
      bookingNumber,
      serviceTitle: selectedServiceItem.title,
      doctorName: selectedDoctor.name,
      date: formattedDate,
      time: selectedTime,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      comment: comment.trim(),
      createdAt: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
    };

    setBookedSlots((prev) => ({
      ...prev,
      [slotKey]: [...(prev[slotKey] || []), selectedTime],
    }));

    setErrorMsg('');
    setConfirmedBooking(record);
  };

  const resetForAnother = () => {
    const nextFreeTime =
      AVAILABLE_TIME_SLOTS.find((t) => !occupiedTimes.includes(t)) || AVAILABLE_TIME_SLOTS[0];
    setSelectedTime(nextFreeTime);
    setPatientName('');
    setPatientPhone('');
    setComment('');
    setConfirmedBooking(null);
  };

  return (
    <section id="booking" className="border-t border-slate-200 bg-slate-900 py-16 text-slate-100 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-400">Онлайн-запись на приём</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Запишитесь к неврологу на удобное время
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Приём проходит по адресу {CLINIC_INFO.fullAddress}. После оформления заявки вы сразу получите талон подтверждения с точным временем визита.
          </p>
        </div>

        {confirmedBooking ? (
          <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-800/80 p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>Запись подтверждена · Талон {confirmedBooking.bookingNumber}</span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-white">
                  Ждём вас, {confirmedBooking.patientName}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-700 bg-slate-900/70 p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">Услуга</p>
                    <p className="mt-1 text-sm font-semibold text-white">{confirmedBooking.serviceTitle}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Врач</p>
                    <p className="mt-1 text-sm font-semibold text-white">{confirmedBooking.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Дата и время</p>
                    <p className="mt-1 font-mono-tabular text-sm font-semibold text-teal-400">
                      {confirmedBooking.date}, {confirmedBooking.time}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Адрес приёма</p>
                    <p className="mt-1 text-sm font-semibold text-white">{CLINIC_INFO.fullAddress}</p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  Если у вас есть результаты МРТ, КТ или предыдущие выписки, пожалуйста, возьмите их с собой за 10 минут до начала приёма. Контакт регистратуры: {CLINIC_INFO.phoneDisplay}.
                </p>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Оформить ещё одну запись
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            {/* Left column: Service, Doctor, Date, Time */}
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-800/50 p-6 sm:p-8 lg:col-span-7">
              <div>
                <label htmlFor="booking-service" className="block text-xs font-semibold text-slate-300">
                  01. Выберите услугу или направление
                </label>
                <select
                  id="booking-service"
                  value={selectedCatalogId}
                  onChange={(e) => setSelectedCatalogId(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm text-white focus:border-teal-500 focus:outline-none"
                >
                  {PRICE_CATALOG.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} — {formatKzt(item.priceKzt)} ({item.durationMinutes} мин)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-doctor" className="block text-xs font-semibold text-slate-300">
                  02. Выберите врача-невролога
                </label>
                <select
                  id="booking-doctor"
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm text-white focus:border-teal-500 focus:outline-none"
                >
                  {DOCTORS.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} — {doctor.role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  03. Дата визита
                </span>
                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {upcomingDates.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-teal-500 bg-teal-700 text-white'
                            : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <span className="text-[11px] opacity-80">{d.weekday}</span>
                        <span className="font-mono-tabular text-xs font-semibold">{d.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  04. Свободное время приёма
                </span>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {AVAILABLE_TIME_SLOTS.map((time) => {
                    const isBooked = occupiedTimes.includes(time);
                    const active = selectedTime === time && !isBooked;
                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedTime(time)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 font-mono-tabular text-xs font-medium transition-colors ${
                          isBooked
                            ? 'border-slate-800 bg-slate-900/40 text-slate-600 line-through cursor-not-allowed'
                            : active
                            ? 'border-teal-500 bg-teal-700 text-white cursor-pointer'
                            : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 cursor-pointer'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right column: Patient info + summary */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-800/50 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-slate-300">05. Данные пациента</p>

                <div>
                  <label htmlFor="patient-name" className="block text-xs text-slate-300">
                    ФИО пациента *
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Например, Тимур Алиев"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="patient-phone" className="block text-xs text-slate-300">
                    Телефон для связи и WhatsApp *
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+7 (701) 000-00-00"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 font-mono-tabular text-sm text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="patient-comment" className="block text-xs text-slate-300">
                    Кратко опишите жалобы (необязательно)
                  </label>
                  <textarea
                    id="patient-comment"
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Головная боль, боль в пояснице, нужна расшифровка ЭЭГ..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-900 text-teal-600 focus:ring-teal-500"
                  />
                  <span>
                    Согласен с правилами обработки персональных данных для оформления записи на приём.
                  </span>
                </label>

                {errorMsg && (
                  <p className="rounded-lg border border-red-400/40 bg-red-950/50 px-3 py-2 text-xs text-red-200">
                    {errorMsg}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-slate-700 pt-5">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    {CLINIC_INFO.address}
                  </span>
                  <span className="font-mono-tabular text-base font-semibold text-white">
                    {formatKzt(selectedServiceItem.priceKzt)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400 truncate">
                  {selectedServiceItem.title}
                </p>

                <button
                  type="submit"
                  className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-500 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  Подтвердить запись на приём
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
