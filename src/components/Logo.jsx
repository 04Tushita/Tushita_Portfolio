import React from 'react';

/* TK cut out of a maroon disc, with the K's leg as a pink ribbon (inspired by the aperture and ribbon ideas).
   Hover: a ring glows around it, the disc turns a little and the ribbon slides out. Press: it squishes. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle className="tk-ring" cx="24" cy="24" r="23" />
      <g className="tk-body">
        <circle className="tk-tile" cx="24" cy="24" r="20.5" />
        <path className="tk-cut" d="M10.5 13.2h17v4.6h-6.1V35.5h-4.8V17.8h-6.1z" />
        <path className="tk-cut" d="M25.4 13.2h4.8v8.9l6.6-8.9h5.6l-8.3 10.6z" />
        <path className="tk-leg" d="M29.6 24.6l3.6-3.2 8.6 14.1h-5.7z" />
        <circle className="tk-dot" cx="14.2" cy="30.6" r="2.4" />
      </g>
    </svg>
  );
}
