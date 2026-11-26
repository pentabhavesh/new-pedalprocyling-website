import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, Mail, ArrowRight, GraduationCap, Bike, Smile, UserRound, Settings2, HeartPulse, Users, Send, AlertCircle, CheckCircle2, MapPin, Clock } from 'lucide-react';
import site, { resolveFaqs, hours } from '../data/site';
import { waLink, isValidPhone, saveEnquiry } from '../utils/whatsapp';
import BookingCalculator from '../components/BookingCalculator';
import Gallery from '../components/Gallery';
import FaqList from '../components/FaqList';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';

const icons = { Bike, Smile, UserRound, Settings2, HeartPulse, Users };

function CoachCard() {
  const { coach } = site.coaching;
  const photo = site.coaching.images[0];
  return (
    <div className="card relative overflow-hidden border-amber-400/20 p-0 shadow-2xl shadow-amber-500/10">
      <div className="relative h-64">
        <img src={photo.src} onError={(e) => { if (!e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = '1'; e.currentTarget.src = photo.fallback; } }} alt={photo.alt} fetchpriority="high" width="520" height="256" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-pedal-cardBg via-pedal-cardBg/20 to-transparent" />
      </div>
      <div className="relative -mt-10 p-5 sm:p-7">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-300"><GraduationCap className="h-3.5 w-3.5" /> Your Coach</span>
        <h2 className="text-2xl font-black text-white">{coach.name}</h2>
        <p className="text-sm font-medium text-amber-400">{coach.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{coach.bio}</p>

        <div className="mt-5 space-y-2.5 text-sm">
          <a href={`tel:${coach.phone}`} className="flex items-center gap-3 rounded-xl bg-slate-900/70 px-4 py-3 text-slate-200 transition hover:bg-slate-800"><Phone className="h-4 w-4 text-emerald-400" /> <span className="font-semibold">{coach.phoneDisplay}</span></a>
          <a href={`mailto:${coach.email}`} className="flex items-center gap-3 break-all rounded-xl bg-slate-900/70 px-4 py-3 text-slate-200 transition hover:bg-slate-800"><Mail className="h-4 w-4 shrink-0 text-sky-400" /> {coach.email}</a>
          <p className="flex items-center gap-3 px-1 text-slate-400"><MapPin className="h-4 w-4 shrink-0 text-amber-400" /> Worli Seaface, Mumbai</p>
          <p className="flex items-center gap-3 px-1 text-slate-400"><Clock className="h-4 w-4 shrink-0 text-amber-400" /> Morning &amp; evening batches</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
          <a href={`tel:${coach.phone}`} className="btn-ghost"><Phone className="h-4 w-4" /> Call Coach</a>
          <a href={waLink('Hi, I want to know about cycling coaching at Worli Seaface.', coach.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

function EnquiryForm() {
  const { coach } = site.coaching;
  const [f, setF] = useState({ name: '', phone: '', who: 'Adult', level: 'Never rode a cycle', slot: 'Morning' });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr('Please enter the learner or parent name.');
    if (!isValidPhone(f.phone)) return setErr('Please enter a valid 10-digit Indian mobile number.');
    setErr('');
    saveEnquiry({ type: 'coaching', name: f.name, phone: f.phone, details: { who: f.who, level: f.level, slot: f.slot } });
    const msg = `Hi Coach, I want to join cycling coaching at Worli Seaface.\n• Name: ${f.name}\n• Learner: ${f.who}\n• Level: ${f.level}\n• Preferred slot: ${f.slot}\n• Mobile: ${f.phone}\nPlease share batch timings and fees.`;
    window.open(waLink(msg, coach.whatsapp), '_blank', 'noopener');
    setSent(true);
  };

  const Select = ({ id, label, options }) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} value={f[id]} onChange={set(id)} className="field">{options.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  );

  return (
    <form onSubmit={submit} className="card p-5 shadow-2xl sm:p-8" noValidate>
      <h3 className="text-xl font-extrabold text-white">Book Your First Session</h3>
      <p className="mt-1 text-sm text-slate-400">Fill this in - it opens WhatsApp with your details for the coach.</p>
      {err && <div role="alert" className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400"><AlertCircle className="h-4 w-4" /> {err}</div>}
      {sent && <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-300"><CheckCircle2 className="h-4 w-4" /> Enquiry saved. Complete the message in WhatsApp to reach the coach.</div>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="label">Name</label><input id="c-name" autoComplete="name" value={f.name} onChange={set('name')} placeholder="Learner / parent name" className="field" /></div>
        <div><label htmlFor="c-phone" className="label">Mobile</label><input id="c-phone" type="tel" inputMode="numeric" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="10-digit number" className="field" /></div>
        <Select id="who" label="Who is learning?" options={['Kid (under 12)', 'Teen', 'Adult', 'Group / Family']} />
        <Select id="level" label="Current level" options={['Never rode a cycle', 'Can balance a little', 'Can ride, need confidence', 'Want fitness / gear training']} />
        <div className="sm:col-span-2"><Select id="slot" label="Preferred slot" options={['Morning', 'Evening', 'Weekend only', 'Flexible']} /></div>
      </div>
      <button type="submit" className="btn mt-7 w-full bg-gradient-to-r from-amber-400 to-orange-500 py-4 text-base text-slate-900 shadow-xl shadow-amber-500/20 hover:brightness-110"><Send className="h-4 w-4" /> Send Enquiry to Coach</button>
    </form>
  );
}

export default function Coaching() {
  const c = site.coaching;
  const faqs = resolveFaqs(c.faqs, { hours });
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-40">
        <div className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link><ChevronRight className="h-3 w-3" /><span className="text-slate-200">Cycling Coaching</span>
          </nav>
          <div className="grid items-start gap-10 sm:gap-12 lg:grid-cols-5">
            <div className="animate-fadeUp lg:col-span-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300"><GraduationCap className="h-3.5 w-3.5" /> Cycling Coaching · Worli, Mumbai</span>
              <h1 className="mt-5 text-[2rem] font-black leading-[1.1] tracking-tight text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl">Learn Cycling with a <span className="text-amber-400">Personal Coach</span> at Worli Seaface</h1>
              <p className="mt-4 text-lg font-semibold text-amber-300">{c.tagline}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{c.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#enquire" className="btn bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 shadow-xl shadow-amber-500/20 hover:brightness-110">Book First Session <ArrowRight className="h-4 w-4" /></a>
                <a href={`tel:${c.coach.phone}`} className="btn-ghost"><Phone className="h-4 w-4" /> Call {c.coach.phoneDisplay}</a>
              </div>
            </div>
            <div className="animate-fadeUp lg:col-span-2" style={{ animationDelay: '150ms' }}><CoachCard /></div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <Gallery images={c.images} eyebrow="Coach & Students" title="Coach & Students in Action" text="Real lessons on the Worli Promenade - learning, laughing and riding together." />

      {/* PROGRAMS */}
      <section className="section bg-slate-900/40">
        <div className="container-x">
          <SectionHeading icon={GraduationCap} eyebrow="Programs" title="Who We Teach" text="Programs for every age and goal - the coach tailors every session to you." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.programs.map((p, i) => {
              const Icon = icons[p.icon] || Bike;
              return (
                <Reveal key={p.title} delay={i * 70} className="h-full">
                  <div className="card h-full p-6 transition sm:p-7 hover:-translate-y-1 hover:border-amber-400/40">
                    <div className="mb-4 inline-flex rounded-2xl bg-amber-500/10 p-3 text-amber-400"><Icon className="h-6 w-6" /></div>
                    <h3 className="text-lg font-extrabold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Your Journey" title="From First Pedal to Confident Rider" />
          <ol className="grid gap-6 md:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="card relative h-full p-6">
                    <span className="font-display text-5xl font-black text-amber-400/30">0{i + 1}</span>
                    <h3 className="mt-2 text-base font-extrabold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquire" className="section scroll-mt-20 bg-slate-900/40">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black text-white sm:text-4xl">Ready to Start <span className="text-amber-400">Riding?</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">Share a few details and the coach will reply with batch timings and fees. Prefer to talk? Call or WhatsApp {c.coach.phoneDisplay} directly.</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {['Judgement-free, patient coaching', 'Safe, open promenade - no traffic', 'Practice cycle & helmet available on rent'].map((x) => <li key={x} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-amber-400" /> {x}</li>)}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>

      {/* CALCULATOR (rental of practice cycle) */}
      <BookingCalculator defaultType="nongear" title="Rent a Practice Cycle" subtitle="No cycle of your own? Estimate the rental for your practice session and enquire on WhatsApp." note="Coaching fees are shared directly by the coach - this calculator covers the cycle rental only." />

      <FaqList faqs={faqs} title="Cycling Coaching - FAQs" />
    </>
  );
}
