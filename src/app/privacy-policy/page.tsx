import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Privacy Policy: How Whistlenaut Handles Your Information',
  },
  description: 'Read how Whistlenaut collects, uses and protects information from the audit form, analytics and cookies, and how to contact Whistlenaut with privacy questions.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/privacy-policy/`,
  },
  openGraph: {
    title: 'Privacy Policy: How Whistlenaut Handles Your Information',
    description: 'Read how Whistlenaut collects, uses and protects information from the audit form, analytics and cookies, and how to contact Whistlenaut with privacy questions.',
    url: `${siteConfig.siteUrl}/privacy-policy/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Navy Title Band */}
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Transparency
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Privacy Policy
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            How Whistlenaut collects, uses, and safeguards information when you visit this website.
          </p>
        </div>
      </div>

      {/* Content on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-8 sm:p-12 shadow-card text-[#17305B] text-base leading-relaxed space-y-10">
            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                1. Information collected via the free consultation form
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                When you request a free consultation, Whistlenaut asks for your name, email address, WhatsApp number, website URL, and your general business type and area. This information is gathered solely to review your online presence, prepare your personalized recommendations, and communicate the findings with you directly.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                2. Form processing and third-party delivery
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                Consultation requests are transmitted securely through Web3Forms to Whistlenaut’s primary inbox ({siteConfig.email}). Web3Forms acts solely as an encrypted transmission processor and does not sell or distribute your contact details to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                3. Analytics and cookies
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                Whistlenaut implements Google Consent Mode v2. By default, analytics and advertising cookies are completely denied until you explicitly click “Accept” on the cookie notice bar. If accepted, aggregated, non-personally identifiable visit counts and page paths are recorded via Google Tag Manager to help improve website performance.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                4. Data retention and no-spam commitment
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                Whistlenaut never sells, rents, or shares your contact information with external marketing companies. Your email and phone details are used exclusively for direct correspondence regarding your marketing consultation and related inquiries.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                5. Contacting Whistlenaut about privacy
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                If you have any questions regarding your data or wish to have your submitted details removed from our correspondence archives, please email <a href={`mailto:${siteConfig.email}`} className="text-navy font-semibold underline hover:text-[#2F6B50]">{siteConfig.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
