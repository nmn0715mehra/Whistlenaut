'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { siteConfig } from '../../config/siteConfig';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  // Handle outside click for dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const services = siteConfig.navLinks.find((item) => item.label === 'Services')?.subItems || [];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#F8F2E7] border-b-[3px] border-[#8CC3A3]">
      <div className="max-w-[1080px] mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation - EXACT Order: Home, Free SEO Audit, Services, Blog, About, Contact */}
          <nav aria-label="Main Navigation" className="hidden min-[900px]:flex items-center gap-1">
            {/* 1. Home */}
            <Link
              href="/"
              aria-current={isActive('/') && pathname !== '/free-seo-audit/' && !pathname.startsWith('/services/') && !pathname.startsWith('/blog/') && pathname !== '/about/' && pathname !== '/contact/' ? 'page' : undefined}
              className={`px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-full ${
                isActive('/') && pathname !== '/free-seo-audit/' && !pathname.startsWith('/services/') && !pathname.startsWith('/blog/') && pathname !== '/about/' && pathname !== '/contact/'
                  ? 'bg-navy text-[#F8F2E7]'
                  : 'text-navy hover:bg-[#E3F1E7]'
              }`}
            >
              Home
            </Link>

            {/* 2. Free SEO Audit */}
            <Link
              href={pathname === '/' ? '#audit' : '/free-seo-audit/'}
              aria-current={isActive('/free-seo-audit/') ? 'page' : undefined}
              className={`px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-full ${
                isActive('/free-seo-audit/')
                  ? 'bg-navy text-[#F8F2E7]'
                  : 'text-navy hover:bg-[#E3F1E7]'
              }`}
            >
              Free SEO Audit
            </Link>

            {/* 3. Services Dropdown (5 Services) */}
            <div className="relative" ref={dropdownRef}>
              <div className="flex items-center">
                <Link
                  href={pathname === '/' ? '#services' : '/services/'}
                  aria-current={isActive('/services/') ? 'page' : undefined}
                  className={`px-3 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-l-full ${
                    isActive('/services/')
                      ? 'bg-navy text-[#F8F2E7]'
                      : 'text-navy hover:bg-[#E3F1E7]'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((prev) => !prev)}
                  aria-label="Toggle services menu"
                  aria-expanded={isServicesOpen}
                  aria-haspopup="true"
                  className={`pr-2.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-r-full ${
                    isActive('/services/')
                      ? 'bg-navy text-[#F8F2E7]'
                      : 'text-navy hover:bg-[#E3F1E7]'
                  }`}
                >
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
                    aria-hidden="true" 
                  />
                </button>
              </div>

              {/* Services Dropdown Menu */}
              {isServicesOpen && (
                <div 
                  role="menu"
                  aria-label="Services Submenu"
                  className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#FFFDF8] border border-[#E6DCC6] shadow-card py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                >
                  <div className="px-3.5 py-1.5 border-b border-[#E6DCC6]/60 mb-1">
                    <Link
                      href="/services/"
                      role="menuitem"
                      className="text-xs font-bold uppercase tracking-wider text-[#2F6B50] hover:underline block"
                    >
                      All Services Overview →
                    </Link>
                  </div>
                  {services.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      role="menuitem"
                      className={`block px-4 py-2.5 text-sm transition-colors duration-150 ${
                        pathname === item.path 
                          ? 'bg-[#E3F1E7] text-[#17305B] font-semibold' 
                          : 'text-[#17305B] hover:bg-[#E3F1E7]/60'
                      }`}
                    >
                      <div className="font-semibold">{item.label}</div>
                      <div className="text-xs text-[#4A5E7A] line-clamp-1 mt-0.5">{item.summary}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Blog */}
            <Link
              href="/blog/"
              aria-current={isActive('/blog/') ? 'page' : undefined}
              className={`px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-full ${
                isActive('/blog/')
                  ? 'bg-navy text-[#F8F2E7]'
                  : 'text-navy hover:bg-[#E3F1E7]'
              }`}
            >
              Blog
            </Link>

            {/* 5. About */}
            <Link
              href="/about/"
              aria-current={isActive('/about/') ? 'page' : undefined}
              className={`px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-full ${
                isActive('/about/')
                  ? 'bg-navy text-[#F8F2E7]'
                  : 'text-navy hover:bg-[#E3F1E7]'
              }`}
            >
              About
            </Link>

            {/* 6. Contact */}
            <Link
              href="/contact/"
              aria-current={isActive('/contact/') ? 'page' : undefined}
              className={`px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 rounded-full ${
                isActive('/contact/')
                  ? 'bg-navy text-[#F8F2E7]'
                  : 'text-navy hover:bg-[#E3F1E7]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex min-[900px]:hidden">
            <button
              id="mb"
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center text-navy text-2xl border-0 bg-transparent cursor-pointer rounded-lg focus-visible:outline"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu - EXACT Order */}
      {isMobileMenuOpen && (
        <nav 
          aria-label="Mobile Navigation"
          className="min-[900px]:hidden flex flex-col bg-[#F8F2E7] px-5 py-3 pb-5 border-b border-[#E6DCC6] space-y-1 animate-in fade-in duration-150"
        >
          {/* 1. Home */}
          <Link
            href="/"
            className={`px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
              isActive('/') && pathname !== '/free-seo-audit/' && !pathname.startsWith('/services/') && !pathname.startsWith('/blog/') && pathname !== '/about/' && pathname !== '/contact/'
                ? 'bg-navy text-[#F8F2E7]'
                : 'text-navy hover:bg-[#E3F1E7]'
            }`}
          >
            Home
          </Link>

          {/* 2. Free SEO Audit */}
          <Link
            href={pathname === '/' ? '#audit' : '/free-seo-audit/'}
            className={`px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
              isActive('/free-seo-audit/')
                ? 'bg-navy text-[#F8F2E7]'
                : 'text-navy hover:bg-[#E3F1E7]'
            }`}
          >
            Free SEO Audit
          </Link>

          {/* 3. Services with Sub-items */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-4 py-2.5 rounded-full hover:bg-[#E3F1E7]">
              <Link
                href={pathname === '/' ? '#services' : '/services/'}
                className={`text-base font-medium flex-1 ${
                  isActive('/services/') ? 'text-navy font-bold' : 'text-navy'
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                aria-label="Toggle services list"
                className="p-1 text-navy"
              >
                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {isServicesOpen && (
              <div className="ml-5 pl-3 border-l-2 border-[#8CC3A3] space-y-1 my-1">
                {services.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`block px-3 py-2 rounded-lg text-sm ${
                      pathname === item.path ? 'bg-navy text-[#F8F2E7] font-semibold' : 'text-navy hover:bg-[#E3F1E7]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 4. Blog */}
          <Link
            href="/blog/"
            className={`px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
              isActive('/blog/')
                ? 'bg-navy text-[#F8F2E7]'
                : 'text-navy hover:bg-[#E3F1E7]'
            }`}
          >
            Blog
          </Link>

          {/* 5. About */}
          <Link
            href="/about/"
            className={`px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
              isActive('/about/')
                ? 'bg-navy text-[#F8F2E7]'
                : 'text-navy hover:bg-[#E3F1E7]'
            }`}
          >
            About
          </Link>

          {/* 6. Contact */}
          <Link
            href="/contact/"
            className={`px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
              isActive('/contact/')
                ? 'bg-navy text-[#F8F2E7]'
                : 'text-navy hover:bg-[#E3F1E7]'
            }`}
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
};
