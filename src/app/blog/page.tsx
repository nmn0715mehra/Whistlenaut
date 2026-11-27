import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../components/ui/AuditCtaBand';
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
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <p className="eb text-xs font-bold tracking-[0.12em] uppercase text-[#8CC3A3] mb-3">
            Learn SEO calmly
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            Blog
          </h1>
          <p className="lead text-lg sm:text-[1.2rem] text-[#C3CFE0] max-w-[34em] leading-[1.65]">
            Myths, local SEO and beginner guides, explained in plain language.
          </p>
        </div>
      </div>

      {/* Blog Cards Grid on Sand Background */}
      <div className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20 md:mb-24">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:translate-y-[-5px] hover:shadow-lift hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4A5E7A] mb-3.5">
                    <span className="tg inline-block text-[0.78rem] font-bold text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full mb-0">
                      {post.topicTag}
                    </span>
                    <span className="font-medium">{post.readTime}</span>
                  </div>

                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3 leading-snug">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-[#2F6B50] transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-[#4A5E7A] text-sm leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6DCC6]/70 flex items-center justify-between text-xs">
                  <span className="text-[#4A5E7A]">{post.formattedDate}</span>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="font-semibold text-navy hover:text-[#2F6B50] inline-flex items-center gap-1 group"
                  >
                    <span>Read guide</span>
                    <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <AuditCtaBand />
    </>
  );
}
