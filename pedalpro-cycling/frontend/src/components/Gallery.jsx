import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import SectionHeading from './SectionHeading';

/** images: [{src, alt, caption?, fallback?}] - `fallback` is used if `src` file is missing. */
export default function Gallery({ images, eyebrow = 'Ride Moments', title = 'Our Gallery', text = 'Swipe to explore rides, cycles and scenic Worli Seaface.' }) {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: (dir === 'l' ? -1 : 1) * ref.current.clientWidth * 0.75, behavior: 'smooth' });

  return (
    <section id="gallery" className="section scroll-mt-24">
      <div className="container-x">
        <div className="mb-6 flex flex-col sm:mb-10 justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <SectionHeading icon={ImageIcon} eyebrow={eyebrow} title={title} text={text} align="left" />
          </div>
          <div className="-mt-6 flex gap-2 md:mt-0 md:mb-12">
            <button onClick={() => scroll('l')} aria-label="Scroll gallery left" className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-white transition hover:bg-slate-700"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => scroll('r')} aria-label="Scroll gallery right" className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-white transition hover:bg-slate-700"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-2">
          {images.map((img) => (
            <figure key={img.src} className="group relative w-[78vw] max-w-[330px] flex-none snap-start overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl sm:w-[330px] md:w-[380px]">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width="380"
                height="440"
                onError={(e) => { if (img.fallback && !e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = '1'; e.currentTarget.src = img.fallback; } }}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-96"
              />
              {img.caption && (
                <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent p-5">
                  <span className="font-display text-base font-bold text-white drop-shadow">{img.caption}</span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
