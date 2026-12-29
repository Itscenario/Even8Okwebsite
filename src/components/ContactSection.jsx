import { useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { BRAND, EVENT_TYPES } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function ContactSection({ selectedEventType, onEventTypeChange }) {
  const [mapMode, setMapMode] = useState('roadmap');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    eventDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'eventType') {
      onEventTypeChange(value);
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact-us"
      className="relative bg-white text-[#0F172A] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.08]">
            Let&apos;s Plan Your Next{' '}
            <span className="text-[#00528A]">Extraordinary Event.</span>
          </h2>
          <p className="text-slate-600 mt-4 text-base leading-relaxed">
            Share your event requirements and timelines. Our Noida-based corporate event team
            will respond with a tailored roadmap and venue/production consultation.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Professional Event Enquiry Form */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-200 bg-[#F6F7F9] p-7 sm:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">
                    Enquiry Received
                  </h3>
                  <p className="text-slate-600 max-w-md mb-6 text-sm sm:text-base leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. Your enquiry for{' '}
                    <strong>{selectedEventType}</strong>
                    {form.company ? ` (${form.company})` : ''} has been logged. Our EVEN8OK
                    event specialists will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onEventTypeChange('Corporate Conferences');
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        eventDate: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-3 rounded-full bg-[#080A0F] hover:bg-[#F97316] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Company Name *
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Organization / Association"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={selectedEventType}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                      >
                        {EVENT_TYPES.map((et) => (
                          <option key={et.name} value={et.name}>
                            {et.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Tentative Event Date
                      </label>
                      <div className="relative">
                        <input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          value={form.eventDate}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                        />
                        <Calendar className="w-4 h-4 text-slate-400 pointer-events-none hidden" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                    >
                      Event Brief &amp; Requirements *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Expected delegate count, preferred city/venue, technology or exhibition needs..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_rgba(249,115,22,0.3)] transition-all duration-300 cursor-pointer"
                  >
                    <span>Send Event Enquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right: Official Office Address & Embedded Google Map */}
          <Reveal delay={120} className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl bg-[#080A0F] text-white p-7 sm:p-8 shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#F97316]/15 border border-[#F97316]/30 flex items-center justify-center text-[#F97316] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F97316] mb-1">
                    Office Location
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {BRAND.legalName}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {BRAND.address}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 text-white/90 font-medium">
                  <User className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{BRAND.contactPerson}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-center gap-2 text-white/80 hover:text-[#F97316] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#009BD6] shrink-0" />
                    <span>{BRAND.phone}</span>
                  </a>
                  <a
                    href={BRAND.emailHref}
                    className="flex items-center gap-2 text-white/80 hover:text-[#F97316] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span className="truncate">{BRAND.email}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 text-white/75">
                  <Building2 className="w-4 h-4 text-[#009BD6] shrink-0" />
                  <span>Sector 75, Noida NCR</span>
                </div>
                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-white/75 hover:text-white transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>even8ok.com</span>
                </a>
              </div>
            </div>

            {/* Interactive Location Map Card */}
            <div
              id="office-location"
              className="flex-1 flex flex-col rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#F6F7F9] border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#F97316]" />
                  <span className="font-display text-xs sm:text-sm font-bold text-[#0F172A]">
                    Location Map
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setMapMode('roadmap')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                        mapMode === 'roadmap'
                          ? 'bg-[#080A0F] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapMode('satellite')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                        mapMode === 'satellite'
                          ? 'bg-[#080A0F] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      Satellite
                    </button>
                  </div>

                  <a
                    href={BRAND.mapsDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-[11px] font-bold transition-colors"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <iframe
                title="PV EVEN8OK LLP Office Location Map"
                src={mapMode === 'satellite' ? BRAND.mapsSatelliteUrl : BRAND.mapsEmbedUrl}
                className="w-full flex-1 min-h-[320px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
