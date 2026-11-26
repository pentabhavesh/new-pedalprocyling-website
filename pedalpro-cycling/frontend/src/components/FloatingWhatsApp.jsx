import React from 'react';
import site from '../data/site';
import { waLink } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

export default function FloatingWhatsApp() {
  return (
    <a href={waLink('Hi PedalPro Cycling, I have an enquiry.')} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${site.business.name} on WhatsApp`}
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))', left: 'max(1rem, env(safe-area-inset-left))' }}
      className="group fixed z-40">
      <span className="absolute inset-0 animate-pulseRing rounded-full bg-emerald-500" />
      <span className="relative flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition group-hover:scale-110 group-hover:bg-emerald-500">
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </a>
  );
}
