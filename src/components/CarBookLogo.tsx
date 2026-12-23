import React from 'react';

interface CarBookLogoProps {
  className?: string;
}

export const CarBookLogo: React.FC<CarBookLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#0E9F6E" />
        {/* Ledger spine curve */}
        <path
          d="M11 10.5C11 9.67157 11.6716 9 12.5 9H23.5C24.8807 9 26 10.1193 26 11.5V24.5C26 25.8807 24.8807 27 23.5 27H12.5C11.6716 27 11 26.3284 11 25.5V10.5Z"
          fill="#FFFDF9"
        />
        {/* Road stripe / simple car silhouette line */}
        <path
          d="M14.5 19.2L15.9 15.6C16.15 14.95 16.78 14.5 17.48 14.5H20.52C21.22 14.5 21.85 14.95 22.1 15.6L23.5 19.2"
          stroke="#0E9F6E"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="14" y="18.6" width="10" height="4.2" rx="1.6" fill="#0E9F6E" />
        <circle cx="16.4" cy="20.7" r="0.9" fill="#FFFDF9" />
        <circle cx="21.6" cy="20.7" r="0.9" fill="#FFFDF9" />
        {/* Warm marigold bookmark accent */}
        <rect x="11" y="9" width="2.4" height="18" rx="1.2" fill="#F59E0B" />
      </svg>
      <span className="font-[Outfit] text-[1.35rem] font-bold tracking-tight text-[#1F2937]">
        Car<span className="text-[#0E9F6E]">Book</span>
      </span>
    </span>
  );
};
