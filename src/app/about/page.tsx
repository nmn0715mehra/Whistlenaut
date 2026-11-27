import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'About Whistlenaut: Clear, Honest Digital Marketing Help',
  },
  description: 'Learn the story behind Whistlenaut, a growing freelance digital marketing practice built on clear explanations, honest timelines and steady, measurable work.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/about/`,
  },
  openGraph: {
    title: 'About Whistlenaut: Clear, Honest Digital Marketing Help',
    description: 'Learn the story behind Whistlenaut, a growing freelance digital marketing practice built on clear explanations, honest timelines and steady, measurable work.',
    url: `${siteConfig.siteUrl}/about/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function AboutPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Whistlenaut: Clear, Honest Digital Marketing Help",
      "description": "Learn the story behind Whistlenaut, a growing freelance digital marketing practice built on clear explanations, honest timelines and steady, measurable work.",
      "url": `${siteConfig.siteUrl}/about/`,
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
          "name": "About",
          "item": `${siteConfig.siteUrl}/about/`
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
          <Breadcrumbs items={[{ label: 'About' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            About
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Be noticed. Be found.
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            The whistle is about being noticed and heard. The naut is about navigating digital marketing like a sailor, with a clear map through search, social and ads.
          </p>
        </div>
      </div>

      {/* Content on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[1080px] mx-auto px-5">
          {/* Brand Story Section */}
          <section className="max-w-[780px] mb-16 md:mb-20 text-[#17305B] text-base sm:text-lg leading-relaxed space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-5">
              The idea behind Whistlenaut
            </h2>
            <p>
              Whistlenaut is built on two simple principles: clarity and steady direction. In busy online spaces, businesses often struggle to be heard above the noise. The whistle represents that crisp, unmistakable signal that cuts through confusion.
            </p>
            <p>
              The suffix <em>naut</em> draws inspiration from ancient voyagers navigating vast, shifting waters. Organic search algorithms, user behavior, and online platforms can feel like an unpredictable ocean. Whistlenaut acts as a calm navigator, charting straightforward courses based on honest evidence.
            </p>
          </section>

          {/* Four Working Principles */}
          <section className="mb-16 md:mb-20">
            <div className="mb-10">
              <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-3">
                Our Standards
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                Four working principles
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card">
                <div className="w-11 h-11 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-5">
                  01
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                  Plain language
                </h3>
                <p className="text-[#4A5E7A] text-base leading-relaxed m-0">
                  Everything is explained simply. Digital marketing does not need to sound mysterious or overwhelming.
                </p>
              </div>

              <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card">
                <div className="w-11 h-11 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-5">
                  02
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                  Fundamentals first
                </h3>
                <p className="text-[#4A5E7A] text-base leading-relaxed m-0">
                  Fix the basics before anything fancy. A site needs clean technical crawlability, clear answers, and fast pages.
                </p>
              </div>

              <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card">
                <div className="w-11 h-11 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-5">
                  03
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                  Honest results
                </h3>
                <p className="text-[#4A5E7A] text-base leading-relaxed m-0">
                  Clear timelines, no guarantees. Sustainable search gains take several months of steady, honest work.
                </p>
              </div>

              <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card">
                <div className="w-11 h-11 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-5">
                  04
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">
                  Measure and share
                </h3>
                <p className="text-[#4A5E7A] text-base leading-relaxed m-0">
                  Track changes and share what is learned. We review real Search Console trends rather than vanity numbers.
                </p>
              </div>
            </div>
          </section>

          {/* Personal Note from Founder */}
          <section className="mb-14">
            <div className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[26px] p-6 sm:p-10 shadow-card flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Photo Slot Placeholder */}
              <div 
                className="ph w-[110px] h-[110px] rounded-full bg-[#E3F1E7] border-2 border-dashed border-[#8CC3A3] flex flex-col items-center justify-center text-[#2F6B50] text-xs font-semibold text-center flex-shrink-0"
                aria-label="Founder photo placeholder"
              >
                <span>Your photo</span>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2F6B50] block mb-1">
                  A personal note
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-2.5">
                  A note from the founder
                </h3>
                <p className="text-[#4A5E7A] text-sm sm:text-base leading-relaxed mb-4">
                  Whistlenaut is a growing freelance practice that explains everything it does. I work directly on every consultation and recommendation, making sure you understand the reasons behind every fix. My goal is to give independent businesses and founders honest advice without the agency bloat or confusing marketing jargon.
                </p>
                <div className="text-xs text-[#4A5E7A] bg-[#F8F2E7] p-3 rounded-[12px] border border-[#E6DCC6] mb-4">
                  <strong className="text-navy">Primary tools used:</strong> {siteConfig.founderTools}
                </div>
                <div className="font-serif font-bold text-navy text-lg">
                  {siteConfig.founderName}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
