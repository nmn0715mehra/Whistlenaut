import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { servicesData } from '../data/servicesData';
import { blogPosts } from '../data/blogPosts';
import { siteConfig } from '../config/siteConfig';
import { AuditForm } from '../components/audit/AuditForm';
import { AuditCtaBand } from '../components/ui/AuditCtaBand';

export const metadata: Metadata = {
  title: {
    absolute: 'Whistlenaut | Clear, Honest Digital Marketing and SEO Help',
  },
  description: 'Whistlenaut helps businesses get discovered, remembered and chosen with clear SEO, content, social, email and paid ads support. Get your free consultation.',
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    title: 'Whistlenaut | Clear, Honest Digital Marketing and SEO Help',
    description: 'Whistlenaut helps businesses get discovered, remembered and chosen with clear SEO, content, social, email and paid ads support. Get your free consultation.',
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function HomePage() {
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

  const homeStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": siteConfig.brandName,
      "url": siteConfig.siteUrl,
      "description": siteConfig.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": siteConfig.brandName,
      "url": siteConfig.siteUrl,
      "description": siteConfig.description,
      "image": `${siteConfig.siteUrl}/favicon.svg`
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />

      {/* 1. HERO SECTION */}
      <div className="hero relative overflow-hidden min-h-[calc(100vh-67px)] min-h-[calc(100dvh-67px)] flex flex-col justify-center py-12 md:py-16">
        {/* Floating blobs from reference */}
        <div className="bl b1 absolute rounded-full bg-[#E3F1E7] w-[360px] h-[360px] -right-[90px] -top-[70px] animate-blob-1 pointer-events-none" aria-hidden="true" />
        <div className="bl b2 absolute rounded-full bg-[#8CC3A3] opacity-35 w-[210px] h-[210px] -left-[70px] -bottom-[50px] animate-blob-2 pointer-events-none" aria-hidden="true" />

        <div className="max-w-[1080px] mx-auto px-5 relative z-10">
          <div className="grid gap-12 lg:gap-16 min-[900px]:grid-cols-[1.1fr_0.9fr] items-center">
            {/* Left Content */}
            <div>
              <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-4">
                Discovered. Remembered. Chosen.
              </p>
              <h1 className="font-serif text-[clamp(2.35rem,6.6vw,3.85rem)] font-semibold text-navy leading-[1.16] tracking-[-0.015em] mb-5">
                Digital marketing that helps the right people <span className="hl">find and choose</span> you.
              </h1>
              <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.7] mb-6">
                Clear, honest marketing explained in simple steps.
              </p>
              <div className="flex gap-3.5 sm:gap-4 flex-wrap">
                <a
                  href="#audit"
                  className="btn inline-flex items-center justify-center min-h-[50px] px-7 py-3.5 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform"
                >
                  Get your first consultation free
                </a>
                <a
                  href="#how"
                  className="btn o inline-flex items-center justify-center min-h-[50px] px-7 py-3.5 rounded-full font-semibold text-[1rem] bg-transparent text-navy shadow-[inset_0_0_0_1.5px_#17305B] hover:translate-y-[-2px] transition-transform"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Right Search Mock Card */}
            <div className="mk bg-[#17305B] text-[#F8F2E7] border border-[#3B5C93] rounded-[28px] p-6 sm:p-7 shadow-mock animate-mock" aria-hidden="true">
              <div className="sb bg-[#22427A] rounded-full py-3 px-4 text-[#B8C6DB] text-sm sm:text-[0.95rem] mb-4 flex items-center gap-2">
                <span>🔍</span>
                <span>trusted bakery for birthday cakes</span>
              </div>
              <div className="rs bg-[#2A4D8A] rounded-[20px] p-4 sm:p-5 flex gap-4 items-center mt-4">
                <span className="fv w-10 h-10 rounded-full bg-[#8CC3A3] flex-shrink-0" />
                <div className="flex-1">
                  <b className="text-white text-sm sm:text-base font-semibold">Your Business</b>
                  <div className="ln h-[9px] rounded-[9px] bg-[#3B5C93] my-1.5 w-[80%]" />
                </div>
                <span className="fd ml-auto text-xs font-bold bg-[#8CC3A3] text-[#17305B] px-3 py-1 rounded-full">
                  Found
                </span>
              </div>
              <div className="rs g border border-dashed border-[#3B5C93] bg-transparent rounded-[20px] p-4 sm:p-5 flex gap-4 items-center mt-4">
                <span className="fv w-10 h-10 rounded-full bg-[#8CC3A3] opacity-40 flex-shrink-0" />
                <div className="flex-1">
                  <div className="ln h-[9px] rounded-[9px] bg-[#3B5C93] my-1.5 w-[80%]" />
                  <div className="ln h-[9px] rounded-[9px] bg-[#3B5C93] my-1.5 w-[55%]" />
                </div>
              </div>
              <div className="rs g border border-dashed border-[#3B5C93] bg-transparent rounded-[20px] p-4 sm:p-5 flex gap-4 items-center mt-4">
                <span className="fv w-10 h-10 rounded-full bg-[#8CC3A3] opacity-40 flex-shrink-0" />
                <div className="flex-1">
                  <div className="ln h-[9px] rounded-[9px] bg-[#3B5C93] my-1.5 w-[80%]" />
                  <div className="ln h-[9px] rounded-[9px] bg-[#3B5C93] my-1.5 w-[65%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* THREE TRUST CARDS */}
      <section className="max-w-[1080px] mx-auto px-5 pt-8 md:pt-12 mb-16 md:mb-18">
        <ul className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-3 list-none p-0 m-0">
          {/* Card 1: Navy */}
          <li className="card rv bg-[#17305B] text-[#F8F2E7] border border-[#17305B] rounded-[22px] p-6 sm:p-7 shadow-card hover:translate-y-[-5px] hover:shadow-lift transition-all">
            <i className="n w-10 h-10 rounded-full bg-[#8CC3A3] text-[#17305B] font-bold text-base flex items-center justify-center mb-4 not-italic">
              1
            </i>
            <h3 className="font-serif text-[1.2rem] font-semibold text-[#F8F2E7] mb-2">
              Plain language
            </h3>
            <p className="text-[#C3CFE0] text-[0.9375rem] leading-[1.65] m-0">
              Every term is explained the first time it appears.
            </p>
          </li>

          {/* Card 2: Sage */}
          <li className="card rv bg-[#8CC3A3] text-[#17305B] border border-[#8CC3A3] rounded-[22px] p-6 sm:p-7 shadow-card hover:translate-y-[-5px] hover:shadow-lift transition-all">
            <i className="n w-10 h-10 rounded-full bg-[#17305B] text-[#F8F2E7] font-bold text-base flex items-center justify-center mb-4 not-italic">
              2
            </i>
            <h3 className="font-serif text-[1.2rem] font-semibold text-[#17305B] mb-2">
              No ranking guarantees
            </h3>
            <p className="text-[#23466B] text-[0.9375rem] leading-[1.65] m-0">
              Honest timelines instead of big promises.
            </p>
          </li>

          {/* Card 3: Navy */}
          <li className="card rv bg-[#17305B] text-[#F8F2E7] border border-[#17305B] rounded-[22px] p-6 sm:p-7 shadow-card hover:translate-y-[-5px] hover:shadow-lift transition-all">
            <i className="n w-10 h-10 rounded-full bg-[#8CC3A3] text-[#17305B] font-bold text-base flex items-center justify-center mb-4 not-italic">
              3
            </i>
            <h3 className="font-serif text-[1.2rem] font-semibold text-[#F8F2E7] mb-2">
              Consultation first
            </h3>
            <p className="text-[#C3CFE0] text-[0.9375rem] leading-[1.65] m-0">
              An honest review of your marketing before any commitment.
            </p>
          </li>
        </ul>
      </section>

      {/* 2. FREE CONSULTATION SECTION (FORM ON HOMEPAGE) */}
      <section className="sec pt-14 md:pt-16 pb-18 md:pb-22 scroll-mt-20" id="audit">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="grid gap-10 lg:gap-14 min-[900px]:grid-cols-2 items-start">
            {/* Left Column: Details */}
            <div className="rv">
              <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-3">
                Free, no pressure
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-navy leading-[1.14] tracking-[-0.015em] mb-4">
                Get your first consultation free
              </h2>
              <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.65] mb-6">
                Whistlenaut reviews your current online presence and shares clear, honest recommendations in a 1-on-1 consultation or plain-language report. No cost and no pressure.
              </p>

              <h3 className="font-serif text-[1.25rem] font-semibold text-navy mt-6 mb-3">
                What the consultation covers
              </h3>
              <ul className="text-[#4A5E7A] text-base space-y-2.5 pl-5 list-disc mb-6 leading-relaxed">
                <li>Website clarity and user experience</li>
                <li>Search visibility basics (SEO)</li>
                <li>Social media channels and presence</li>
                <li>Paid ad readiness and audience targeting</li>
                <li>Email and customer follow-up flow</li>
                <li>Clear priority fixes for your growth</li>
              </ul>
            </div>

            {/* Right Column: Form */}
            <div className="rv">
              <AuditForm />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES ON SOFT SAGE TINT (#E3F1E7) */}
      <section className="sec alt bg-[#E3F1E7] py-18 md:py-22 scroll-mt-20" id="services">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="rv mb-8 md:mb-10">
            <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
              What Whistlenaut offers
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy">
              Services
            </h2>
          </div>

          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="card sv rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:translate-y-[-5px] hover:shadow-lift hover:border-[#8CC3A3] transition-all group flex gap-4 items-start no-underline"
              >
                <span className="sn font-serif font-semibold text-[1.15rem] text-[#2F6B50] min-w-[2.2rem] pt-0.5">
                  {s.number}
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-1.5 group-hover:text-[#2F6B50] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                    {s.shortDescription}
                  </p>
                </div>
                <b className="ar font-normal text-xl text-[#2F6B50] self-center group-hover:translate-x-1.5 transition-transform" aria-hidden="true">
                  →
                </b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="sec py-18 md:py-22 scroll-mt-20" id="how">
        <div className="max-w-[1080px] mx-auto px-5 rv">
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
            A steady process
          </p>
          <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy mb-8 md:mb-10">
            How it works
          </h2>
          <ol className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 list-none p-0 m-0">
            {/* Step 1 */}
            <li className="card border-0 border-t-2 border-[#17305B]/25 rounded-none p-0 pt-6 relative before:content-[''] before:absolute before:-top-[7px] before:left-0 before:w-3.5 before:h-3.5 before:rounded-full before:bg-[#8CC3A3]">
              <span className="n block w-auto h-auto bg-transparent rounded-none text-[#2F6B50] font-serif font-semibold text-[2.5rem] leading-none mb-2.5">
                01
              </span>
              <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-2">Consult</h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Review your marketing to see what works and what holds you back.
              </p>
            </li>

            {/* Step 2 */}
            <li className="card border-0 border-t-2 border-[#17305B]/25 rounded-none p-0 pt-6 relative before:content-[''] before:absolute before:-top-[7px] before:left-0 before:w-3.5 before:h-3.5 before:rounded-full before:bg-[#8CC3A3]">
              <span className="n block w-auto h-auto bg-transparent rounded-none text-[#2F6B50] font-serif font-semibold text-[2.5rem] leading-none mb-2.5">
                02
              </span>
              <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-2">Plan</h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Pick clear priorities by likely impact and effort.
              </p>
            </li>

            {/* Step 3 */}
            <li className="card border-0 border-t-2 border-[#17305B]/25 rounded-none p-0 pt-6 relative before:content-[''] before:absolute before:-top-[7px] before:left-0 before:w-3.5 before:h-3.5 before:rounded-full before:bg-[#8CC3A3]">
              <span className="n block w-auto h-auto bg-transparent rounded-none text-[#2F6B50] font-serif font-semibold text-[2.5rem] leading-none mb-2.5">
                03
              </span>
              <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-2">Fix</h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Improve your channels and campaigns, one step at a time.
              </p>
            </li>

            {/* Step 4 */}
            <li className="card border-0 border-t-2 border-[#17305B]/25 rounded-none p-0 pt-6 relative before:content-[''] before:absolute before:-top-[7px] before:left-0 before:w-3.5 before:h-3.5 before:rounded-full before:bg-[#8CC3A3]">
              <span className="n block w-auto h-auto bg-transparent rounded-none text-[#2F6B50] font-serif font-semibold text-[2.5rem] leading-none mb-2.5">
                04
              </span>
              <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-2">Track</h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Check what changes and share what the evidence shows.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 5. FROM THE BLOG */}
      <section className="sec py-18 md:py-22 scroll-mt-20" id="blog">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="rv mb-8 md:mb-10">
            <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
              Plain-language guides
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy">
              From the blog
            </h2>
          </div>

          <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-3">
            {blogPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}/`}
                className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:translate-y-[-5px] hover:shadow-lift hover:border-[#8CC3A3] transition-all no-underline group flex flex-col justify-between"
              >
                <div>
                  <span className="tg inline-block text-[0.78rem] font-bold text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full mb-3">
                    {p.topicTag}
                  </span>
                  <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-2 group-hover:text-[#2F6B50] transition-colors leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                    {p.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT SECTION (ALT BG #E3F1E7) */}
      <section className="sec alt bg-[#E3F1E7] py-18 md:py-22 scroll-mt-20" id="about">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="rv mb-8 md:mb-10">
            <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
              About
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy mb-3">
              Be noticed. Be found.
            </h2>
            <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.65]">
              The whistle is about being noticed and heard. The naut is about navigating digital marketing like a sailor, with a clear map through search, social and ads.
            </p>
          </div>

          {/* 4 Working Principles */}
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10 md:mb-12">
            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <div className="w-10 h-10 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-4">
                01
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy mb-2">
                Plain language
              </h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Everything is explained simply. Digital marketing does not need to sound mysterious or overwhelming.
              </p>
            </div>

            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <div className="w-10 h-10 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-4">
                02
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy mb-2">
                Fundamentals first
              </h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Fix the basics before anything fancy. A site needs clean technical crawlability, clear answers, and fast pages.
              </p>
            </div>

            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <div className="w-10 h-10 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-4">
                03
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy mb-2">
                Honest results
              </h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Clear timelines, no guarantees. Sustainable search gains take several months of steady, honest work.
              </p>
            </div>

            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <div className="w-10 h-10 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center mb-4">
                04
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy mb-2">
                Measure and share
              </h3>
              <p className="text-[#4A5E7A] text-sm leading-relaxed m-0">
                Track changes and share what is learned. Data should tell a plain-language story you understand.
              </p>
            </div>
          </div>

          {/* Personal Note from Founder */}
          <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[26px] p-7 sm:p-9 shadow-card flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div
              className="ph w-[100px] h-[100px] rounded-full bg-[#E3F1E7] border-2 border-dashed border-[#8CC3A3] flex flex-col items-center justify-center text-[#2F6B50] text-xs font-semibold text-center flex-shrink-0"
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
              <div className="text-xs text-[#4A5E7A] bg-[#F8F2E7] p-3 rounded-[12px] border border-[#E6DCC6] mb-2.5">
                <strong className="text-navy">Primary tools used:</strong> {siteConfig.founderTools}
              </div>
              <div className="font-serif font-bold text-navy text-base">
                {siteConfig.founderName}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section className="sec py-18 md:py-22 scroll-mt-20" id="contact">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="rv mb-8 md:mb-10">
            <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
              Contact
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy mb-3">
              Say hello
            </h2>
            <p className="lead text-lg sm:text-[1.2rem] text-[#4A5E7A] max-w-[34em] leading-[1.65]">
              Tell Whistlenaut about your business. The best first step is a free consultation.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10 md:mb-12">
            {/* Email */}
            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-lg font-semibold text-navy mb-1.5">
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
            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-lg font-semibold text-navy mb-1.5">
                Phone
              </h3>
              <p className="text-xs text-[#4A5E7A] mb-3">
                Call for direct conversation.
              </p>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                className="text-sm font-semibold text-navy hover:text-[#2F6B50] hover:underline block"
              >
                {siteConfig.phone}
              </a>
            </div>

            {/* LinkedIn */}
            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-lg font-semibold text-navy mb-1.5">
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
                {siteConfig.linkedinUrl.replace(/^https?:\/\//, '')}
              </a>
            </div>

            {/* Instagram */}
            <div className="card rv bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card hover:border-[#8CC3A3] transition-all">
              <h3 className="font-serif text-lg font-semibold text-navy mb-1.5">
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

          <div className="rv flex gap-4 flex-wrap pt-2">
            <a
              href="#audit"
              className="btn inline-flex items-center justify-center min-h-[50px] px-8 py-3.5 rounded-full font-semibold text-[1rem] bg-navy text-[#F8F2E7] shadow-btn hover:translate-y-[-2px] transition-transform"
            >
              Get your first consultation free
            </a>
          </div>
        </div>
      </section>

      {/* 8. QUICK ANSWERS / FAQ (ALT BG #E3F1E7) */}
      <section className="sec alt bg-[#E3F1E7] py-18 md:py-22 scroll-mt-20" id="faq">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="rv">
            <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] mb-2.5">
              Quick answers
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold text-navy mb-6 md:mb-8">
              A few things people ask
            </h2>

            <div className="space-y-4">
              <details className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 sm:p-6 group shadow-card">
                <summary className="cursor-pointer font-serif font-semibold text-base sm:text-lg text-navy list-none flex justify-between items-center gap-4">
                  <span>How long do marketing results take?</span>
                  <span className="text-xl font-normal text-navy group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="text-[#4A5E7A] text-sm sm:text-base leading-relaxed mt-3 pt-3 border-t border-[#E6DCC6]/60 m-0">
                  SEO and content marketing usually take several months to build steady organic traffic. Paid ads can yield traffic sooner once campaigns launch. Steady progress is always measurable.
                </p>
              </details>

              <details className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 sm:p-6 group shadow-card">
                <summary className="cursor-pointer font-serif font-semibold text-base sm:text-lg text-navy list-none flex justify-between items-center gap-4">
                  <span>What’s included in the free consultation?</span>
                  <span className="text-xl font-normal text-navy group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="text-[#4A5E7A] text-sm sm:text-base leading-relaxed mt-3 pt-3 border-t border-[#E6DCC6]/60 m-0">
                  A plain-language review of your current marketing channels and clear recommendations on what to prioritize first, sent by email or discussed 1-on-1.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BAND */}
      <AuditCtaBand buttonHref="#audit" />
    </>
  );
}
