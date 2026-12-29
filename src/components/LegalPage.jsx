import { ArrowLeft, ArrowUpRight, Calendar, FileText, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/even8okData';
import { PRIVACY_POLICY, TERMS_AND_CONDITIONS } from '../data/legalData';

export default function LegalPage({ type = 'privacy', onNavigate, onPlanEvent }) {
  const doc = type === 'terms' ? TERMS_AND_CONDITIONS : PRIVACY_POLICY;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F6F7F9] text-[#0F172A]">
      {/* Cinematic Legal Hero Header */}
      <section className="relative bg-[#080A0F] text-white pt-32 pb-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />
        <div
          className="absolute -top-24 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('/', '#home')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/75 hover:text-[#F97316] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to EVEN8OK Home</span>
            </button>

            {/* Switcher between Privacy Policy & Terms */}
            <div className="inline-flex rounded-full bg-white/5 border border-white/15 p-1">
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  type === 'privacy'
                    ? 'bg-[#F97316] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/terms-and-conditions')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  type === 'terms'
                    ? 'bg-[#F97316] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Terms &amp; Conditions</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              {BRAND.name} &bull; Perfectly Planned. Flawlessly Executed.
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] mb-5">
              {doc.title}
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-8">
              From corporate conferences to large-scale events, EVEN8OK transforms ideas into
              memorable experiences with precision, creativity, and seamless execution.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onPlanEvent()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold shadow-lg transition-colors cursor-pointer"
              >
                <span>Plan Your Event</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/', '#contact-us')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Talk to Experts</span>
              </button>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/65 ml-auto">
                <Calendar className="w-4 h-4 text-[#009BD6]" />
                Effective Date: {doc.effectiveDate}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Document Body */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00528A] mb-4">
                  Document Sections
                </p>
                <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                  {doc.sections.map((sec) => (
                    <button
                      key={sec.number}
                      type="button"
                      onClick={() => scrollToSection(`section-${sec.number}`)}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-[#F6F7F9] transition-colors flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#F6F7F9] text-[#F97316] font-display font-bold text-xs flex items-center justify-center shrink-0">
                        {sec.number}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </button>
                  ))}
                </nav>

                <div className="mt-6 pt-5 border-t border-slate-200 text-xs text-slate-500 space-y-1">
                  <p>
                    <strong className="text-slate-800">Effective Date:</strong>{' '}
                    {doc.effectiveDate}
                  </p>
                  <p>
                    <strong className="text-slate-800">Last Updated:</strong>{' '}
                    {doc.lastUpdated}
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Reading Pane */}
            <div className="lg:col-span-8 space-y-6">
              {/* Intro Card */}
              <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm space-y-4">
                {doc.intro.map((para) => (
                  <p key={para} className="text-base text-slate-700 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Numbered Sections */}
              {doc.sections.map((sec) => (
                <article
                  key={sec.number}
                  id={`section-${sec.number}`}
                  className="scroll-mt-28 rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-xl bg-[#080A0F] text-[#F97316] font-display text-sm font-bold flex items-center justify-center shrink-0">
                      {sec.number}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                      {sec.title}
                    </h2>
                  </div>

                  {sec.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4 last:mb-0"
                    >
                      {para}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="my-4 grid sm:grid-cols-2 gap-2.5">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-slate-700 bg-[#F6F7F9] border border-slate-200/70 rounded-xl px-3.5 py-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.afterParagraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4"
                    >
                      {para}
                    </p>
                  ))}

                  {sec.isContact && (
                    <div className="mt-5 rounded-2xl bg-[#080A0F] text-white p-6 space-y-3">
                      <p className="font-display text-lg font-bold text-white">
                        Even8OK ({BRAND.legalName})
                      </p>
                      <p className="text-sm text-white/85">
                        Contact Person: {BRAND.contactPerson} &bull;{' '}
                        <a href={BRAND.phoneHref} className="hover:text-[#F97316] transition-colors">
                          {BRAND.phone}
                        </a>{' '}
                        &bull;{' '}
                        <a href={BRAND.emailHref} className="hover:text-[#F97316] transition-colors">
                          {BRAND.email}
                        </a>
                      </p>
                      <div className="flex items-start gap-2.5 text-sm text-white/80">
                        <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                        <span>{BRAND.address}</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-white/65">
                        <span>Website: https://even8ok.com/</span>
                        <span>Last Updated: {doc.lastUpdated}</span>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
