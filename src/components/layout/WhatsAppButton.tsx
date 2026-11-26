'use client';

import React from 'react';
import { siteConfig } from '../../config/siteConfig';

export const WhatsAppButton: React.FC = () => {
  const encodedMessage = encodeURIComponent(siteConfig.whatsappPrefillMessage);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;

  return (
    <aside aria-label="Direct message on WhatsApp">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa fixed right-4 bottom-4 z-20 w-14 h-14 rounded-full bg-[#8CC3A3] text-[#17305B] flex items-center justify-center shadow-wa hover:scale-105 transition-transform"
      >
        <svg 
          width="26" 
          height="26" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.9A8 8 0 1 1 21 12z" />
        </svg>
      </a>
    </aside>
  );
};
