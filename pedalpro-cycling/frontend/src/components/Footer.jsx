import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import site from '../data/site';
import { InstagramIcon } from './Icons';

export default function Footer() {
  const b = site.business;
  return (
    <footer id="contact" className="border-t border-pedal-cardBorder bg-pedal-cardBg/60 text-sm text-slate-400">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 sm:py-16 md:grid-cols-4">
        <div className="space-y-4 sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="PedalPro Cycling logo" width="44" height="44" loading="lazy" className="h-11 w-11 rounded-full object-cover" />
            <h2 className="font-display text-lg font-extrabold text-white">{b.name}</h2>
          </div>
          <p className="leading-relaxed">{b.tagline}</p>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-white">Visit Us</h3>
          <p className="flex items-start gap-3 text-slate-300"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" /> {b.address.street}, {b.address.locality} {b.address.postalCode}</p>
          <p className="flex items-center gap-3 text-slate-300"><Clock className="h-4 w-4 shrink-0 text-sky-400" /> {b.hours.display}</p>
          <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-sky-400 hover:underline">Open in Google Maps <ExternalLink className="h-3 w-3" /></a>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-white">Contact</h3>
          <a href={`tel:${b.phone}`} className="flex items-center gap-3 text-slate-300 transition hover:text-white"><Phone className="h-4 w-4 text-emerald-400" /> {b.phoneDisplay}</a>
          <a href={`mailto:${b.email}`} className="flex items-center gap-3 break-all text-slate-300 transition hover:text-white"><Mail className="h-4 w-4 text-sky-400" /> {b.email}</a>
          <a href={b.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-slate-300 transition hover:text-pink-400"><InstagramIcon className="h-4 w-4 text-pink-500" /> {b.instagramHandle}</a>
        </div>

        <nav aria-label="Footer" className="space-y-3">
          <h3 className="font-display text-base font-extrabold text-white">Explore</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="inline-block py-1.5 transition hover:text-white">Home</Link></li>
            {site.cycles.map((c) => <li key={c.id}><Link to={c.path} className="inline-block py-1.5 transition hover:text-white">{c.name} Rental</Link></li>)}
            <li><Link to={site.coaching.path} className="inline-block py-1.5 transition hover:text-white">Cycling Coaching</Link></li>
          </ul>
        </nav>
      </div>

      <div className="container-x border-t border-pedal-cardBorder py-6 text-center text-xs text-slate-500">
        <p>Cycle on rent at Worli Seaface · Worli Promenade · Mumbai · Gear, Non-Gear & Electric cycles · Cycling coaching</p>
        <p className="mt-1">© {new Date().getFullYear()} {b.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
