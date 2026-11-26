import React from 'react';
import type { Metadata } from 'next';
import { AuditForm } from '../../components/audit/AuditForm';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Free SEO Audit: Get a PDF Report of Top Fixes | Whistlenaut',
  },
  description: 'Request a free SEO audit from Whistlenaut. Share your site and business details, and get a clear PDF report with the top fixes sent straight to your email.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/free-seo-audit/`,
  },
  openGraph: {
    title: 'Free SEO Audit: Get a PDF Report of Top Fixes | Whistlenaut',
    description: 'Request a free SEO audit from Whistlenaut. Share your site and business details, and get a clear PDF report with the top fixes sent straight to your email.',
    url: `${siteConfig.siteUrl}/free-seo-audit/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function FreeSeoAuditPage() {
  const faqData = [
    {
      question: "How long does SEO take?",
      answer: "Usually several months. It depends on competition and where the site starts. No one can promise a ranking, but steady progress is measurable."
    },
    {
      question: "What’s included in the free audit?",
      answer: "A PDF report with the top fixes for your site, sent by email."
    }
  ];

  const auditStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Free SEO Audit: Get a PDF Report of Top Fixes | Whistlenaut",
      "description": "Request a free SEO audit from Whistlenaut. Share your site and business details, and get a clear PDF report with the top fixes sent straight to your email.",
      "url": `${siteConfig.siteUrl}/free-seo-audit/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    }
  ];

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(auditStructuredData) }}
      />

      <div className="py-12 md:py-16">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="grid gap-10 min-[900px]:grid-cols-2 items-start mb-16">
            {/* Left Content Column */}
            <div>
              <p className="eb text-xs font-bold tracking-[0.1em] uppercase text-[#2F6B50] mb-2">
                Free, no pressure
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-navy leading-[1.12] tracking-[-0.015em] mb-4">
                Get a free SEO audit
              </h1>
              <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.6] mb-8">
                Whistlenaut reviews your site and sends a PDF report with the top fixes by email.
              </p>

              <h3 className="font-serif text-[1.3rem] font-semibold text-navy mt-8 mb-3">
                What the audit looks at
              </h3>
              <ul className="text-[#4A5E7A] text-sm sm:text-base space-y-2 pl-5 list-disc mb-10 leading-relaxed">
                <li>Page titles and descriptions</li>
                <li>Headings and content clarity</li>
                <li>Page speed basics</li>
                <li>Mobile friendliness</li>
                <li>Indexing and sitemap</li>
                <li>Local listing basics</li>
              </ul>

              {/* FAQ Accordion on Audit page */}
              <div className="mt-8 pt-8 border-t border-[#E6DCC6]">
                <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-4">
                  Common audit questions
                </h3>
                <div className="space-y-3">
                  {faqData.map((faq, idx) => (
                    <details key={idx} className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-4 group">
                      <summary className="cursor-pointer font-serif font-semibold text-base sm:text-lg text-navy list-none flex justify-between items-center gap-4">
                        <span>{faq.question}</span>
                        <span className="text-xl font-normal text-navy group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                      </summary>
                      <p className="text-[#4A5E7A] text-sm leading-relaxed mt-2.5 pt-2.5 border-t border-[#E6DCC6]/60 m-0">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div>
              <AuditForm />
            </div>
          </div>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
