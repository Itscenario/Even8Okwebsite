import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND } from '../data/even8okData';

export default function WhatsAppButton({ onPlanEvent }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl bg-[#0F131B] text-white border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)] p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]" />
              <p className="font-display text-sm font-bold">EVEN8OK Concierge</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick enquiry"
              className="text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-white/75 leading-relaxed mb-4">
            Planning a corporate conference, exhibition, or medical summit? Share your event
            date &amp; city and our Noida team will reach right back.
          </p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onPlanEvent();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#080A0F] font-bold text-xs transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Start Quick Event Enquiry</span>
            </button>
            <a
              href={BRAND.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 text-xs font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Call {BRAND.phone} ({BRAND.contactPerson})</span>
            </a>
            <a
              href={BRAND.emailHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F97316]" />
              <span>{BRAND.email}</span>
            </a>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs font-medium transition-colors"
            >
              <span>Message on Instagram @even8_ok</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Enquiry"
        className="group flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#080A0F] font-bold text-sm shadow-[0_14px_34px_rgba(37,211,102,0.38)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">Enquire Now</span>
      </button>
    </div>
  );
}
