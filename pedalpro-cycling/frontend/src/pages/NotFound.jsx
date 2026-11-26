import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import site from '../data/site';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-28 text-center">
      <p className="font-display text-7xl font-black gradient-text sm:text-8xl">404</p>
      <h1 className="mt-4 text-2xl font-black text-white sm:text-3xl">This road doesn't lead anywhere</h1>
      <p className="mt-3 max-w-md text-slate-400">The page you are looking for does not exist. Let's get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Back to Home <ArrowRight className="h-4 w-4" /></Link>
        {site.cycles.map((c) => <Link key={c.id} to={c.path} className="btn-ghost">{c.name}</Link>)}
        <Link to={site.coaching.path} className="btn-ghost">Coaching</Link>
      </div>
    </section>
  );
}
