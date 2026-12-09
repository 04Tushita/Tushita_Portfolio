import React from 'react';

/* "tk_" — her initials with a blinking cursor: half designer, half engineer. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <rect className="tk-tile" width="44" height="44" rx="13" />
      <text x="7.5" y="29.5" className="tk-text">tk</text>
      <rect className="tk-cur" x="31" y="26.5" width="7" height="3" rx="1.5" />
    </svg>
  );
}
