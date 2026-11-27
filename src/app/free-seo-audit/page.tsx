import React from 'react';
import type { Metadata } from 'next';
import { AuditForm } from '../../components/audit/AuditForm';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Free Consultation: Get Clear Marketing Advice | Whistlenaut',
  },
  description: 'Request your free consultation with Whistlenaut. Share your business goals and get clear, honest digital marketing recommendations sent straight to your email.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/free-seo-audit/`,
  },
  openGraph: {
    title: 'Free Consultation: Get Clear Marketing Advice | Whistlenaut',
    description: 'Request your free consultation with Whistlenaut. Share your business goals and get clear, honest digital marketing recommendations sent straight to your email.',
    url: `${siteConfig.siteUrl}/free-seo-audit/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function FreeSeoAuditPage() {
  const faqData = [
    {
      question: "How long do marketing results take?",
      answer: "SEO and content marketing usually take several months to build steady organic traffic. Paid ads can yield traffic sooner once campaigns launch. Steady progress is always measurable."
    },
    {
      question: "What’s included in the free consultation?",
      answer: "A plain-language review of your current marketing channels and clear recommendations on what to prioritize first, sent by email or discussed 1-on-1."
    }
  ];

  const auditStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Free Consultation: Get Clear Marketing Advice | Whistlenaut",
      "description": "Request your free consultation with Whistlenaut. Share your business goals and get clear, honest digital marketing recommendations sent straight to your email.",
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

      <div className="py-16 md:py-20">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="grid gap-10 lg:gap-14 min-[900px]:grid-cols-2 items-start mb-14 md:mb-16">
            {/* Left Content Column */}
            <div>
              <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-3">
                Free, no pressure
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-navy leading-[1.14] tracking-[-0.015em] mb-4">
                Get your first consultation free
              </h1>
              <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.65] mb-8">
                Whistlenaut reviews your current online presence and shares clear, honest recommendations in a 1-on-1 consultation or plain-language report. No cost and no pressure.
              </p>

              <h3 className="font-serif text-[1.3rem] font-semibold text-navy mt-8 mb-4">
                What the consultation covers
              </h3>
              <ul className="text-[#4A5E7A] text-base space-y-3 pl-5 list-disc mb-10 leading-relaxed">
                <li>Website clarity and user experience</li>
                <li>Search visibility basics (SEO)</li>
                <li>Social media channels and presence</li>
                <li>Paid ad readiness and audience targeting</li>
                <li>Email and customer follow-up flow</li>
                <li>Clear priority fixes for your growth</li>
              </ul>

              {/* FAQ Accordion on Audit page */}
              <div className="mt-10 pt-10 border-t border-[#E6DCC6]">
                <h3 className="font-serif text-[1.25rem] font-semibold text-navy mb-5">
                  Common consultation questions
                </h3>
                <div className="space-y-4">
                  {faqData.map((faq, idx) => (
                    <details key={idx} className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-5 sm:p-6 group shadow-card">
                      <summary className="cursor-pointer font-serif font-semibold text-base sm:text-lg text-navy list-none flex justify-between items-center gap-4">
                        <span>{faq.question}</span>
                        <span className="text-xl font-normal text-navy group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                      </summary>
                      <p className="text-[#4A5E7A] text-base leading-relaxed mt-3 pt-3 border-t border-[#E6DCC6]/60 m-0">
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
