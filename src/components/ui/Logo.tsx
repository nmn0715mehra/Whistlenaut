import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', iconOnly = false }) => {
  return (
    <Link 
      href="/" 
      className={`inline-flex items-center gap-2 group transition-opacity duration-200 hover:opacity-90 ${className}`}
      aria-label="Whistlenaut Home"
    >
      {/* Whistle Icon with 2 sound-wave arcs exactly matching design reference */}
      <svg 
        className="w-9 h-9 flex-shrink-0 transition-transform duration-200 group-hover:scale-105" 
        viewBox="0 0 40 40" 
        fill="none" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        stroke="#17305B"
        aria-hidden="true"
      >
        <circle cx="15" cy="25" r="9" fill="#8CC3A3" />
        <path d="M15 16V8h12l2 5" />
        <path d="M31 21c2 1 3 3 3 5" stroke="#2F6B50" />
        <path d="M35 18c3 2 4 5 4 8" stroke="#2F6B50" />
      </svg>
      
      {!iconOnly && (
        <span className="font-serif text-[1.4rem] font-semibold tracking-[-0.015em] text-navy leading-none">
          Whistlenaut
        </span>
      )}
    </Link>
  );
};
