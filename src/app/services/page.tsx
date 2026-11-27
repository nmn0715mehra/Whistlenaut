import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { servicesData } from '../../data/servicesData';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Digital Marketing Services: SEO, Paid Ads, Social & Email',
  },
  description: 'Explore Whistlenaut’s five digital marketing services: SEO, paid ads, social media, email and content marketing, all explained in calm, clear language.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/services/`,
  },
  openGraph: {
    title: 'Digital Marketing Services: SEO, Paid Ads, Social & Email',
    description: 'Explore Whistlenaut’s five digital marketing services: SEO, paid ads, social media, email and content marketing, all explained in calm, clear language.',
    url: `${siteConfig.siteUrl}/services/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function ServicesPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Digital Marketing Services: SEO, Paid Ads, Social & Email",
      "description": "Explore Whistlenaut’s five digital marketing services: SEO, paid ads, social media, email and content marketing, all explained in calm, clear language.",
      "url": `${siteConfig.siteUrl}/services/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": siteConfig.siteUrl
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": `${siteConfig.siteUrl}/services/`
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Navy Title Band */}
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Five services, one clear plan
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Services
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            Pick one or combine a few. Everything starts with a free consultation.
          </p>
        </div>
      </div>

      {/* Main Content on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="max-w-[780px] mb-14 md:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              Clear digital marketing, explained in plain steps
            </h2>
            <p className="text-[#4A5E7A] text-base sm:text-lg leading-relaxed">
              Whistlenaut focuses solely on organic discoverability, helpful content, dependable communications, and disciplined advertising. We do not use vanity metrics, aggressive retention locks, or exaggerated claims. Every service is built to help your business earn durable, authentic recognition over time.
            </p>
          </div>

          {/* Five Service Cards Grid */}
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20 md:mb-24">
            {servicesData.map((service) => (
              <div
                key={service.slug}
                className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:translate-y-[-5px] hover:shadow-lift hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif font-semibold text-xl text-[#2F6B50]">
                      {service.number}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2F6B50] bg-[#E3F1E7] px-3 py-1 rounded-full">
                      Service
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-navy mb-3">
                    <Link href={`/services/${service.slug}/`} className="hover:text-[#2F6B50] transition-colors">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-[#4A5E7A] text-sm leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2F6B50]">
                      What it includes:
                    </div>
                    <ul className="text-xs text-[#4A5E7A] space-y-2 pl-4 list-disc leading-relaxed">
                      {service.whatIncluded.slice(0, 3).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E6DCC6]/70">
                  <Link
                    href={`/services/${service.slug}/`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-[#2F6B50] transition-colors group"
                  >
                    <span>Read full {service.title} guide</span>
                    <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Reassurance Hub Card */}
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-9 sm:p-12 shadow-card text-center max-w-[800px] mx-auto mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              Not sure which service your business needs first?
            </h2>
            <p className="text-base text-[#4A5E7A] mb-8 leading-relaxed max-w-xl mx-auto">
              Every business starts from a different point. Rather than guessing, request Whistlenaut’s free marketing consultation. We will review your online presence and outline the highest-impact fixes in plain language.
            </p>
            <Link
              href="/free-seo-audit/"
              className="btn inline-flex items-center justify-center min-h-[50px] px-8 py-3.5 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform"
            >
              Get your first consultation free
            </Link>
          </div>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
