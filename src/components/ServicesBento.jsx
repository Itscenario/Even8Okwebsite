import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function ServicesBento({ onSelectService }) {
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[270px]">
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
                  onClick={() => onSelectService(service.title)}
                  className="group relative h-full w-full rounded-3xl overflow-hidden bg-[#080A0F] shadow-[0_12px_36px_rgba(15,23,42,0.08)] cursor-pointer"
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
                        'linear-gradient(180deg, rgba(8,10,15,0.18) 0%, rgba(8,10,15,0.58) 52%, rgba(8,10,15,0.94) 100%)',
                    }}
                  />

                  {/* Top Row: Tag & Arrow */}
                  <div className="relative z-10 flex items-center justify-between p-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {service.tag}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                    <h3
                      className={`font-display font-bold text-white mb-2 ${
                        isHeroTile ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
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
    </section>
  );
}
