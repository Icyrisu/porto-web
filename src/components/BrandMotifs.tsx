import React from 'react';

/**
 * Bold cobalt diagonal down-right arrow matching the editorial discipline rows
 * from the visual identity reference.
 */
export const DisciplineArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    width="28"
    height="28"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7 7L24 24M24 24V10M24 24H10"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

/**
 * Geometric 6-arm cobalt asterisk motif used selectively at the hero corner
 * to echo the visual reference's technical poster character.
 */
export const StarburstMotif: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    width="120"
    height="120"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="18" strokeLinecap="butt">
      <line x1="60" y1="8" x2="60" y2="112" />
      <line x1="15" y1="34" x2="105" y2="86" />
      <line x1="15" y1="86" x2="105" y2="34" />
    </g>
  </svg>
);
