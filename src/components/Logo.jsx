import React from 'react';

/* A soft maroon tile with "tk" and a little music note sitting on its corner.
   Hover: the tile tilts, the note hops and a second note pops out. Press: the tile squishes. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <g className="tk-body">
        <rect className="tk-tile" x="3" y="8" width="38" height="37" rx="13" />
        <text className="tk-text" x="21.5" y="34" textAnchor="middle">tk</text>
        <circle className="tk-dot" cx="33" cy="16" r="2" />
      </g>
      <g className="tk-note">
        <ellipse cx="37.6" cy="12.4" rx="3.7" ry="2.9" transform="rotate(-20 37.6 12.4)" />
        <rect x="40.1" y="1.6" width="1.8" height="11" rx="0.9" />
        <path d="M41.9 1.6c2.6 1 3.9 2.7 3.5 5.2-.6-1.5-1.8-2.4-3.5-2.8z" />
      </g>
      <g className="tk-note2">
        <ellipse cx="7.5" cy="6.8" rx="2.5" ry="1.9" transform="rotate(-20 7.5 6.8)" />
        <rect x="9.2" y="0" width="1.2" height="7" rx="0.6" />
      </g>
    </svg>
  );
}
