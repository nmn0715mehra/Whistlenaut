import React from 'react';

interface FounderAvatarProps {
  className?: string;
}

export const FounderAvatar: React.FC<FounderAvatarProps> = ({ className = 'w-24 h-24' }) => {
  return (
    <div 
      className={`${className} rounded-2xl bg-[#F3EDE3] border-2 border-sage/50 flex items-center justify-center relative overflow-hidden shadow-soft flex-shrink-0`}
      aria-label="Founder portrait placeholder illustration"
    >
      {/* Background Soft Wave Accent */}
      <svg 
        className="w-full h-full absolute inset-0" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="45" fill="#EAE2D5" />
        <path d="M10 85 C 30 65, 70 65, 90 85 Z" fill="#6B9475" fillOpacity="0.45" />
        <circle cx="50" cy="42" r="18" fill="#345543" fillOpacity="0.2" />
        {/* Stylized Minimalist Head & Shoulders Silhouette in Deep Navy */}
        <circle cx="50" cy="40" r="13" fill="#132A3B" />
        <path d="M22 88 C 24 64, 40 60, 50 60 C 60 60, 76 64, 78 88 Z" fill="#132A3B" />
        {/* Collar detail in Ivory Sand */}
        <path d="M44 60 L 50 70 L 56 60 Z" fill="#FAF7F2" />
      </svg>
      {/* Subtle badge indicator */}
      <div 
        className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-semibold tracking-wider uppercase bg-white/95 text-navy border border-sage/40 shadow-xs"
        title="Founder profile placeholder"
      >
        Founder
      </div>
    </div>
  );
};
