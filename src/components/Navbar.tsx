import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageView = 'home' | 'renew-clinic';

interface NavbarProps {
  activeView: PageView;
  onNavigateView: (view: PageView, sectionId?: string) => void;
}

export function Navbar({ activeView, onNavigateView }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'hero');
          }}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-sm"
        >
          Renew Clinic
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Основная навигация">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'services');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Услуги
          </a>
          <a
            href="#doctors"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'doctors');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Врачи
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'pricing');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Прайс
          </a>
          <a
            href="#history"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'history');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            История
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick('renew-clinic')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activeView === 'renew-clinic'
                ? 'text-teal-700 font-semibold underline underline-offset-4 decoration-teal-700'
                : 'hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300'
            }`}
          >
            Renew Clinic
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'booking')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            Записаться онлайн
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-slate-700" aria-label="Мобильное меню">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'services')}
              className="flex min-h-[44px] items-center px-2 text-left hover:text-teal-700"
            >
              Услуги
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'doctors')}
              className="flex min-h-[44px] items-center px-2 text-left hover:text-teal-700"
            >
              Врачи
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'pricing')}
              className="flex min-h-[44px] items-center px-2 text-left hover:text-teal-700"
            >
              Прайс
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'history')}
              className="flex min-h-[44px] items-center px-2 text-left hover:text-teal-700"
            >
              История
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('renew-clinic')}
              className={`flex min-h-[44px] items-center px-2 text-left ${
                activeView === 'renew-clinic' ? 'font-semibold text-teal-700' : 'hover:text-teal-700'
              }`}
            >
              Страница Renew Clinic
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'booking')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
            >
              Записаться онлайн
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
