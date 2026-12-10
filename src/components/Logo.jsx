import React from 'react';

/* An arch with her initials and a small spark: the arch echoes the doorway frames used across
   the site, the spark is the moment an idea clicks. */
export default function Logo({ size = 40, className = '' }) {
  return (
    <svg className={`tk-logo ${className}`} width={size} height={size * 1.08} viewBox="0 0 44 47.5" aria-hidden="true">
      <path className="tk-arch" d="M3 44.5V21.5C3 11 11.5 3 22 3s19 8 19 18.5v23a1.5 1.5 0 0 1-1.5 1.5h-35A1.5 1.5 0 0 1 3 44.5z" />
      <text className="tk-text" x="22" y="37.5" textAnchor="middle">TK</text>
      <path className="tk-spark" d="M36.5 1.5c.5 3.2 1.3 4 4.5 4.5-3.2.5-4 1.3-4.5 4.5-.5-3.2-1.3-4-4.5-4.5 3.2-.5 4-1.3 4.5-4.5z" />
    </svg>
  );
}
