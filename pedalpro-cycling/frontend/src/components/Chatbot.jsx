import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, X, Bot, ExternalLink } from 'lucide-react';
import site, { hours } from '../data/site';
import { waLink } from '../utils/whatsapp';

const rates = site.cycles.map((c) => `${c.name}: ₹${c.price1}/1hr, ₹${c.price2}/2hrs`).join('\n');

const QA = [
  { q: 'What are your rental rates?', a: `Our rates:\n${rates}\nHelmet & lock are included.` },
  { q: 'Do you have electric cycles?', a: `Yes! Electric (EV) cycles are ₹${site.cycles[2].price1}/hr or ₹${site.cycles[2].price2} for 2 hours. Visit the Electric Cycles page for details.` },
  { q: 'Do you offer cycling coaching?', a: 'Yes, we have a personal cycling coach for kids, teens and adults. Open the Coaching page to see photos and contact the coach.' },
  { q: 'What documents do I need?', a: 'Carry an original ID proof (Aadhaar, Driving Licence, Passport, or College ID where applicable) at pick-up.' },
  { q: 'Where is the pick-up point?', a: `${site.business.address.street}, ${site.business.address.locality}. Exact pin shared on WhatsApp.` },
  { q: 'What are your timings?', a: `We are open ${hours}.` },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Hello! Welcome to PedalPro Cycling, Worli. Tap a question below.' }]);
  const end = useRef(null);
  useEffect(() => { if (open) end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, open]);

  const ask = (item) => {
    setMsgs((m) => [...m, { from: 'user', text: item.q }]);
    setTimeout(() => setMsgs((m) => [...m, { from: 'bot', text: item.a, wa: item.q }]), 350);
  };

  return (
    <div className="fixed z-50" style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))', right: 'max(1rem, env(safe-area-inset-right))' }}>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Open chat assistant" className="group flex items-center gap-2 rounded-full bg-sky-500 p-3 text-white sm:p-4 shadow-2xl transition hover:scale-105 hover:bg-sky-400">
          <MessageSquare className="h-6 w-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-xs">Chat with us</span>
        </button>
      )}
      {open && (
        <div className="flex h-[min(480px,calc(100svh-6rem))] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-700/80 bg-slate-800/90 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-500/20 p-2 text-sky-400"><Bot className="h-5 w-5" /></div>
              <div>
                <p className="font-sans text-sm font-bold text-white">PedalPro Support</p>
                <p className="flex items-center gap-1 text-[11px] text-emerald-400"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Instant answers</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-700/60 hover:text-white"><X className="h-5 w-5" /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[85%] space-y-1.5">
                  <div className={`whitespace-pre-line rounded-2xl p-3 ${m.from === 'user' ? 'rounded-tr-none bg-sky-500 text-white' : 'rounded-tl-none border border-slate-700/60 bg-slate-800 text-slate-200'}`}>{m.text}</div>
                  {m.wa && (
                    <a href={waLink(`Hi PedalPro, I asked: "${m.wa}" and need more details.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 pl-1 text-[11px] font-semibold text-emerald-400 hover:underline">
                      Need more help? Chat on WhatsApp <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
            <div ref={end} />
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-slate-800 p-3">
            {QA.map((item) => (
              <button key={item.q} onClick={() => ask(item)} className="shrink-0 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20">{item.q}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
