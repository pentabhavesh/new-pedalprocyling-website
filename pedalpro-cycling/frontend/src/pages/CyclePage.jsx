import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Clock, HardHat, MapPin, ArrowRight, Sparkles, ThumbsUp, GraduationCap } from 'lucide-react';
import site, { cycleById, theme, resolveFaqs, hours } from '../data/site';
import { waLink } from '../utils/whatsapp';
import BookingCalculator from '../components/BookingCalculator';
import BikeArt from '../components/BikeArt';
import Gallery from '../components/Gallery';
import FaqList from '../components/FaqList';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';

export default function CyclePage({ cycleId }) {
  const cycle = cycleById[cycleId];
  const t = theme[cycleId];
  const hasPhotos = cycle.images.length > 0;
  const faqs = resolveFaqs(cycle.faqs, { price1: cycle.price1, price2: cycle.price2, hours });
  const others = site.cycles.filter((c) => c.id !== cycleId);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-40">
        <div className={`absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br ${t.grad} opacity-20 blur-3xl`} />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link><ChevronRight className="h-3 w-3" /><span className="text-slate-200">{cycle.name} Rental</span>
          </nav>

          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2">
            <div className="animate-fadeUp">
              <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${t.soft}`}><Sparkles className="h-3.5 w-3.5" /> {cycle.badge}</span>
              <h1 className="mt-5 text-[2rem] font-black leading-[1.1] tracking-tight text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl">{cycle.h1}</h1>
              <p className={`mt-4 text-lg font-semibold ${t.text}`}>{cycle.tagline}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{cycle.intro}</p>

              <div className="mt-8 grid max-w-md grid-cols-2 gap-3 sm:gap-4">
                {[{ h: 1, p: cycle.price1 }, { h: 2, p: cycle.price2 }].map((x) => (
                  <div key={x.h} className="card p-4 sm:p-5">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400"><Clock className="h-3.5 w-3.5" /> {x.h} Hour{x.h > 1 ? 's' : ''}</p>
                    <p className={`mt-1 font-display text-4xl font-black ${t.text}`}>₹{x.p}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-400"><HardHat className="h-3.5 w-3.5 text-emerald-400" /> Helmet & lock included · <MapPin className="h-3.5 w-3.5 text-sky-400" /> Pick-up at Worli Seaface</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#book" onClick={(e) => { e.preventDefault(); document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-primary">Calculate & Book <ArrowRight className="h-4 w-4" /></a>
                <a href={waLink(`Hi PedalPro Cycling, I want to rent a ${cycle.name}.`)} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Now</a>
              </div>
            </div>

            <div className="relative animate-fadeUp" style={{ animationDelay: '150ms' }}>
              <div className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-tr ${t.grad} opacity-20 blur-2xl`} />
              {hasPhotos ? (
                <img src={cycle.images[0].src} alt={cycle.images[0].alt} fetchpriority="high" width="560" height="560" className="relative h-[300px] w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl sm:h-[500px]" />
              ) : (
                <div className="relative flex h-[300px] items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-2xl sm:h-[500px]">
                  <BikeArt electric color={t.hex} className="h-full w-full animate-float" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section pt-8">
        <div className="container-x">
          <SectionHeading icon={ThumbsUp} eyebrow="Why Choose It" title={`What You Get With the ${cycle.name}`} />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <h3 className="mb-5 text-lg font-extrabold text-white">Features</h3>
                <ul className="space-y-3">
                  {cycle.features.map((f) => <li key={f} className="flex items-start gap-3 text-sm text-slate-300"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.text}`} /> {f}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="card h-full p-6 sm:p-8">
                <h3 className="mb-5 text-lg font-extrabold text-white">Perfect For</h3>
                <ul className="space-y-3">
                  {cycle.idealFor.map((f) => <li key={f} className="flex items-start gap-3 text-sm text-slate-300"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.text}`} /> {f}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <BookingCalculator key={cycleId} defaultType={cycleId} title={`${cycle.name} Price Calculator`} />

      {hasPhotos && <Gallery images={cycle.images.map((i) => ({ ...i, caption: undefined }))} eyebrow="Photos" title={`${cycle.name} at Worli Seaface`} text="Real cycles, real riders on the Worli Promenade." />}

      {/* OTHER OPTIONS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Explore More" title="Compare Other Options" text="Not sure yet? Check our other cycles and cycling coaching." />
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.id} to={o.path} className="card group p-6 transition hover:-translate-y-1 hover:border-slate-500">
                <p className={`text-xs font-bold uppercase tracking-wider ${theme[o.id].text}`}>{o.badge}</p>
                <h3 className="mt-2 text-xl font-extrabold text-white">{o.name}</h3>
                <p className="mt-1 text-sm text-slate-400">₹{o.price1} / hr · ₹{o.price2} / 2 hrs</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-400 group-hover:gap-2">View page <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
            <Link to={site.coaching.path} className="card group border-amber-400/20 p-6 transition hover:-translate-y-1 hover:border-amber-400/50">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400"><GraduationCap className="h-3.5 w-3.5" /> Learn with a coach</p>
              <h3 className="mt-2 text-xl font-extrabold text-white">Cycling Coaching</h3>
              <p className="mt-1 text-sm text-slate-400">Kids · Teens · Adults</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-400 group-hover:gap-2">View page <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title={`${cycle.name} Rental - FAQs`} />
    </>
  );
}
