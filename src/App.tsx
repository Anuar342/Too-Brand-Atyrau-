import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ContactsSection } from './components/ContactsSection';
import { DoctorsSection } from './components/DoctorsSection';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { Navbar, PageView } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { RenewClinicPage } from './components/RenewClinicPage';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { DOCTORS, PRICE_CATALOG, PriceItem } from './data/clinicData';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [preselectedCatalogId, setPreselectedCatalogId] = useState<string>(PRICE_CATALOG[0].id);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string>(DOCTORS[0].id);

  const scrollToSection = (sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateView = (view: PageView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'renew-clinic') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    const matchedCatalog = PRICE_CATALOG.find((item) => item.serviceId === serviceId);
    if (matchedCatalog) {
      setPreselectedCatalogId(matchedCatalog.id);
    }
    if (serviceId === 'pediatric-neurology') {
      setPreselectedDoctorId('dr-karpova');
    } else if (serviceId === 'vertebrology') {
      setPreselectedDoctorId('dr-davletov');
    } else if (serviceId === 'neuro-diagnostics' || serviceId === 'rehabilitation') {
      setPreselectedDoctorId('dr-bekturov');
    } else {
      setPreselectedDoctorId('dr-suleimenova');
    }
    handleNavigateView('home', 'booking');
  };

  const handleSelectDoctorForBooking = (doctorId: string) => {
    setPreselectedDoctorId(doctorId);
    if (doctorId === 'dr-karpova') {
      setPreselectedCatalogId('p-4');
    } else if (doctorId === 'dr-suleimenova') {
      setPreselectedCatalogId('p-2');
    } else if (doctorId === 'dr-davletov') {
      setPreselectedCatalogId('p-9');
    } else {
      setPreselectedCatalogId('p-1');
    }
    handleNavigateView('home', 'booking');
  };

  const handleSelectPriceItemForBooking = (item: PriceItem) => {
    setPreselectedCatalogId(item.id);
    if (item.serviceId === 'pediatric-neurology') {
      setPreselectedDoctorId('dr-karpova');
    } else if (item.serviceId === 'vertebrology') {
      setPreselectedDoctorId('dr-davletov');
    } else if (item.serviceId === 'neuro-diagnostics' || item.serviceId === 'rehabilitation') {
      setPreselectedDoctorId('dr-bekturov');
    }
    handleNavigateView('home', 'booking');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

      {activeView === 'renew-clinic' ? (
        <>
          <RenewClinicPage
            onBackHome={() => handleNavigateView('home', 'hero')}
            onBookClick={() => handleNavigateView('home', 'booking')}
          />
          <ContactsSection onNavigateView={handleNavigateView} />
        </>
      ) : (
        <main>
          {/* 1. Hero */}
          <HeroSection
            onBookClick={() => handleNavigateView('home', 'booking')}
            onOpenClinicPage={() => handleNavigateView('renew-clinic')}
          />

          {/* 2. Описание услуг */}
          <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />

          {/* 3. Врачи клиники */}
          <DoctorsSection onSelectDoctorForBooking={handleSelectDoctorForBooking} />

          {/* 4. Каталог и прайс-лист */}
          <PricingSection onSelectPriceItemForBooking={handleSelectPriceItemForBooking} />

          {/* 5. История компании */}
          <HistorySection onOpenClinicPage={() => handleNavigateView('renew-clinic')} />

          {/* 6. Отзывы пациентов */}
          <ReviewsSection />

          {/* 7. Онлайн-запись на приём */}
          <BookingSection
            preselectedCatalogId={preselectedCatalogId}
            preselectedDoctorId={preselectedDoctorId}
          />

          {/* 8. Контакты, адрес Ерниязова 5 и подвал */}
          <ContactsSection onNavigateView={handleNavigateView} />
        </main>
      )}
    </div>
  );
}
