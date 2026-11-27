import React from 'react';
import Link from 'next/link';
import { siteConfig } from '../../config/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#17305B] text-[#C3CFE0] py-10 pb-20 text-[0.95rem]">
      <div className="max-w-[1080px] mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-[#34548A]">
          <div>
            <p className="font-bold text-[#F8F2E7] mb-1 font-serif text-lg tracking-tight">
              {siteConfig.tagline}
            </p>
            <p className="text-[#C3CFE0] text-sm">
              {siteConfig.descriptor} for businesses that want to be found.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a 
              href={`mailto:${siteConfig.email}`}
              className="text-[#C3CFE0] hover:text-[#8CC3A3] transition-colors"
            >
              {siteConfig.email}
            </a>
            <span className="text-[#34548A]">|</span>
            <a 
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C3CFE0] hover:text-[#8CC3A3] transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-[#34548A]">|</span>
            <a 
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C3CFE0] hover:text-[#8CC3A3] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Links row */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-y-2 gap-x-5">
            <Link href="/" className="hover:text-[#8CC3A3] transition-colors">
              Home
            </Link>
            <Link href="/free-seo-audit/" className="hover:text-[#8CC3A3] transition-colors font-semibold text-[#8CC3A3]">
              Free Consultation
            </Link>
            <Link href="/services/" className="hover:text-[#8CC3A3] transition-colors">
              Services
            </Link>
            <Link href="/blog/" className="hover:text-[#8CC3A3] transition-colors">
              Blog
            </Link>
            <Link href="/about/" className="hover:text-[#8CC3A3] transition-colors">
              About
            </Link>
            <Link href="/contact/" className="hover:text-[#8CC3A3] transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-5 text-xs text-[#C3CFE0]/80">
            <Link href="/privacy-policy/" className="hover:text-[#8CC3A3] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-[#8CC3A3] transition-colors">
              Terms
            </Link>
            <Link href="/admin/" className="hover:text-[#8CC3A3] transition-colors opacity-50 hover:opacity-100">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
