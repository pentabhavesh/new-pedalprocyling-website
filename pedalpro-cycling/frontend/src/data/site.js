import site from '../../../shared/siteData.json';
import { resolveFaqs } from '../../../shared/seo.js';

export default site;
export { resolveFaqs };

export const cycleById = Object.fromEntries(site.cycles.map((c) => [c.id, c]));
export const hours = site.business.hours.display;

// Full class strings so Tailwind can detect them.
export const theme = {
  gear:    { text: 'text-sky-400',    soft: 'bg-sky-500/10 border-sky-400/30 text-sky-300',          grad: 'from-sky-500 to-blue-600',      ring: 'ring-sky-400/60 border-sky-400/60',   glow: 'shadow-sky-500/20',    hex: '#38bdf8' },
  nongear: { text: 'text-emerald-400', soft: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300', grad: 'from-emerald-500 to-teal-600',  ring: 'ring-emerald-400/60 border-emerald-400/60', glow: 'shadow-emerald-500/20', hex: '#34d399' },
  ev:      { text: 'text-lime-300',   soft: 'bg-lime-400/10 border-lime-300/30 text-lime-200',        grad: 'from-lime-400 to-green-500',    ring: 'ring-lime-300/60 border-lime-300/60', glow: 'shadow-lime-400/20',   hex: '#bef264' },
  coaching:{ text: 'text-amber-400',  soft: 'bg-amber-500/10 border-amber-400/30 text-amber-300',     grad: 'from-amber-400 to-orange-500',  ring: 'ring-amber-400/60 border-amber-400/60', glow: 'shadow-amber-500/20', hex: '#fbbf24' },
};
