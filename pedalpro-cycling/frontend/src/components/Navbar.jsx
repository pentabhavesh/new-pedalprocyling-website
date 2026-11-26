import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import site from '../data/site';

const links = [
  { to: '/', label: 'Home', end: true },
  ...site.cycles.map((c) => ({ to: c.path, label: c.navLabel })),
  { to: site.coaching.path, label: site.coaching.navLabel },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goBook = (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const linkCls = ({ isActive }) =>
    `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${isActive ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'}`;

  return (
    <header className="fixed inset-x-0 top-2 z-50 mx-auto max-w-7xl px-3 sm:top-3 sm:px-4">
      <nav aria-label="Main navigation" className={`flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 sm:px-4 sm:py-2.5 shadow-2xl backdrop-blur-xl transition-all ${scrolled ? 'border-slate-600/60 bg-slate-900/90' : 'border-slate-700/50 bg-slate-900/60'}`}>
        <Link to="/" className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label="PedalPro Cycling home">
          <img src="/images/logo.jpg" alt="PedalPro Cycling logo" width="40" height="40" className="h-9 w-9 shrink-0 rounded-full border border-sky-500/30 object-cover sm:h-10 sm:w-10 transition group-hover:scale-105 group-hover:border-sky-400" />
          <div className="min-w-0 text-left leading-none">
            <span className="font-display text-lg font-black tracking-tight text-white">PEDAL<span className="text-sky-400">PRO</span></span>
            <span className="mt-0.5 hidden truncate text-[10px] font-medium uppercase tracking-widest text-slate-400 min-[280px]:block">Worli Seaface</span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/60 p-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>{l.label}</NavLink>
          ))}
        </div>

        <a href="#book" onClick={goBook} className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 lg:inline-flex">
          Book Now <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation" className="-mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mt-2 max-h-[calc(100svh-5.5rem)] space-y-1.5 overflow-y-auto overscroll-contain rounded-2xl border border-slate-800 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-2xl sm:p-4 lg:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>{l.label}</NavLink>
          ))}
          <a href="#book" onClick={goBook} className="mt-2 block rounded-xl bg-blue-600 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-blue-600/30">Book Now</a>
        </div>
      )}
    </header>
  );
}
