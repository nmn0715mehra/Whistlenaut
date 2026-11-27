import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Page Not Found | Whistlenaut Digital Marketing and SEO Help',
  },
  description: 'The page you were looking for could not be found. Return to the Whistlenaut homepage, explore the services, or request a free consultation for your business.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="py-24 md:py-36 lg:py-44">
      <div className="max-w-[700px] mx-auto px-5 text-center">
        <p className="eb text-xs font-bold tracking-[0.1em] uppercase text-[#2F6B50] mb-3">
          Error 404
        </p>
        <h1 className="font-serif text-[clamp(2.4rem,6vw,3.8rem)] font-semibold text-navy mb-4 leading-tight">
          Page Not Found
        </h1>
        <p className="lead text-base sm:text-lg text-[#4A5E7A] max-w-[28em] mx-auto mb-8 leading-relaxed">
          The page you were looking for could not be found. It may have moved or been updated.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/"
            className="btn inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform"
          >
            Return to Homepage
          </Link>
          <Link
            href="/free-seo-audit/"
            className="btn s inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full font-semibold text-[1rem] bg-[#8CC3A3] text-[#17305B] hover:translate-y-[-2px] transition-transform"
          >
            Get your first consultation free
          </Link>
        </div>
      </div>
    </div>
  );
}
