import React from 'react';

/* An arch (a doorway: come on in) holding a soft italic "tk", with a blinking caret:
   half designer, half engineer. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size * 1.09} viewBox="0 0 44 48" aria-hidden="true">
      <path className="tk-arch" d="M3 46V21a19 19 0 0 1 38 0v25z" />
      <path className="tk-arch-line" d="M8 46V22a14 14 0 0 1 28 0v24" fill="none" />
      <text x="20.5" y="37" textAnchor="middle" className="tk-text">tk</text>
      <rect className="tk-caret" x="32" y="22.5" width="2.6" height="16" rx="1.3" />
    </svg>
  );
}
