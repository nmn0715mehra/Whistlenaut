import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../../components/ui/AuditCtaBand';
import { servicesData } from '../../../data/servicesData';
import { blogPosts } from '../../../data/blogPosts';
import { siteConfig } from '../../../config/siteConfig';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

const serviceMetaMap: Record<string, { title: string; description: string }> = {
  'seo': {
    title: 'SEO Services for Small Businesses & Startups | Whistlenaut',
    description: 'Whistlenaut’s SEO services cover local, on-page, technical, link building, e-commerce and audits, helping the right people find you on Google and Maps.',
  },
  'content-marketing': {
    title: 'Content Marketing: Blogs, Copy and Guides | Whistlenaut',
    description: 'Whistlenaut creates useful blog posts, website copy and guides that earn trust and attention. See how content marketing supports your SEO and your customers.',
  },
  'social-media-marketing': {
    title: 'Social Media Marketing for Growing Brands | Whistlenaut',
    description: 'Whistlenaut plans and shapes consistent social media content, from calendars to post copy, to help your business build an audience over time with a clear plan.',
  },
  'email-marketing': {
    title: 'Email Marketing: Newsletters and Follow-Ups | Whistlenaut',
    description: 'Whistlenaut builds simple email marketing, including welcome emails, newsletters and follow-ups, that keep customers and leads connected with your business.',
  },
  'paid-ads': {
    title: 'Paid Ads on Google and Meta: Planned for You | Whistlenaut',
    description: 'Whistlenaut plans and manages Google and Meta ad campaigns around your budget, with careful audience research, clear tracking and honest monthly reviews.',
  },
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = serviceMetaMap[slug];

  if (!meta) {
    return {
      title: { absolute: 'Service Not Found | Whistlenaut' },
      description: 'The requested service could not be found.',
    };
  }

  return {
    title: {
      absolute: meta.title,
    },
    description: meta.description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/services/${slug}/`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${siteConfig.siteUrl}/services/${slug}/`,
      siteName: siteConfig.brandName,
      type: 'website',
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedBlogPost = blogPosts.find((p) => p.slug === service.relatedBlogSlug);

  const serviceStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `${service.title} — ${siteConfig.brandName}`,
      "description": service.shortDescription,
      "provider": {
        "@type": "ProfessionalService",
        "name": siteConfig.brandName,
        "url": siteConfig.siteUrl
      },
      "serviceType": service.title,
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": service.title,
          "item": `${siteConfig.siteUrl}/services/${service.slug}/`
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }}
      />

      {/* Navy Title Band matching reference design */}
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs
            items={[
              { label: 'Services', path: '/services/' },
              { label: service.title }
            ]}
          />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Service {service.number}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            {service.title}
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            {service.heroSummary}
          </p>
          <div className="mt-8">
            <Link
              href="/free-seo-audit/"
              className="btn s inline-flex items-center justify-center min-h-[50px] px-8 py-3.5 rounded-full font-semibold text-[#17305B] bg-[#8CC3A3] hover:translate-y-[-2px] transition-transform shadow-btn"
            >
              Get your first consultation free
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content on Sand Background */}
      <article className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[840px] mx-auto px-5">
          {/* 1. What it is */}
          <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              What it is
            </h2>
            <div className="text-[#17305B] text-base sm:text-lg leading-relaxed space-y-4">
              <p>{service.whatItIs}</p>
            </div>
          </section>

          {/* Special Flagship SEO Page: Six Sub-sections */}
          {service.seoSections && service.seoSections.length > 0 && (
            <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
              <div className="mb-8">
                <p className="eb text-xs font-bold tracking-[0.1em] uppercase text-[#2F6B50] mb-2">
                  Comprehensive Scope
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  Six core areas of Whistlenaut SEO
                </h2>
              </div>

              <div className="space-y-6">
                {service.seoSections.map((sec, idx) => (
                  <div 
                    key={idx}
                    className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 shadow-card"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-8 h-8 rounded-full bg-[#E3F1E7] text-[#2F6B50] font-bold text-sm flex items-center justify-center flex-shrink-0">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {sec.title}
                      </h3>
                    </div>
                    <p className="text-[#4A5E7A] text-sm sm:text-base leading-relaxed mb-4">
                      {sec.description}
                    </p>
                    <ul className="text-xs sm:text-sm text-[#17305B] space-y-1.5 pl-4 list-disc">
                      {sec.keyPoints.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 2. Who it's for */}
          <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              Who it’s for
            </h2>
            <p className="text-[#4A5E7A] text-base mb-6">
              This service is planned specifically for organizations seeking steady, honest results:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.whoItsFor.map((item, index) => (
                <div 
                  key={index}
                  className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-4 sm:p-5 shadow-card flex items-start gap-3"
                >
                  <span className="text-[#2F6B50] font-bold text-base mt-0.5" aria-hidden="true">✓</span>
                  <span className="text-sm sm:text-base text-navy leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 3. What's included (short list) */}
          <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              What’s included
            </h2>
            <p className="text-[#4A5E7A] text-base mb-6">
              Every engagement focuses on tangible, documented improvements:
            </p>
            <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-8 shadow-card">
              <ul className="space-y-4">
                {service.whatIncluded.map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#E3F1E7] text-[#2F6B50] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-sm sm:text-base text-navy leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. How it works (four steps) */}
          <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
              How it works
            </h2>
            <p className="text-[#4A5E7A] text-base mb-8">
              Whistlenaut follows an orderly four-step progression to keep our work calm and transparent:
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {service.howItWorks.map((step) => (
                <div 
                  key={step.step}
                  className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2F6B50]">
                      Step 0{step.step}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#8CC3A3] text-[#17305B] font-serif font-bold text-sm flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4A5E7A] leading-relaxed m-0">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Honest expectations */}
          <section className="mb-14 pb-12 border-b border-[#E6DCC6]">
            <div className="bg-[#E3F1E7] border border-[#8CC3A3]/60 rounded-[22px] p-6 sm:p-8">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#17305B] mb-3">
                Honest expectations
              </h2>
              <p className="text-sm sm:text-base text-[#17305B] leading-relaxed m-0">
                {service.honestExpectations}
              </p>
            </div>
          </section>

          {/* 6. Related Services and Reading */}
          <section className="mb-10">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-6">
              Related services and reading
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              {service.relatedServices[0] && (
                <Link
                  href={`/services/${service.relatedServices[0].slug}/`}
                  className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-5 hover:border-[#8CC3A3] hover:translate-y-[-3px] transition-all no-underline group"
                >
                  <span className="text-xs font-bold text-[#2F6B50] uppercase tracking-wider block mb-1">
                    Related Service
                  </span>
                  <h3 className="font-serif text-base font-semibold text-navy group-hover:text-[#2F6B50] mb-2">
                    {service.relatedServices[0].title}
                  </h3>
                  <span className="text-xs font-medium text-navy flex items-center gap-1 group-hover:underline">
                    Explore service →
                  </span>
                </Link>
              )}

              {service.relatedServices[1] && (
                <Link
                  href={`/services/${service.relatedServices[1].slug}/`}
                  className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-5 hover:border-[#8CC3A3] hover:translate-y-[-3px] transition-all no-underline group"
                >
                  <span className="text-xs font-bold text-[#2F6B50] uppercase tracking-wider block mb-1">
                    Related Service
                  </span>
                  <h3 className="font-serif text-base font-semibold text-navy group-hover:text-[#2F6B50] mb-2">
                    {service.relatedServices[1].title}
                  </h3>
                  <span className="text-xs font-medium text-navy flex items-center gap-1 group-hover:underline">
                    Explore service →
                  </span>
                </Link>
              )}

              {relatedBlogPost && (
                <Link
                  href={`/blog/${relatedBlogPost.slug}/`}
                  className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-5 hover:border-[#8CC3A3] hover:translate-y-[-3px] transition-all no-underline group"
                >
                  <span className="text-xs font-bold text-[#2F6B50] uppercase tracking-wider block mb-1">
                    Helpful Guide
                  </span>
                  <h3 className="font-serif text-base font-semibold text-navy group-hover:text-[#2F6B50] mb-2 line-clamp-2">
                    {relatedBlogPost.title}
                  </h3>
                  <span className="text-xs font-medium text-navy flex items-center gap-1 group-hover:underline">
                    Read article →
                  </span>
                </Link>
              )}
            </div>
          </section>
        </div>
      </article>

      <AuditCtaBand />
    </>
  );
}
