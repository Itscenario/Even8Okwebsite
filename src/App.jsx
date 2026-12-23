import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import ServicesBento from './components/ServicesBento';
import EventTechSection from './components/EventTechSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import FeaturedEventsSection from './components/FeaturedEventsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ProcessSection from './components/ProcessSection';
import EventTypesSection from './components/EventTypesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LegalPage from './components/LegalPage';
import { BRAND } from './data/even8okData';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy-policy' || clean === '/terms-and-conditions') {
    return clean;
  }
  return '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedEventType, setSelectedEventType] = useState('Corporate Conferences');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/privacy-policy') {
      document.title = 'Privacy Policy — EVEN8OK';
    } else if (currentPath === '/terms-and-conditions') {
      document.title = 'Terms and Conditions — EVEN8OK';
    } else {
      document.title = 'EVEN8OK — Corporate Event Management & Conference Production';
    }
  }, [currentPath]);

  const navigateTo = (path, hash = '') => {
    const normalized = normalizePath(path);
    const targetUrl = normalized + hash;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(normalized);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlanEvent = (eventType) => {
    if (eventType) {
      setSelectedEventType(eventType);
    }
    if (currentPath !== '/') {
      navigateTo('/', '#contact-us');
      return;
    }
    const el = document.querySelector('#contact-us');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080A0F] text-[#0F172A]">
      <Navbar onPlanEvent={() => handlePlanEvent()} onNavigate={navigateTo} />

      <main id="content">
        {currentPath === '/privacy-policy' ? (
          <LegalPage
            type="privacy"
            onNavigate={navigateTo}
            onPlanEvent={() => handlePlanEvent()}
          />
        ) : currentPath === '/terms-and-conditions' ? (
          <LegalPage
            type="terms"
            onNavigate={navigateTo}
            onPlanEvent={() => handlePlanEvent()}
          />
        ) : (
          <>
            <HeroSection onPlanEvent={() => handlePlanEvent()} />
            <AboutSection onPlanEvent={() => handlePlanEvent()} />
            <AchievementsSection />
            <ServicesBento onSelectService={(service) => handlePlanEvent(service)} />
            <EventTechSection />
            <WhyChooseUsSection onPlanEvent={() => handlePlanEvent()} />
            <FeaturedEventsSection onPlanEvent={(cat) => handlePlanEvent(cat)} />
            <TestimonialsSection />
            <ProcessSection />
            <EventTypesSection onSelectEventType={(type) => handlePlanEvent(type)} />
            <ContactSection
              selectedEventType={selectedEventType}
              onEventTypeChange={setSelectedEventType}
            />
          </>
        )}
      </main>

      <Footer
        onMakePayment={() => setPaymentModalOpen(true)}
        onNavigate={navigateTo}
      />
      <WhatsAppButton onPlanEvent={() => handlePlanEvent()} />

      {/* Make Payment Information Modal */}
      {paymentModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPaymentModalOpen(false)}
        >
          <div
            className="max-w-md w-full rounded-3xl bg-[#0F131B] border border-white/15 p-7 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold">Make Payment — {BRAND.name}</h3>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                aria-label="Close payment dialog"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F97316] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-white/75 leading-relaxed mb-5">
              For invoice settlements, delegate fee payments, or corporate advance bookings with{' '}
              <strong>{BRAND.legalName}</strong>, please request your official payment link or
              proforma invoice via our enquiry desk.
            </p>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-xs text-white/70 mb-6">
              <p className="font-semibold text-white mb-1">Registered Office</p>
              <p>{BRAND.address}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setPaymentModalOpen(false);
                  handlePlanEvent();
                }}
                className="flex-1 py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Request Payment Link
              </button>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                className="px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
