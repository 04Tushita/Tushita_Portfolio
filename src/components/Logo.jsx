import React from 'react';

/* TK on its own, no base shape: the ribbon interlock of concept 1 (bold maroon letters, the K's leg and a
   slice through the T as pink ribbons) with the depth and wireframe of concept 2 (extruded blocks, edge lines, nodes).
   Hover: the letters lift off their depth, the wireframe and its nodes light up. */
export const MAROON = ['M3 8h25v7.2h-8.8V47h-7.4V15.2H3z', 'M31.5 8h7.4v39h-7.4z', 'M38.9 27.6L52 8h9.2L45.4 31.4z'];
export const RIBBON = ['M40.2 25.4l5.2-5.4L63 47h-9.4z', 'M23.6 15.2h5.6L18.6 47h-5.4z'];
export const NODES = [[3, 8], [28, 8], [31.5, 8], [61.2, 8], [12.8, 47], [38.9, 47], [63, 47]];
export default function Logo({ size = 40, className = '' }) {
  const all = [...MAROON, ...RIBBON];
  return (
    <svg className={`tk-logo ${className}`} width={(size * 68) / 56} height={size} viewBox="0 0 68 56" aria-hidden="true">
      <defs>
        <linearGradient id="tkRib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6c4c9" />
          <stop offset="1" stopColor="#d9828e" />
        </linearGradient>
        <linearGradient id="tkMar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e3446" />
          <stop offset="1" stopColor="#6a2231" />
        </linearGradient>
      </defs>
      <g className="tk-wire" transform="translate(3.6 3.6)">
        {all.map((d) => <path key={d} d={d} />)}
      </g>
      <g className="tk-ext">
        {[2.8, 2.1, 1.4, 0.7].map((o) => (
          <g key={o} transform={`translate(${o} ${o})`}>
            {MAROON.map((d) => <path key={d} d={d} className="tk-ext-m" />)}
            {RIBBON.map((d) => <path key={d} d={d} className="tk-ext-r" />)}
          </g>
        ))}
      </g>
      <g className="tk-front">
        {MAROON.map((d) => <path key={d} d={d} fill="url(#tkMar)" />)}
        {RIBBON.map((d) => <path key={d} d={d} fill="url(#tkRib)" className="tk-rib" />)}
        <path className="tk-gloss" d="M3 8h25v2.2H3zM31.5 8h7.4v2.2h-7.4z" />
      </g>
      <g className="tk-nodes">
        {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x + 3.6} cy={y + 3.6} r="1.3" />)}
      </g>
    </svg>
  );
}
