import { ArrowUpRight, CreditCard, Mail, MapPin, Phone, Share2, User } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES } from '../data/even8okData';

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export default function Footer({ onMakePayment, onNavigate }) {
  const handleSectionLink = (e, hash) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/', hash);
    }
  };

  return (
    <footer className="bg-[#080A0F] text-white">
      {/* Pre-Footer Make Payment Band (from #make-pyment on even8ok.com) */}
      <div className="border-t border-white/10 bg-[#0F131B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316] mb-1.5">
                Seamless Client Settlement
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Bringing people together through extraordinary events.
              </h3>
            </div>
            <button
              type="button"
              onClick={onMakePayment}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm shadow-[0_10px_28px_rgba(249,115,22,0.35)] transition-all cursor-pointer shrink-0"
            >
              <CreditCard className="w-4 h-4" />
              <span>Make Payment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <div className="inline-block bg-white rounded-2xl px-4 py-2">
                <img
                  src={BRAND.logo}
                  alt="EVEN8OK — Let your imagination fly"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                EVEN8OK ({BRAND.legalName}) transforms corporate conferences, medical
                summits, exhibitions, and brand launches into unforgettable live and hybrid
                experiences.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="EVEN8OK Instagram"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-[#F97316] hover:border-[#F97316] flex items-center justify-center text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="#contact-us"
                  aria-label="EVEN8OK YouTube"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-[#009BD6] hover:border-[#009BD6] flex items-center justify-center text-white transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="#contact-us"
                  aria-label="EVEN8OK Social"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-[#00528A] hover:border-[#00528A] flex items-center justify-center text-white transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white/45 mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleSectionLink(e, link.href)}
                      className="text-white/75 hover:text-[#F97316] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white/45 mb-5">
                Our Services
              </h4>
              <ul className="space-y-3 text-sm">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#our-services"
                      onClick={(e) => handleSectionLink(e, '#our-services')}
                      className="text-white/75 hover:text-[#F97316] transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white/45 mb-5">
                Contact Information
              </h4>
              <div className="space-y-4 text-sm text-white/75">
                <div className="flex items-center gap-3 text-white font-medium">
                  <User className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{BRAND.contactPerson}</span>
                </div>
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3 hover:text-[#F97316] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#009BD6] shrink-0" />
                  <span>{BRAND.phone}</span>
                </a>
                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-3 hover:text-[#F97316] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{BRAND.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                  <p className="leading-relaxed">{BRAND.address}</p>
                </div>
                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href="#office-location"
                    onClick={(e) => handleSectionLink(e, '#office-location')}
                    className="inline-flex items-center gap-1.5 text-[#009BD6] font-semibold hover:text-[#F97316] transition-colors"
                  >
                    <span>View Location Map</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact-us"
                    onClick={(e) => handleSectionLink(e, '#contact-us')}
                    className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#F97316] transition-colors"
                  >
                    <span>Request a Proposal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>
              Copyright &copy; 2026 <strong className="text-white">EVEN8OK</strong>. All rights
              reserved. Powered &amp; Designed by{' '}
              <a
                href={BRAND.itScenarioUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#009BD6] hover:text-[#F97316] font-semibold transition-colors"
              >
                ITScenario
              </a>
            </p>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('/privacy-policy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('/terms-and-conditions')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
