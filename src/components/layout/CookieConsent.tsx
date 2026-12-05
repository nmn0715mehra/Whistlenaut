'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteConfig } from '../../config/siteConfig';

const updateGoogleConsent = (granted: boolean) => {
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: granted ? 'granted' : 'denied',
    });
  }
};

const loadGoogleTagManager = () => {
  if (
    !siteConfig.gtmId ||
    siteConfig.gtmId === '[GTM_ID]' ||
    document.getElementById('gtm-script') ||
    document.querySelector('script[src*="googletagmanager.com/gtm.js"]')
  ) {
    return;
  }

  const script = document.createElement('script');
  script.id = 'gtm-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${siteConfig.gtmId}`;
  document.head.appendChild(script);
};

export const CookieConsent: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user already made a consent choice
    const savedChoice = localStorage.getItem('whistlenaut_cookie_consent');
    if (!savedChoice) {
      setShowConsent(true);
    } else if (savedChoice === 'accepted') {
      updateGoogleConsent(true);
      loadGoogleTagManager();
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('whistlenaut_cookie_consent', 'accepted');
    setShowConsent(false);
    updateGoogleConsent(true);
    loadGoogleTagManager();
  };

  const handleDecline = () => {
    localStorage.setItem('whistlenaut_cookie_consent', 'declined');
    setShowConsent(false);
    updateGoogleConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div 
      role="region" 
      aria-label="Cookie consent banner" 
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8] border-t border-[#E6DCC6] p-4 sm:p-5 shadow-card"
    >
      <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#4A5E7A] leading-relaxed text-center sm:text-left">
          Whistlenaut uses minimal, privacy-friendly cookies to measure site traffic and performance. Analytics storage is denied by default until you accept. Read our{' '}
          <Link href="/privacy-policy/" className="underline text-navy font-semibold hover:text-sage-dark">
            Privacy Policy
          </Link>.
        </p>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={handleDecline}
            className="px-4 py-2 rounded-full border border-navy text-navy font-semibold text-xs sm:text-sm hover:bg-sand transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-5 py-2 rounded-full bg-navy text-[#F8F2E7] font-semibold text-xs sm:text-sm hover:bg-navy-hover transition-colors shadow-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
