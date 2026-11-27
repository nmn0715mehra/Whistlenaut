import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Terms of Service for Whistlenaut Digital Marketing Services',
  },
  description: 'Read the terms for using the Whistlenaut website and services, including how free consultations work and why no results or rankings can ever be guaranteed.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/terms/`,
  },
  openGraph: {
    title: 'Terms of Service for Whistlenaut Digital Marketing Services',
    description: 'Read the terms for using the Whistlenaut website and services, including how free consultations work and why no results or rankings can ever be guaranteed.',
    url: `${siteConfig.siteUrl}/terms/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function TermsPage() {
  return (
    <>
      {/* Navy Title Band */}
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Agreement
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Terms of Service
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            Clear, honest rules governing your use of the Whistlenaut website and freelance services.
          </p>
        </div>
      </div>

      {/* Content on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-8 sm:p-12 shadow-card text-[#17305B] text-base leading-relaxed space-y-10">
            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                1. Acceptance of terms
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                By browsing the Whistlenaut website ({siteConfig.domain}) or submitting a consultation request, you agree to these clear and straightforward terms of service. Whistlenaut operates as an independent freelance marketing consultancy.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                2. Nature of the free consultation
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                The free consultation is provided for informational and educational purposes. Whistlenaut examines public signals regarding your online presence and prepares observational recommendations or reports highlighting priority areas of growth. Requesting a consultation creates no binding contractual obligation to hire Whistlenaut for ongoing services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                3. No guarantee of search rankings, sales, or ad returns
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                Whistlenaut makes no guarantees regarding specific Google ranking positions, organic traffic numbers, conversion volumes, or return on advertising spend (ROAS). Search engines evaluate complex, proprietary algorithmic variables, and market competition changes continuously. All recommendations reflect honest, methodical best practices.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                4. Intellectual property and website content
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                All original text, illustrations, logos, and guide articles published on Whistlenaut are the intellectual property of Whistlenaut. You may read, reference, and share links to our guides, provided proper attribution is maintained.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3">
                5. Questions and inquiries
              </h2>
              <p className="text-[#4A5E7A] leading-relaxed">
                If you have questions regarding these terms, please contact Whistlenaut directly via email at <a href={`mailto:${siteConfig.email}`} className="text-navy font-semibold underline hover:text-[#2F6B50]">{siteConfig.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
