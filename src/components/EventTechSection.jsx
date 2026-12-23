import { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Printer,
  QrCode,
  Smartphone,
  Users,
} from 'lucide-react';
import { Reveal } from './Reveal';

const TECH_MODULES = [
  {
    id: 'registration',
    title: 'Event Registration',
    icon: ClipboardList,
    badge: 'Online & Mobile Forms',
    summary:
      'Custom branded registration portals with delegate category tiers, automated confirmation emails, and instant digital pass generation.',
    metrics: [
      { label: 'Form Completion', value: '98.4%' },
      { label: 'Pass Delivery', value: 'Instant' },
    ],
  },
  {
    id: 'qr-checkin',
    title: 'QR Check-in',
    icon: QrCode,
    badge: 'Sub-2s Verification',
    summary:
      'High-speed mobile scanning and self-service check-in kiosks that eliminate lobby queues during peak keynote arrivals.',
    metrics: [
      { label: 'Scan Latency', value: '< 1.2s' },
      { label: 'Offline Sync', value: 'Enabled' },
    ],
  },
  {
    id: 'badge-printing',
    title: 'Badge Printing',
    icon: Printer,
    badge: 'On-Demand Thermal Print',
    summary:
      'Automated on-spot badge printing triggered immediately upon QR scan with custom corporate branding, role color-coding, and session access.',
    metrics: [
      { label: 'Print Speed', value: '3 sec' },
      { label: 'Custom Templates', value: 'Multi-Tier' },
    ],
  },
  {
    id: 'attendee-management',
    title: 'Attendee Management',
    icon: Users,
    badge: 'Unified Delegate CRM',
    summary:
      'Centralized tracking of VIPs, speakers, sponsors, travel itineraries, room allocations, and dietary/hospitality preferences.',
    metrics: [
      { label: 'Live Roster', value: 'Real-Time' },
      { label: 'VIP Tagging', value: 'Automated' },
    ],
  },
  {
    id: 'event-apps',
    title: 'Event Applications',
    icon: Smartphone,
    badge: 'Delegate Companion App',
    summary:
      'Interactive schedules, speaker bios, push notifications, live session Q&A, polling, and exhibitor directory in every attendee’s pocket.',
    metrics: [
      { label: 'Agenda Sync', value: 'Live' },
      { label: 'Live Polling', value: 'Included' },
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting',
    icon: BarChart3,
    badge: 'Executive Analytics',
    summary:
      'Comprehensive post-event intelligence covering check-in velocity, hall occupancy, session dwell time, and sponsor lead exports.',
    metrics: [
      { label: 'Export Format', value: 'CSV / PDF' },
      { label: 'Session Heatmaps', value: 'Real-Time' },
    ],
  },
];

function TechScreenPreview({ activeId }) {
  if (activeId === 'registration') {
    return (
      <div className="grid md:grid-cols-5 gap-5 items-stretch">
        <div className="md:col-span-3 bg-white text-[#0F172A] rounded-2xl p-5 shadow-xl border border-slate-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#00528A]">
                EVEN8OK Registration Portal
              </p>
              <h4 className="font-display text-base font-bold">
                Annual Corporate Summit — Delegate Pass
              </h4>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
              Live Portal
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Full Name</span>
              <span className="font-semibold text-slate-800">Dr. Arvind Mehta</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Delegate Category</span>
              <span className="font-semibold text-[#00528A]">Keynote Faculty / VIP</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Organization</span>
              <span className="font-semibold text-slate-800">Apex MedTech India</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Workshops</span>
              <span className="font-semibold text-slate-800">Hall A + Gala Dinner</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between bg-[#080A0F] text-white rounded-xl px-4 py-3 text-xs">
            <span>Auto-Confirm &amp; QR e-Ticket Active</span>
            <span className="px-3 py-1 rounded-full bg-[#F97316] font-semibold">
              Pass Issued
            </span>
          </div>
        </div>
        <div className="md:col-span-2 bg-[#141A24] rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
              Instant Confirmation
            </p>
            <h5 className="font-display text-lg font-bold text-white mt-1">
              Automated e-Ticket
            </h5>
            <p className="text-xs text-white/60 mt-1">
              Delivered via Email &amp; WhatsApp immediately on registration.
            </p>
          </div>
          <div className="my-4 bg-white rounded-xl p-4 flex items-center gap-3 text-[#0F172A]">
            <div className="w-16 h-16 rounded-lg bg-slate-900 p-2 flex items-center justify-center shrink-0">
              <QrCode className="w-11 h-11 text-white" />
            </div>
            <div className="text-xs">
              <p className="font-bold">E8K-2026-0419</p>
              <p className="text-slate-500">VIP Delegate Pass</p>
              <span className="inline-block mt-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Verified QR
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeId === 'qr-checkin') {
    return (
      <div className="grid md:grid-cols-2 gap-5 items-stretch">
        <div className="bg-[#141A24] rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#009BD6]">
              Kiosk Scanner #04 — Main Lobby
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>
          <div className="my-5 rounded-2xl border-2 border-dashed border-[#F97316]/60 bg-[#0B0F17] p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-2xl bg-white p-3 flex items-center justify-center mb-3 shadow-lg">
              <QrCode className="w-16 h-16 text-[#080A0F]" />
            </div>
            <p className="font-display text-base font-bold text-white">
              QR Verified in 0.8s
            </p>
            <p className="text-xs text-white/65 mt-1">
              Triggering thermal badge print at Desk B...
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-white/70 border-t border-white/10 pt-3">
            <span>Checked In Today: 1,428 / 1,650</span>
            <span className="text-[#F97316] font-bold">86.5%</span>
          </div>
        </div>
        <div className="bg-white text-[#0F172A] rounded-2xl p-5 shadow-xl">
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
            Live Gate Scan Feed
          </h4>
          <div className="space-y-2.5 text-xs">
            {[
              { name: 'Priya Nair', tier: 'Speaker', gate: 'Gate A', time: '09:14:02' },
              { name: 'Rohan Malhotra', tier: 'Corporate VIP', gate: 'Desk 02', time: '09:14:05' },
              { name: 'Dr. Kavita Rao', tier: 'CME Delegate', gate: 'Kiosk 04', time: '09:14:08' },
              { name: 'Sandeep Kulkarni', tier: 'Exhibitor', gate: 'Expo Hall', time: '09:14:11' },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div>
                  <p className="font-bold text-slate-900">{row.name}</p>
                  <p className="text-slate-500">
                    {row.tier} &bull; {row.gate}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeId === 'badge-printing') {
    return (
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="bg-white text-[#0F172A] rounded-2xl p-6 shadow-2xl max-w-xs mx-auto w-full border-t-8 border-[#00528A]">
          <div className="flex items-center justify-between mb-4">
            <img src="/images/logo.png" alt="EVEN8OK" className="h-6 w-auto object-contain" />
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[#F97316] text-white">
              ALL ACCESS
            </span>
          </div>
          <div className="border-y border-slate-200 py-4 my-2">
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
              Delegate Credential
            </p>
            <h4 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
              Ananya Sharma
            </h4>
            <p className="text-xs font-semibold text-[#00528A] mt-0.5">
              VP — Corporate Strategy
            </p>
            <p className="text-xs text-slate-500">Horizon Healthcare Group</p>
          </div>
          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-slate-500">
              <p className="font-bold text-slate-800">Track A + Gala</p>
              <p>ID: E8K-8824</p>
            </div>
            <QrCode className="w-12 h-12 text-[#0F172A]" />
          </div>
        </div>
        <div className="bg-[#141A24] rounded-2xl p-6 border border-white/10 space-y-4">
          <h4 className="font-display text-xl font-bold text-white">
            High-Speed Onsite Badging
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">
            Zero pre-printed clutter. Badges print on demand in under 3 seconds as soon as a
            delegate scans their QR confirmation.
          </p>
          <ul className="space-y-2.5 text-xs text-white/85">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
              Color-coded ribbons for VIPs, Speakers, Media &amp; Exhibitors
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
              Encrypted QR code for session &amp; dining access control
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
              Instant walk-in registration &amp; duplicate badge protection
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (activeId === 'attendee-management') {
    return (
      <div className="bg-white text-[#0F172A] rounded-2xl p-5 shadow-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#00528A]">
              Delegate Command Console
            </p>
            <h4 className="font-display text-base font-bold">
              Attendee &amp; Hospitality Matrix
            </h4>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-semibold">1,650 Total</span>
            <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-[#EA580C] font-semibold">
              84 VIP Transfers
            </span>
          </div>
        </div>
        <div className="mt-4 space-y-2.5 text-xs">
          {[
            {
              name: 'Vikramaditya Sen',
              role: 'Keynote Speaker',
              hotel: 'Taj Palace • Rm 412',
              status: 'Checked In',
            },
            {
              name: 'Dr. Meera Deshmukh',
              role: 'Panel Chair',
              hotel: 'ITC Maurya • Rm 208',
              status: 'Badge Printed',
            },
            {
              name: 'Nikhil Kapoor',
              role: 'Sponsor Lead',
              hotel: 'Hyatt Regency • Rm 615',
              status: 'Flight Tracked',
            },
          ].map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-center p-3 rounded-xl bg-slate-50 border border-slate-100"
            >
              <span className="font-bold text-slate-900">{item.name}</span>
              <span className="text-slate-600">{item.role}</span>
              <span className="text-slate-500">{item.hotel}</span>
              <span className="justify-self-start sm:justify-self-end px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeId === 'event-apps') {
    return (
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="bg-[#0B0E14] border-4 border-slate-700 rounded-[2rem] p-4 max-w-[260px] mx-auto w-full shadow-2xl">
          <div className="w-14 h-1.5 bg-slate-700 rounded-full mx-auto mb-3" />
          <div className="bg-white text-[#0F172A] rounded-2xl p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00528A]">
                My Conference App
              </span>
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
            </div>
            <div className="rounded-xl bg-[#00528A] text-white p-3">
              <p className="text-[10px] uppercase opacity-75">Up Next • 10:30 AM</p>
              <p className="font-display text-xs font-bold mt-0.5">
                Opening Keynote — Grand Ballroom
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold">
              <div className="p-2 rounded-lg bg-slate-100 text-center">My QR Pass</div>
              <div className="p-2 rounded-lg bg-slate-100 text-center">Live Q&amp;A</div>
              <div className="p-2 rounded-lg bg-slate-100 text-center">Speakers</div>
              <div className="p-2 rounded-lg bg-slate-100 text-center">Floor Map</div>
            </div>
          </div>
        </div>
        <div className="bg-[#141A24] rounded-2xl p-6 border border-white/10 space-y-3">
          <h4 className="font-display text-xl font-bold text-white">
            Branded Delegate App Experience
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">
            Give every attendee real-time agenda updates, speaker profiles, interactive venue
            maps, live audience polling, and digital networking in one mobile hub.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="font-bold text-[#F97316]">Push Alerts</p>
              <p className="text-white/65 mt-0.5">Instant room &amp; stage announcements</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="font-bold text-[#009BD6]">Live Q&amp;A</p>
              <p className="text-white/65 mt-0.5">Moderated speaker questions</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#0F172A] rounded-2xl p-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#00528A]">
            Post-Event Intelligence
          </p>
          <h4 className="font-display text-base font-bold">
            Live Attendance &amp; Session Analytics
          </h4>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#F97316]/10 text-[#EA580C] text-xs font-bold">
          94.2% Turnout Rate
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <p className="font-display text-xl font-bold text-[#0F172A]">1,554</p>
          <p className="text-[11px] text-slate-500">Verified Check-ins</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <p className="font-display text-xl font-bold text-[#00528A]">18</p>
          <p className="text-[11px] text-slate-500">Tracked Sessions</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <p className="font-display text-xl font-bold text-[#F97316]">420+</p>
          <p className="text-[11px] text-slate-500">Booth Leads Scanned</p>
        </div>
      </div>
      {/* Clean Bar Visualization */}
      <div className="mt-5 space-y-2.5">
        {[
          { label: 'Keynote Plenary', pct: '96%' },
          { label: 'Scientific Track A', pct: '84%' },
          { label: 'Exhibition Pavilion Visits', pct: '89%' },
        ].map((bar) => (
          <div key={bar.label} className="text-xs">
            <div className="flex justify-between font-semibold mb-1">
              <span>{bar.label}</span>
              <span className="text-[#00528A]">{bar.pct}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00528A] to-[#F97316]"
                style={{ width: bar.pct }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EventTechSection() {
  const [activeId, setActiveId] = useState(TECH_MODULES[0].id);
  const activeModule = TECH_MODULES.find((m) => m.id === activeId) || TECH_MODULES[0];

  return (
    <section
      id="event-technology"
      className="relative bg-[#0B0E14] text-white py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              Technology-Driven Solutions
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08]">
              Event Technology Built for{' '}
              <span className="text-[#009BD6]">Zero-Friction Scale.</span>
            </h2>
          </div>
          <p className="text-white/65 max-w-md text-base leading-relaxed">
            Powered by our integrated IT &amp; software backbone, EVEN8OK unifies registration, QR
            check-in, badge printing, attendee management, event apps, and reporting.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Module Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {TECH_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isActive
                      ? 'bg-white/[0.09] border-[#F97316] shadow-[0_12px_32px_rgba(249,115,22,0.12)]'
                      : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#F97316] text-white'
                        : 'bg-white/10 text-[#009BD6]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-white">
                        {mod.title}
                      </h3>
                      <span className="text-[11px] font-semibold text-white/55">
                        {mod.badge}
                      </span>
                    </div>
                    {isActive && (
                      <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-relaxed">
                        {mod.summary}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Product Window */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-[#111722] shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden">
              {/* Browser Window Header */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#090C12] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/60 font-medium">
                  even8ok.com/tech/{activeModule.id}
                </div>
                <div className="flex gap-2">
                  {activeModule.metrics.map((m) => (
                    <span
                      key={m.label}
                      className="hidden sm:inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/80"
                    >
                      <span className="text-white/50">{m.label}:</span>
                      <strong className="text-[#F97316]">{m.value}</strong>
                    </span>
                  ))}
                </div>
              </div>

              {/* Screen Content */}
              <div className="p-5 sm:p-7">
                <TechScreenPreview activeId={activeId} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
