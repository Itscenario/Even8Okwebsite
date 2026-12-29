import { useEffect, useRef, useState } from 'react';
import { CalendarDays, UserPlus, Search, ScanLine, Printer, Sparkles, Pause, Play } from 'lucide-react';

const REGOK_SCENES = [
  { start: 0, title: 'Choose an event', icon: CalendarDays,
    description: 'Select the event to open its registration desk.' },
  { start: 2.25, title: 'Spot Registration', icon: UserPlus,
    description: 'Add member and contact details, record payment and confirm registration.' },
  { start: 12.25, title: 'Find an attendee', icon: Search,
    description: 'Search by name or registration number, or filter by member type.' },
  { start: 15, title: 'Scan a QR code', icon: ScanLine,
    description: 'Point the phone camera at the attendee’s code to look up their badge.' },
  { start: 17, title: 'Preview and print', icon: Printer,
    description: 'Check the attendee’s name and badge details before tapping Print badge.' },
];

export default function RegokPhoneShowcase() {
  const player = useRef(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let wasVisible = false;
    let resume = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        wasVisible = true;
        if (resume) video.play().catch(() => setIsPlaying(false));
      } else if (wasVisible) {
        resume = !video.paused;
        video.pause();
        wasVisible = false;
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    const video = player.current;
    if (video.paused) video.play().catch(() => setIsPlaying(false));
    else video.pause();
  }

  return (
    <div className="grid md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-6 flex justify-center">
        <div className="w-full max-w-[254px] rounded-[2.4rem] bg-gradient-to-br from-slate-400 via-slate-800 to-slate-500 p-[2px] shadow-[0_16px_65px_rgba(157,204,74,0.18)]">
          <video
            ref={player}
            className="block w-full aspect-[576/1192] rounded-[2.3rem] border-[6px] border-black bg-black object-cover"
            src="/regok-demo.mp4" poster="/regok-demo.jpg"
            aria-label="RegOK spot registration and badge printing walkthrough"
            muted loop playsInline preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={({ currentTarget }) =>
              setSceneIdx(REGOK_SCENES.findLastIndex(scene => scene.start <= currentTarget.currentTime))
            }
          />
        </div>
      </div>
      <div className="md:col-span-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6F674]">
              <Sparkles className="w-3 h-3" />
              RegOK App Walkthrough
            </span>
            <h4 className="font-display text-xl font-bold text-white mt-0.5">
              From Walk-In to Badge
            </h4>
          </div>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <div className="flex gap-1.5" aria-hidden="true">
          {REGOK_SCENES.map((scene, idx) => (
            <span key={scene.start} className={`h-1 flex-1 rounded-full transition-colors ${idx <= sceneIdx ? 'bg-[#D6F674]' : 'bg-white/15'}`} />
          ))}
        </div>
        <div className="space-y-2">
          {REGOK_SCENES.map((scene, idx) => {
            const SceneIcon = scene.icon;
            const isActive = idx === sceneIdx;
            return (
              <button
                key={scene.start}
                aria-pressed={isActive}
                type="button"
                onClick={() => { player.current.currentTime = scene.start; setSceneIdx(idx); }}
                className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D6F674]/15 to-[#D6F674]/5 border-[#D6F674]/70 shadow-[0_8px_28px_rgba(184,224,76,0.08)]'
                    : 'bg-[#141A24]/70 border-white/10 hover:bg-white/[0.06]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#D6F674] text-[#0D1E29]'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  <SceneIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-white">
                      0{idx + 1}. {scene.title}
                    </span>
                    <span className="text-[10px] font-semibold text-white/55">
                      0:{String(Math.floor(scene.start)).padStart(2, '0')}
                    </span>
                  </div>
                  {isActive && (
                    <p className="text-xs text-white/70 mt-1 leading-relaxed">
                      {scene.description}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
