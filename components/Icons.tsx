import React from 'react';

export const TreeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Tree Body */}
    <path d="M100 20L40 100H80L30 180H70L20 260H180L130 180H170L120 100H160L100 20Z" fill="#166534" stroke="#14532d" strokeWidth="4" strokeLinejoin="round"/>
    {/* Trunk */}
    <rect x="85" y="260" width="30" height="40" fill="#3f2e21" />
    {/* Star */}
    <path d="M100 5L104 15H115L106 22L109 32L100 26L91 32L94 22L85 15H96L100 5Z" fill="#fbbf24" />
  </svg>
);

export const OrnamentIcons = [
  (props: React.SVGProps<SVGSVGElement>) => ( // 1. Red Ball
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#ef4444" />
      <path d="M12 2V4" stroke="#fca5a5" strokeWidth="2" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => ( // 2. Gold Ball
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#fbbf24" />
      <path d="M12 2V4" stroke="#fde047" strokeWidth="2" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => ( // 3. Blue Diamond
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L22 12L12 22L2 12L12 2Z" fill="#3b82f6" />
      <path d="M12 2V4" stroke="#93c5fd" strokeWidth="2" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => ( // 4. Purple Star
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="#a855f7" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => ( // 5. Green Teardrop
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C12 2 4 14 4 17C4 20.3137 7.58172 23 12 23C16.4183 23 20 20.3137 20 17C20 14 12 2 12 2Z" fill="#10b981" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => ( // 6. Pink Heart
    <svg viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="#ec4899" />
    </svg>
  ),
];
