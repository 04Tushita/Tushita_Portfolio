import React from 'react';

/* TK mark drawing on all four ideas: an aperture ring with wireframe nodes, a ribbon T,
   and a K whose leg is one looping line, like a user flow.
   Hover: the ring turns, the nodes light up and the loop draws itself again. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <g className="tk-ring">
        <circle cx="28" cy="28" r="26" />
        <circle className="tk-node" cx="28" cy="2" r="2.2" />
        <circle className="tk-node" cx="54" cy="28" r="2.2" />
        <circle className="tk-node" cx="9.6" cy="46.4" r="2.2" />
      </g>
      <g className="tk-body">
        <circle className="tk-tile" cx="28" cy="28" r="21.5" />
        <path className="tk-rib" d="M13 17.5h16.5l-2.6 5H13z" />
        <path className="tk-cut" d="M17.8 17.5h5.2v22.5h-5.2z" />
        <path className="tk-cut" d="M29.5 17.5h5v22.5h-5z" />
        <path className="tk-rib2" d="M34.5 28.5l6.2-11h5.6l-7.6 13z" />
        <path className="tk-loop" d="M34.6 28.6c4.2 1.4 6 5.2 5 8.2-.9 2.6-4.2 2.9-4.9.7-.8-2.4 2.6-4.5 6.8-2.6 1.5.7 2.6 1.8 3.4 3" />
        <circle className="tk-end" cx="45.2" cy="38.2" r="1.9" />
      </g>
    </svg>
  );
}
