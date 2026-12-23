import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Building2,
  Globe,
  Handshake,
  Landmark,
  Layers,
  Mic2,
  Presentation,
  Rocket,
  Stethoscope,
  Store,
  Users,
  Video,
} from 'lucide-react';
import { EVENT_TYPES } from '../data/even8okData';
import { Reveal } from './Reveal';

const GROUPS = ['All', 'Corporate', 'Executive', 'Healthcare', 'Expo', 'Digital', 'Institutional'];

const ICON_MAP = {
  'Corporate Conferences': Mic2,
  'Business Summits': Building2,
  'Medical Conferences': Stethoscope,
  'Dealer Meets': Handshake,
  'Annual Meetings': Users,
  'Award Ceremonies': Award,
  'Product Launches': Rocket,
  'Training Programs': Presentation,
  'Leadership Meets': Building2,
  'Trade Shows': Store,
  Exhibitions: Layers,
  'Hybrid Events': Video,
  'Virtual Conferences': Globe,
  'Networking Events': Users,
  'Government Events': Landmark,
  'Association Conferences': Landmark,
};

export default function EventTypesSection({ onSelectEventType }) {
  const [filter, setFilter] = useState('All');

  const visibleTypes =
    filter === 'All'
      ? EVENT_TYPES
      : EVENT_TYPES.filter((et) => et.group === filter);

  return (
    <section
      id="event-type"
      className="relative bg-[#F6F7F9] text-[#0F172A] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              Event Types
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.08]">
              Events We Deliver
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFilter(g)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filter === g
                    ? 'bg-[#080A0F] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-[#F97316] hover:text-[#0F172A]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleTypes.map((item, idx) => {
            const Icon = ICON_MAP[item.name] || Building2;
            return (
              <Reveal key={item.name} delay={Math.min(idx * 30, 300)}>
                <button
                  type="button"
                  onClick={() => onSelectEventType(item.name)}
                  className="group w-full h-full text-left p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-[#F97316] hover:shadow-[0_14px_36px_rgba(15,23,42,0.08)] transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F6F7F9] group-hover:bg-[#F97316]/10 flex items-center justify-center text-[#00528A] group-hover:text-[#F97316] shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block">
                        {item.group}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#0F172A] truncate">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#F97316] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
