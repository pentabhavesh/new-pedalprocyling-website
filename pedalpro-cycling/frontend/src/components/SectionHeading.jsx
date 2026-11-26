import React from 'react';

export default function SectionHeading({ icon: Icon, eyebrow, title, text, align = 'center', as: Tag = 'h2' }) {
  return (
    <div className={`mb-8 max-w-2xl sm:mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
          {Icon && <Icon className="h-3.5 w-3.5" />} {eyebrow}
        </div>
      )}
      <Tag className="text-[1.65rem] font-black leading-tight tracking-tight text-white min-[400px]:text-3xl sm:text-4xl">{title}</Tag>
      {text && <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{text}</p>}
    </div>
  );
}
