'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const ScrollFadeInit: React.FC = () => {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('js');

    // If user prefers reduced motion, make all elements visible immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.rv').forEach((el) => {
        el.classList.add('in');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const observeElements = () => {
      document.querySelectorAll('.rv:not(.in)').forEach((el) => {
        observer.observe(el);
      });
    };

    // Initial observation
    observeElements();

    // Check again shortly in case of deferred rendering
    const timer = setTimeout(observeElements, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
};
