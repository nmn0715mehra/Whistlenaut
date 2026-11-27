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
      <div className="bg-[#17305B] text-[#F8F2E7] py-12 md:py-16">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <p className="eb text-xs font-bold tracking-[0.1em] uppercase text-[#8CC3A3] mb-2">
            Contact
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.12] tracking-[-0.015em] mb-3">
            Say hello
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.6]">
            Tell Whistlenaut about your business. The best first step is a free consultation.
          </p>
        </div>
      </div>

      {/* Content on Sand Background */}
      <div className="py-12 md:py-16">
        <div className="max-w-[1080px] mx-auto px-5">
          {/* Contact Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {/* Email */}
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                Email
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-3">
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
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                Phone
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-3">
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
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                LinkedIn
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-3">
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
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                Instagram
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-3">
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
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[26px] p-8 sm:p-10 text-center max-w-[680px] mx-auto shadow-card">
            <h2 className="font-serif text-2xl font-semibold text-navy mb-3">
              Want clear guidance for your online marketing?
            </h2>
            <p className="text-[#4A5E7A] text-sm sm:text-base mb-6 leading-relaxed">
              Whistlenaut reviews your business goals and online presence and shares clear, honest recommendations. No cost and no pushy sales follow-ups.
            </p>
            <Link
              href="/free-seo-audit/"
              className="btn inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform"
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
