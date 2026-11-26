import React from 'react';

interface ShapeProps {
  className?: string;
  variant?: 'hero' | 'wave' | 'pebble' | 'rings';
}

export const AbstractShape: React.FC<ShapeProps> = ({ className = '', variant = 'hero' }) => {
  if (variant === 'wave') {
    return (
      <svg 
        className={className} 
        viewBox="0 0 300 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path 
          d="M10 60C50 20 100 100 150 60C200 20 250 100 290 60" 
          stroke="#287249" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeDasharray="4 8"
        />
        <circle cx="150" cy="60" r="14" fill="#287249" fillOpacity="0.2" />
        <circle cx="150" cy="60" r="6" fill="#1E4E35" />
      </svg>
    );
  }

  if (variant === 'pebble') {
    return (
      <svg 
        className={className} 
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path 
          d="M50 40C90 15 150 25 170 70C190 115 165 170 120 185C75 200 25 165 15 120C5 75 10 65 50 40Z" 
          fill="#388E5E" 
          fillOpacity="0.18" 
        />
        <path 
          d="M70 65C100 45 135 55 145 85C155 115 135 145 105 155C75 165 45 140 40 110C35 80 40 85 70 65Z" 
          stroke="#287249" 
          strokeWidth="1.75" 
          strokeDasharray="4 6"
        />
      </svg>
    );
  }

  if (variant === 'rings') {
    return (
      <svg 
        className={className} 
        viewBox="0 0 160 160" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="80" cy="80" r="70" stroke="#287249" strokeWidth="1.5" strokeOpacity="0.35" />
        <circle cx="80" cy="80" r="50" stroke="#388E5E" strokeWidth="2" strokeOpacity="0.6" strokeDasharray="6 6" />
        <circle cx="80" cy="80" r="30" fill="#287249" fillOpacity="0.18" />
      </svg>
    );
  }

  // Default Hero soft organic shape composition with vibrant botanical sage layers
  return (
    <svg 
      className={className} 
      viewBox="0 0 440 380" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sageHeroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#388E5E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#6EAA87" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="sageHeroGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#287249" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#388E5E" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* Background Soft Organic Blob */}
      <path 
        d="M120 40C220 -10 360 30 400 140C440 250 380 340 270 365C160 390 60 340 25 240C-10 140 20 90 120 40Z" 
        fill="url(#sageHeroGrad1)" 
      />
      {/* Inner Soft Shape */}
      <path 
        d="M170 90C250 50 340 90 355 175C370 260 310 310 230 320C150 330 90 270 85 195C80 120 90 130 170 90Z" 
        fill="url(#sageHeroGrad2)" 
      />
      {/* Subtle orbital dashed curve */}
      <path 
        d="M60 180C70 100 160 50 250 65C340 80 390 170 375 250" 
        stroke="#287249" 
        strokeWidth="1.5" 
        strokeDasharray="4 8"
        strokeOpacity="0.45"
      />
      {/* Small planetary accent dots */}
      <circle cx="250" cy="65" r="5" fill="#287249" />
      <circle cx="160" cy="290" r="4" fill="#388E5E" fillOpacity="0.6" />
      <circle cx="340" cy="220" r="7" fill="#6EAA87" fillOpacity="0.3" />
    </svg>
  );
};
