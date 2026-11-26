import React, { useMemo, useState } from 'react';
import { Calculator, Calendar, Clock, User, Phone, AlertCircle, Minus, Plus, Bike, Zap, Gauge, ShieldCheck } from 'lucide-react';
import site, { theme } from '../data/site';
import { waLink, rentalMessage, isValidPhone, saveEnquiry } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

const typeIcon = { gear: Gauge, nongear: Bike, ev: Zap };
const today = () => new Date().toISOString().slice(0, 10);

/**
 * Price calculator used on EVERY page.
 * defaultType: 'gear' | 'nongear' | 'ev'
 */
export default function BookingCalculator({ defaultType = 'gear', title = 'Booking Price Calculator', subtitle = 'Pick your cycle and duration, see the price instantly, then enquire directly on WhatsApp.', note }) {
  const [typeId, setTypeId] = useState(defaultType);
  const [duration, setDuration] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const cycle = site.cycles.find((c) => c.id === typeId);
  const unit = duration === 2 ? cycle.price2 : cycle.price1;
  const total = unit * quantity;
  const t = theme[typeId];

  const link = useMemo(
    () => waLink(rentalMessage({ name, cycle: cycle.name, quantity, hours: duration, date, time, total })),
    [name, cycle, quantity, duration, date, time, total]
  );

  const onEnquire = (e) => {
    if (!name.trim()) { e.preventDefault(); return setError('Please enter your name.'); }
    if (!isValidPhone(phone)) { e.preventDefault(); return setError('Please enter a valid 10-digit Indian mobile number.'); }
    setError('');
    saveEnquiry({ type: 'rental', name, phone, details: { cycle: cycle.name, quantity, hours: duration, date, time, total, page: window.location.pathname } });
  };

  return (
    <section id="book" className="section relative scroll-mt-24 overflow-hidden bg-slate-900/40">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="container-x relative max-w-5xl">
        <div className="mb-8 text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
            <Calculator className="h-3.5 w-3.5" /> Instant Price Calculator
          </div>
          <h2 className="text-3xl font-black text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">{subtitle}</p>
          {note && <p className="mx-auto mt-2 max-w-xl text-xs text-amber-300/90">{note}</p>}
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* FORM */}
          <div className="card p-5 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-3">
            {error && (
              <div role="alert" className="mb-6 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" /> {error}
              </div>
            )}

            <p className="label">Cycle Type</p>
            <div className="mb-6 grid grid-cols-1 gap-2 min-[340px]:grid-cols-3 sm:gap-3">
              {site.cycles.map((c) => {
                const Icon = typeIcon[c.id];
                const active = c.id === typeId;
                return (
                  <button key={c.id} type="button" onClick={() => setTypeId(c.id)} aria-pressed={active}
                    className={`min-h-[84px] rounded-2xl border p-2.5 text-center transition sm:p-3 ${active ? `bg-slate-800 ring-2 ${theme[c.id].ring}` : 'border-slate-700 bg-slate-900 hover:border-slate-500'}`}>
                    <Icon className={`mx-auto mb-1.5 h-5 w-5 ${theme[c.id].text}`} />
                    <span className="block text-[11px] font-bold leading-tight text-white sm:text-xs">{c.name.replace(' (EV)', '')}</span>
                    <span className="mt-0.5 block text-[10px] text-slate-400">from ₹{c.price1}/hr</span>
                  </button>
                );
              })}
            </div>

            <div className="mb-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label"><Clock className="h-3.5 w-3.5 text-sky-400" /> Duration</p>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-900 p-1 ring-1 ring-slate-700">
                  {[1, 2].map((h) => (
                    <button key={h} type="button" onClick={() => setDuration(h)} aria-pressed={duration === h}
                      className={`min-h-[44px] rounded-lg py-2.5 text-sm font-bold transition ${duration === h ? 'bg-sky-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
                      {h} Hour{h > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="label">Quantity</p>
                <div className="flex items-center justify-between rounded-xl bg-slate-900 p-1 ring-1 ring-slate-700">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800"><Minus className="h-4 w-4" /></button>
                  <span className="text-base font-black text-white" aria-live="polite">{quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(20, q + 1))} className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
            </div>

            <div className="mb-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="calc-date" className="label"><Calendar className="h-3.5 w-3.5 text-sky-400" /> Preferred Date</label>
                <input id="calc-date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor="calc-time" className="label"><Clock className="h-3.5 w-3.5 text-sky-400" /> Preferred Time</label>
                <input id="calc-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="field" />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="calc-name" className="label"><User className="h-3.5 w-3.5 text-sky-400" /> Your Name</label>
                <input id="calc-name" type="text" autoComplete="name" placeholder="e.g. Rahul Sharma" value={name} onChange={(e) => setName(e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor="calc-phone" className="label"><Phone className="h-3.5 w-3.5 text-sky-400" /> Mobile (10 digits)</label>
                <input id="calc-phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="e.g. 9876543210" value={phone} onChange={(e) => setPhone(e.target.value)} className="field" />
              </div>
            </div>
          </div>

          {/* SUMMARY */}
          <aside className={`card relative flex flex-col justify-between overflow-hidden p-5 shadow-2xl sm:p-8 lg:col-span-2 ${t.glow}`}>
            <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${t.grad} opacity-20 blur-2xl`} />
            <div className="relative">
              <span className={`inline-block rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.soft}`}>{cycle.name}</span>
              <p className="mt-6 text-xs font-medium text-slate-400">Estimated Amount</p>
              <p className={`break-all font-display text-5xl font-black sm:text-6xl ${t.text}`} aria-live="polite">₹{total}</p>

              <dl className="mt-6 space-y-3 border-t border-slate-700/70 pt-5 text-sm">
                <div className="flex justify-between"><dt className="text-slate-400">Rate ({duration} hr)</dt><dd className="font-bold text-white">₹{unit}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-400">Cycles</dt><dd className="font-bold text-white">× {quantity}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-400">Helmet & lock</dt><dd className="font-bold text-emerald-400">Included</dd></div>
              </dl>
            </div>

            <div className="relative mt-8">
              <a href={link} onClick={onEnquire} target="_blank" rel="noopener noreferrer" className="btn-wa w-full min-h-[52px] py-4 text-base">
                <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
              </a>
              <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Estimated price only. Final confirmation is subject to availability on WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
