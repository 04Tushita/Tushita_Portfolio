import React from 'react';

/* The pattern tiles from the home page, shared so other pages can use the same shapes. */
export const PAL = [
  ['#7b2d3b', '#f2d4d1'], ['#e9a57e', '#fdf8f3'], ['#f0cf7e', '#7b2d3b'], ['#8fa98f', '#fdf8f3'],
  ['#fdf8f3', '#c97b84'], ['#c97b84', '#fdf8f3'], ['#3a1d23', '#f0cf7e'], ['#f7dccb', '#7b2d3b'],
];
export function Motif({ m, c }) {
  const [bg, fg] = c;
  const shapes = {
    arch: <path d="M20 100V55a30 30 0 0 1 60 0v45z" fill={fg} />,
    quarter: <><path d="M0 0h50a50 50 0 0 1-50 50z" fill={fg} /><path d="M100 100H50a50 50 0 0 1 50-50z" fill={fg} /></>,
    flower: <>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="50" cy="28" rx="13" ry="20" fill={fg} transform={`rotate(${r} 50 50)`} />)}<circle cx="50" cy="50" r="10" fill={bg} /></>,
    half: <><path d="M0 50a50 50 0 0 1 100 0z" fill={fg} /><circle cx="50" cy="75" r="12" fill={fg} /></>,
    note: <><ellipse cx="38" cy="70" rx="15" ry="11" fill={fg} transform="rotate(-20 38 70)" /><rect x="49" y="20" width="7" height="50" rx="3.5" fill={fg} /><path d="M56 20c14 4 20 12 18 24-3-8-9-12-18-14z" fill={fg} /></>,
    star: <path d="M50 8c4 30 12 38 42 42-30 4-38 12-42 42-4-30-12-38-42-42 30-4 38-12 42-42z" fill={fg} />,
    dots: <>{[22, 50, 78].map((x) => [22, 50, 78].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={fg} />))}</>,
    wave: <path d="M0 40q25-25 50 0t50 0v20q-25 25-50 0t-50 0z" fill={fg} />,
  };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill={bg} />
      {shapes[m]}
    </svg>
  );
}
export const MOTIFS = ['arch', 'quarter', 'flower', 'half', 'note', 'star', 'dots', 'wave'];
