import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { SERVICES } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function ServicesBento({ onSelectService }) {
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    if (!activeService) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeService]);

  const handlePlanFromModal = () => {
    if (!activeService) return;
    const title = activeService.title;
    setActiveService(null);
    onSelectService(title);
  };

  return (
    <section
      id="our-services"
      className="relative bg-[#F6F7F9] text-[#0F172A] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              Services
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.08]">
              Everything Your Event Needs{' '}
              <span className="text-[#00528A]">Under One Roof</span>
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-base leading-relaxed">
            Eight integrated practice areas engineered to take your corporate gathering from brief
            to standing ovation without vendor fragmentation.
          </p>
        </Reveal>

        {/* Interactive 4-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[minmax(285px,auto)]">
          {SERVICES.map((service, idx) => {
            const isHeroTile = idx === 0 || idx === 7;
            return (
              <Reveal
                key={service.id}
                delay={idx * 55}
                className={`${service.span} ${
                  idx === 0 ? 'lg:col-span-2 lg:row-span-2 min-h-[340px]' : ''
                } ${idx === 7 ? 'lg:col-span-2' : ''}`}
              >
                <article
                  onClick={() => setActiveService(service)}
                  className="group relative h-full w-full rounded-3xl overflow-hidden bg-[#080A0F] shadow-[0_12px_36px_rgba(15,23,42,0.08)] cursor-pointer flex flex-col justify-between gap-4 p-5 sm:p-6"
                >
                  {/* Photography */}
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Cinematic Gradient Overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,10,15,0.22) 0%, rgba(8,10,15,0.62) 52%, rgba(8,10,15,0.95) 100%)',
                    }}
                  />

                  {/* Top Row: Tag & Arrow */}
                  <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {service.tag}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveService(service);
                      }}
                      aria-label={`View details about ${service.title}`}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-300 cursor-pointer shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  {/* Bottom Content */}
                  <div className="relative z-10">
                    <h3
                      className={`font-display font-bold text-white leading-snug mb-1.5 ${
                        isHeroTile ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[22px]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-2 mb-3">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      {service.deliverables.map((d) => (
                        <span
                          key={d}
                          className="text-[11px] font-medium text-white/85 bg-white/10 border border-white/15 rounded-md px-2.5 py-0.5 backdrop-blur-sm"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Explanation Popup Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveService(null)}
        >
          <div
            className={`animate-modal-in relative ${
              activeService.deliveryGroups ? 'max-w-3xl' : 'max-w-2xl'
            } w-full rounded-3xl bg-[#0F131B] border border-white/15 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden my-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero Image Header */}
            <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#080A0F]">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,10,15,0.35) 0%, rgba(15,19,27,0.72) 58%, #0F131B 100%)',
                }}
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#080A0F]/75 backdrop-blur-md border border-white/20 hover:bg-[#F97316] hover:border-[#F97316] flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F97316]/20 border border-[#F97316]/40 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F97316] mb-2.5">
                  <Sparkles className="w-3 h-3" />
                  {activeService.tag}
                </span>
                <h3
                  id="service-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                >
                  {activeService.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 pt-4 space-y-6">
              <div>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {activeService.overview}
                </p>
              </div>

              {/* What We Deliver */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#009BD6] mb-3.5">
                  What We Deliver
                </p>
                {activeService.deliveryGroups ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeService.deliveryGroups.map((group) => (
                      <div
                        key={group.title}
                        className={`rounded-xl bg-white/[0.03] border border-white/10 p-4 ${
                          group.fullWidth ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <h4 className="font-display text-xs sm:text-sm font-bold text-white mb-2.5">
                          {group.title}
                        </h4>
                        <ul className="space-y-1.5">
                          {group.items.map((item) => {
                            const [lead, ...rest] = item.split(' – ');
                            return (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-white/80 leading-relaxed"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                                <span>
                                  {rest.length > 0 ? (
                                    <>
                                      <strong className="text-white font-semibold">{lead}</strong>
                                      {' – '}
                                      {rest.join(' – ')}
                                    </>
                                  ) : (
                                    item
                                  )}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.highlights.map((point) => {
                      const [lead, ...rest] = point.split(' – ');
                      return (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                          <span>
                            {rest.length > 0 ? (
                              <>
                                <strong className="text-white font-semibold">{lead}</strong>
                                {' – '}
                                {rest.join(' – ')}
                              </>
                            ) : (
                              point
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Ideal For Chips */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50 mb-2.5">
                  Ideal For
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeService.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 text-sm font-semibold text-white/85 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handlePlanFromModal}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold shadow-lg shadow-[#F97316]/25 transition-all cursor-pointer"
                >
                  <span>Enquire About {activeService.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
