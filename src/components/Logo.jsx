import React from 'react';

/* TK mark: aperture ring with wireframe nodes, a ribbon T and a looping K, given real depth:
   the disc and the letters are extruded like the dimensional concept.
   Hover: it tilts in 3D, the ring turns, the nodes light up and the loop redraws. */
const T = 'M17.8 17.5h5.2v22.5h-5.2z';
const K = 'M29.5 17.5h5v22.5h-5z';
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <defs>
        <radialGradient id="tkFace" cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#a64457" />
          <stop offset="0.55" stopColor="#7b2d3b" />
          <stop offset="1" stopColor="#5a1d2a" />
        </radialGradient>
        <linearGradient id="tkLetter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf5" />
          <stop offset="1" stopColor="#f1dfd6" />
        </linearGradient>
      </defs>
      <g className="tk-ring">
        <circle cx="28" cy="28" r="26" />
        <circle className="tk-node" cx="28" cy="2" r="2.2" />
        <circle className="tk-node" cx="54" cy="28" r="2.2" />
        <circle className="tk-node" cx="9.6" cy="46.4" r="2.2" />
      </g>
      <g className="tk-body">
        <circle className="tk-side" cx="30.6" cy="30.8" r="21.5" />
        <circle className="tk-side2" cx="29.4" cy="29.5" r="21.5" />
        <circle cx="28" cy="28" r="21.5" fill="url(#tkFace)" />
        <ellipse className="tk-shine" cx="21" cy="16" rx="10" ry="5" transform="rotate(-25 21 16)" />
        <g className="tk-depth" transform="translate(1.4 1.6)">
          <path d="M13 17.5h16.5l-2.6 5H13z" /><path d={T} /><path d={K} /><path d="M34.5 28.5l6.2-11h5.6l-7.6 13z" />
        </g>
        <path className="tk-rib" d="M13 17.5h16.5l-2.6 5H13z" />
        <path className="tk-cut" d={T} />
        <path className="tk-cut" d={K} />
        <path className="tk-rib2" d="M34.5 28.5l6.2-11h5.6l-7.6 13z" />
        <path className="tk-loop-sh" d="M34.6 28.6c4.2 1.4 6 5.2 5 8.2-.9 2.6-4.2 2.9-4.9.7-.8-2.4 2.6-4.5 6.8-2.6 1.5.7 2.6 1.8 3.4 3" transform="translate(1 1.3)" />
        <path className="tk-loop" d="M34.6 28.6c4.2 1.4 6 5.2 5 8.2-.9 2.6-4.2 2.9-4.9.7-.8-2.4 2.6-4.5 6.8-2.6 1.5.7 2.6 1.8 3.4 3" />
        <circle className="tk-end" cx="45.2" cy="38.2" r="1.9" />
      </g>
    </svg>
  );
}
