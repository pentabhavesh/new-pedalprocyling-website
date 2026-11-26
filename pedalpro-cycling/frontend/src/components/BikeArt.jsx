import React from 'react';

/** Illustrated bicycle (used where no photo exists, e.g. the electric cycle). */
export default function BikeArt({ electric = false, color = '#bef264', className = '' }) {
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={electric ? 'Illustration of an electric cycle' : 'Illustration of a bicycle'}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity=".35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="130" rx="190" ry="120" fill="url(#glow)" />
      <ellipse cx="200" cy="228" rx="150" ry="9" fill="#000" opacity=".25" />
      {/* wheels */}
      <g fill="none" stroke="#e2e8f0" strokeWidth="6">
        <circle cx="95" cy="170" r="52" />
        <circle cx="305" cy="170" r="52" />
      </g>
      <g stroke="#64748b" strokeWidth="1.5">
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <React.Fragment key={a}>
            <line x1={95 + 50 * Math.cos((a * Math.PI) / 180)} y1={170 + 50 * Math.sin((a * Math.PI) / 180)} x2={95 - 50 * Math.cos((a * Math.PI) / 180)} y2={170 - 50 * Math.sin((a * Math.PI) / 180)} />
            <line x1={305 + 50 * Math.cos((a * Math.PI) / 180)} y1={170 + 50 * Math.sin((a * Math.PI) / 180)} x2={305 - 50 * Math.cos((a * Math.PI) / 180)} y2={170 - 50 * Math.sin((a * Math.PI) / 180)} />
          </React.Fragment>
        ))}
      </g>
      {/* frame */}
      <g fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M95 170 L165 170 L195 95 L275 95 L165 170" />
        <path d="M95 170 L195 95" />
        <path d="M275 95 L305 170" />
        <path d="M275 95 L262 62" />
        <path d="M250 62 L285 62" />
        <path d="M195 95 L186 72" />
        <path d="M168 72 L206 72" strokeWidth="9" />
      </g>
      <circle cx="165" cy="170" r="12" fill="#0f172a" stroke="#e2e8f0" strokeWidth="4" />
      {electric && (
        <>
          <g transform="rotate(-34 221 132)">
            <rect x="193" y="121" width="56" height="22" rx="7" fill="#0f172a" stroke={color} strokeWidth="3" />
          </g>
          <path d="M224 118 l-9 17 h8 l-4 14 l14 -20 h-8 l5 -11z" fill={color} />
          <circle cx="95" cy="170" r="9" fill={color} opacity=".9" />
        </>
      )}
    </svg>
  );
}
