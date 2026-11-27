import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
import { BlogListWithStorage } from '../../components/blog/BlogListWithStorage';
import { blogPosts } from '../../data/blogPosts';
import { siteConfig } from '../../config/siteConfig';

export const metadata: Metadata = {
  title: {
    absolute: 'Digital Marketing Blog: SEO Guides and Advice | Whistlenaut',
  },
  description: 'Read Whistlenaut’s calm, plain-language guides on SEO myths, local SEO and beginner basics, and learn how digital marketing works without the confusion.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/blog/`,
  },
  openGraph: {
    title: 'Digital Marketing Blog: SEO Guides and Advice | Whistlenaut',
    description: 'Read Whistlenaut’s calm, plain-language guides on SEO myths, local SEO and beginner basics, and learn how digital marketing works without the confusion.',
    url: `${siteConfig.siteUrl}/blog/`,
    siteName: siteConfig.brandName,
    type: 'website',
  },
};

export default function BlogHubPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Digital Marketing Blog: SEO Guides and Advice | Whistlenaut",
      "description": "Read Whistlenaut’s calm, plain-language guides on SEO myths, local SEO and beginner basics, and learn how digital marketing works without the confusion.",
      "url": `${siteConfig.siteUrl}/blog/`,
      "publisher": {
        "@type": "Organization",
        "name": siteConfig.brandName,
        "url": siteConfig.siteUrl,
      }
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
          "name": "Blog",
          "item": `${siteConfig.siteUrl}/blog/`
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
      <div className="bg-[#17305B] text-[#F8F2E7] py-12 md:py-14">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-2.5">
            Learn SEO calmly
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-3">
            Blog
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            Myths, local SEO and beginner guides, explained in plain language.
          </p>
        </div>
      </div>

      {/* Blog Cards Grid on Sand Background */}
      <div className="py-12 md:py-16">
        <div className="max-w-[1080px] mx-auto px-5">
          <BlogListWithStorage initialPosts={blogPosts} />
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
