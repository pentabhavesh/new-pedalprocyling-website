import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, ShieldCheck, HardHat, Lock, Sunrise, Star, Check, GraduationCap, Route, MessageCircle, CalendarCheck, Bike } from 'lucide-react';
import site, { theme, resolveFaqs, hours } from '../data/site';
import { waLink } from '../utils/whatsapp';
import BookingCalculator from '../components/BookingCalculator';
import BikeArt from '../components/BikeArt';
import Gallery from '../components/Gallery';
import FaqList from '../components/FaqList';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';

const cardImages = {
  gear: { src: '/images/gear-cycle-sunset-worli-seaface.jpg'},
  nongear: { src: '/images/non-gear/non-gear1.jpeg'},
  coaching: { src: '/images/coaching1/coaching2.jpeg' },
};

function Hero() {
  const b = site.business;
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-28 sm:pt-32">
      <img src="/images/worli-seaface-cycling-hero.jpg" alt="" aria-hidden="true" fetchpriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-pedal-darkBg/70 via-pedal-darkBg/80 to-pedal-darkBg" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 animate-float rounded-full bg-blue-600/25 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 animate-float rounded-full bg-sky-400/20 blur-3xl" style={{ animationDelay: '2s' }} />

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-center text-[11px] font-semibold text-sky-300 animate-fadeUp sm:px-4 sm:text-xs">
            <MapPin className="h-3.5 w-3.5" /> Worli Promenade · Worli Seaface · Mumbai
          </div>
          <h1 className="animate-fadeUp text-[2rem] font-black leading-[1.08] tracking-tight text-white min-[400px]:text-4xl sm:text-6xl lg:text-7xl" style={{ animationDelay: '80ms' }}>
            Cycle on Rent at <span className="gradient-text">Worli Promenade</span>, Mumbai
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-fadeUp text-base leading-relaxed text-slate-300 sm:text-lg" style={{ animationDelay: '160ms' }}>
            Ride the Arabian Sea breeze on premium <strong className="text-white">gear</strong>, <strong className="text-white">non-gear</strong> and <strong className="text-white">electric cycles</strong> from just ₹{Math.min(...site.cycles.map((c) => c.price1))}/hour - or learn cycling with our personal coach.
          </p>

          <div className="mt-9 flex animate-fadeUp flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
            <a href="#cycles" className="btn-primary w-full sm:w-auto">Explore Cycles <ArrowRight className="h-4 w-4" /></a>
            <Link to={site.coaching.path} className="btn w-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 shadow-xl shadow-amber-500/20 hover:brightness-110 sm:w-auto">
              <GraduationCap className="h-4 w-4" /> Learn Cycling
            </Link>
            <a href={waLink('Hi PedalPro Cycling, I want to book a cycle.')} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full sm:w-auto"><WhatsAppIcon className="h-4 w-4 text-emerald-400" /> WhatsApp Us</a>
          </div>

          <ul className="mt-10 grid animate-fadeUp grid-cols-1 gap-3 min-[300px]:grid-cols-2 sm:mt-12 sm:grid-cols-4" style={{ animationDelay: '320ms' }}>
            {[
              { icon: Bike, k: `${b.fleetSize} Cycles`, v: 'Well-maintained fleet' },
              { icon: HardHat, k: 'Helmet + Lock', v: 'Included free' },
              { icon: Clock, k: 'Open Daily', v: '5 AM – 1 AM' },
              { icon: ShieldCheck, k: 'ID Verified', v: 'Safe & secure' },
            ].map((s) => (
              <li key={s.k} className="glass rounded-2xl p-3.5 text-left sm:p-4">
                <s.icon className="mb-2 h-5 w-5 text-sky-400" />
                <p className="font-display text-sm font-extrabold text-white">{s.k}</p>
                <p className="text-xs text-slate-400">{s.v}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...site.nearby, 'Sunrise Rides', 'Sunset Rides', 'Night Cycling', 'Group Rides', 'Cycling Coaching'];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-pedal-cardBorder bg-slate-900/60 py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-slate-400">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10"><span>{t}</span><Star className="h-3 w-3 text-sky-500" /></span>
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ id, to, name, badge, text, priceLine, image, art }) {
  const t = theme[id];
  return (
    <Link to={to} className={`group relative flex flex-col overflow-hidden rounded-3xl border border-pedal-cardBorder bg-pedal-cardBg shadow-xl transition duration-300 hover:-translate-y-2 hover:border-slate-500 hover:shadow-2xl ${t.glow}`}>
      <div className="relative h-48 overflow-hidden bg-slate-900 sm:h-52">
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" width="400" height="208" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800"><BikeArt electric color={t.hex} className="h-full w-full p-2 transition-transform duration-700 group-hover:scale-110" /></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-pedal-cardBg via-transparent to-transparent" />
        <span className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur ${t.soft}`}>{badge}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-white">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{text}</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-3 border-t border-slate-700/60 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-500">{priceLine.label}</p>
            <p className={`font-display text-xl font-black ${t.text}`}>{priceLine.value}</p>
          </div>
          <span className={`inline-flex items-center gap-1 rounded-xl bg-gradient-to-r px-4 py-2 text-xs font-bold text-slate-900 transition group-hover:gap-2 ${t.grad}`}>
            Explore <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Categories() {
  return (
    <section id="cycles" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading icon={Bike} eyebrow="Choose Your Ride" title="Cycles & Coaching for Every Rider" text="Tap a card to open its dedicated page with photos, features and a price calculator." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {site.cycles.map((c, i) => (
            <Reveal key={c.id} delay={i * 90} className="h-full">
              <CategoryCard id={c.id} to={c.path} name={c.name} badge={c.badge} text={c.description} image={cardImages[c.id]} priceLine={{ label: '1 hr / 2 hrs', value: `₹${c.price1} · ₹${c.price2}` }} />
            </Reveal>
          ))}
          <Reveal delay={270} className="h-full">
            <CategoryCard id="coaching" to={site.coaching.path} name="Cycling Coaching" badge="Learn with a Coach" text="Personal coaching for kids, teens and adults at Worli Seaface - from first pedal to confident rides." image={cardImages.coaching} priceLine={{ label: 'Fees', value: 'Ask Coach' }} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function RateTable() {
  return (
    <section className="pb-4">
      <div className="container-x max-w-4xl">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-1 border-b border-pedal-cardBorder px-4 py-4 sm:px-6">
              <h2 className="text-base font-extrabold text-white sm:text-lg">Cycle Rental Rates - Worli Seaface</h2>
              <span className="text-xs text-slate-400">Helmet & lock included</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Cycle on rent price list in Worli, Mumbai</caption>
                <thead className="bg-slate-900/60 text-xs uppercase tracking-wider text-slate-400">
                  <tr><th scope="col" className="px-3 py-3 sm:px-6">Cycle Type</th><th scope="col" className="px-3 py-3 sm:px-6">1 Hour</th><th scope="col" className="px-3 py-3 sm:px-6">2 Hours</th><th scope="col" className="px-3 py-3 sm:px-6"><span className="sr-only">Details</span></th></tr>
                </thead>
                <tbody className="divide-y divide-pedal-cardBorder">
                  {site.cycles.map((c) => (
                    <tr key={c.id} className="transition hover:bg-slate-800/40">
                      <th scope="row" className={`px-3 py-4 text-[13px] font-bold sm:px-6 sm:text-sm ${theme[c.id].text}`}>{c.name}</th>
                      <td className="whitespace-nowrap px-3 py-4 font-extrabold text-white sm:px-6">₹{c.price1}</td>
                      <td className="whitespace-nowrap px-3 py-4 font-extrabold text-white sm:px-6">₹{c.price2}</td>
                      <td className="px-3 py-4 text-right sm:px-6"><Link to={c.path} aria-label={`${c.name} details`} className="inline-flex min-h-[44px] items-center whitespace-nowrap text-xs font-semibold text-sky-400 hover:underline">Details →</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CoachingSpotlight() {
  const c = site.coaching;
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-[2rem] border border-amber-400/20 bg-gradient-to-br from-amber-500/10 via-pedal-cardBg to-pedal-cardBg lg:grid-cols-2">
            <div className="relative order-2 p-6 sm:p-12 lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300"><GraduationCap className="h-3.5 w-3.5" /> New · Cycling Coaching</span>
              <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">Learn Cycling with a <span className="text-amber-400">Personal Coach</span></h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{c.intro}</p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {['Kids, teens & adults', 'Beginner to advanced', 'Safe, open promenade', 'Practice cycle available'].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-sm text-slate-200"><Check className="h-4 w-4 text-amber-400" /> {x}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={c.path} className="btn w-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 shadow-xl shadow-amber-500/20 hover:brightness-110">View Coaching & Contact Coach <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
            <div className="relative order-1 min-h-[220px] sm:min-h-[280px] lg:order-2">
              <img src="/images/coaching1/coaching2.jpeg" alt="Group cycling session at Worli Promenade with PedalPro Cycling" loading="lazy" width="600" height="500" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-pedal-cardBg via-pedal-cardBg/10 to-transparent max-lg:bg-gradient-to-t" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Bike, t: 'Pick your cycle', d: 'Gear, non-gear or electric - choose what suits your ride.' },
    { icon: CalendarCheck, t: 'Calculate & enquire', d: 'Use the calculator and send your plan on WhatsApp.' },
    { icon: MessageCircle, t: 'Get confirmation', d: 'We confirm availability and share pick-up details.' },
    { icon: Sunrise, t: 'Ride the promenade', d: 'For helment 100rs will be charged' },
  ];
  return (
    <section className="section bg-slate-900/40">
      <div className="container-x">
        <SectionHeading icon={Route} eyebrow="Simple Process" title="How Cycle Rental Works" text="From enquiry to riding in four easy steps." />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t}>
              <Reveal delay={i * 80} className="h-full">
                <div className="card relative h-full p-6 transition hover:-translate-y-1 hover:border-sky-500/40">
                  <span className="absolute right-5 top-4 font-display text-5xl font-black text-sky-400">{i + 1}</span>
                  <div className="mb-4 inline-flex rounded-2xl bg-sky-500/10 p-3 text-sky-400"><s.icon className="h-6 w-6" /></div>
                  <h3 className="text-base font-extrabold text-white">{s.t}</h3>
                  <p className="mt-2 text-sm text-slate-400">{s.d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyWorli() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-black text-white sm:text-4xl">Why Cycle at <span className="gradient-text">Worli Seaface?</span></h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            <p>The Worli Promenade is one of Mumbai's best-loved cycling spots - a wide, sea-facing stretch with views of the Bandra-Worli Sea Link, golden sunsets and a cool Arabian Sea breeze. It is a popular place for morning cycling, evening rides, night cycling and group rides.</p>
            <p>PedalPro Cycling is based right at Worli Seaface, so you can pick up a cycle on rent without any hassle - whether you live nearby in Worli, Prabhadevi, Lower Parel, Dadar or Mahalaxmi, or are visiting from anywhere in Mumbai.</p>
            <p>Not sure which bicycle to pick? A <Link className="font-semibold text-sky-400 hover:underline" to={site.cycles[1].path}>non-gear cycle</Link> is perfect for relaxed rides, a <Link className="font-semibold text-sky-400 hover:underline" to={site.cycles[0].path}>gear cycle</Link> suits fitness riders, and an <Link className="font-semibold text-sky-400 hover:underline" to={site.cycles[2].path}>electric cycle</Link> makes long rides effortless.</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.nearby.map((n) => <li key={n} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">{n}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative pb-6 sm:pb-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/30 to-sky-400/10 blur-2xl" />
            <img src="/images/whyatworli.jpeg" alt="Happy customers with rented cycles at Worli Seaface, Mumbai" loading="lazy" width="520" height="600" className="relative h-[340px] w-full rounded-[2rem] sm:h-[460px] border border-white/10 object-cover shadow-2xl" />
            {/* <div className="glass absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl p-4 sm:left-auto sm:right-6 sm:w-72">
              <div className="rounded-xl bg-emerald-500/15 p-2.5 text-emerald-400"><Lock className="h-5 w-5" /></div>
              <p className="text-xs text-slate-300"><strong className="block text-sm text-white">Helmet & lock included</strong>with every rental, no extra charge.</p>
            </div> */}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const galleryImages = [
  { src: '/images/pedalpro-group-cycling-worli-promenade.jpg', alt: 'PedalPro Cycling group ride at Worli Promenade', caption: 'Group Rides' },
  { src: '/images/gear-cycle-sunset-worli-seaface.jpg', alt: 'Gear cycle at Worli Seaface sunset', caption: 'Sunset at Worli Seaface' },
  { src: '/images/red-cycles-on-rent-worli.jpg', alt: 'Red cycles on rent at Worli', caption: 'Fun with Friends' },
  { src: '/images/pedalpro-riders-night-ride-worli.jpg', alt: 'Night cycling riders in Worli', caption: 'Night Rides' },
  { src: '/images/cycle-rental-customers-worli-seaface.jpg', alt: 'Customers with rented cycle at Worli Seaface', caption: 'Happy Riders' },
  { src: '/images/cycles-parked-worli-seaface-sea-view.jpg', alt: 'Cycles lined up at Worli Seaface with sea view', caption: 'Ready to Ride' },
];

export default function Home() {
  const faqs = resolveFaqs(site.home.faqs, { hours });
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <RateTable />
      <BookingCalculator defaultType="gear" />
      <CoachingSpotlight />
      <HowItWorks />
      <WhyWorli />
      <Gallery images={galleryImages} />
      <FaqList faqs={faqs} title="Cycle Rental in Worli - FAQs" text="Quick answers about renting a cycle at Worli Promenade." />
    </>
  );
}
