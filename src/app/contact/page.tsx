import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact Whistlenaut | Digital Marketing and SEO Freelancer',
  },
  description: 'Contact Whistlenaut by email, phone, LinkedIn or Instagram to ask about digital marketing and SEO, or request a free consultation for your business website.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/contact/`,
  },
  openGraph: {
    title: 'Contact Whistlenaut | Digital Marketing and SEO Freelancer',
    description: 'Contact Whistlenaut by email, phone, LinkedIn or Instagram to ask about digital marketing and SEO, or request a free consultation for your business website.',
    url: `${siteConfig.siteUrl}/contact/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function ContactPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Whistlenaut | Digital Marketing and SEO Freelancer",
      "description": "Contact Whistlenaut by email, phone, LinkedIn or Instagram to ask about digital marketing and SEO, or request a free consultation for your business website.",
      "url": `${siteConfig.siteUrl}/contact/`,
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
          "name": "Contact",
          "item": `${siteConfig.siteUrl}/contact/`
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
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Contact
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Say hello
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            Tell Whistlenaut about your business. The best first step is a free consultation.
          </p>
        </div>
      </div>

      {/* Content on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[1080px] mx-auto px-5">
          {/* Contact Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16 md:mb-20">
            {/* Email */}
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                Email
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-4 leading-relaxed">
                For detailed project questions.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-semibold text-navy hover:text-[#2F6B50] hover:underline break-all block"
              >
                {siteConfig.email}
              </a>
            </div>

            {/* Phone */}
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                Phone
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-4 leading-relaxed">
                Call for direct conversation.
              </p>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="text-sm font-semibold text-navy hover:text-[#2F6B50] hover:underline block"
              >
                {siteConfig.phone}
              </a>
            </div>

            {/* LinkedIn */}
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                LinkedIn
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-4 leading-relaxed">
                Professional updates and network.
              </p>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-navy hover:text-[#2F6B50] hover:underline block break-all"
              >
                {siteConfig.linkedinUrl.replace(/^https?:\/\//, "")}
              </a>
            </div>

            {/* Instagram */}
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                Instagram
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-4 leading-relaxed">
                Social presence and quick updates.
              </p>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-navy hover:text-[#2F6B50] hover:underline block break-all"
              >
                @whistlenaut
              </a>
            </div>
          </div>

          {/* Audit CTA Action */}
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-9 sm:p-14 text-center max-w-[720px] mx-auto shadow-card">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              Want clear guidance for your online marketing?
            </h2>
            <p className="text-[#4A5E7A] text-base mb-8 leading-relaxed max-w-lg mx-auto">
              Whistlenaut reviews your business goals and online presence and shares clear, honest recommendations. No cost and no pushy sales follow-ups.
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
