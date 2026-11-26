import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function FaqList({ faqs, title = 'Frequently Asked Questions', text }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section scroll-mt-24">
      <div className="container-x max-w-4xl">
        <SectionHeading icon={HelpCircle} eyebrow="Support" title={title} text={text} />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-pedal-cardBorder bg-pedal-cardBg/80">
              <h3>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 text-left sm:p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                  <span className="font-sans text-sm font-semibold text-white sm:text-base">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-sky-400 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              {open === i && <p className="border-t border-pedal-cardBorder px-4 pb-5 pt-3 sm:px-5 text-sm leading-relaxed text-slate-300">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
