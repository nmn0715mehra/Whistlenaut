import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Breadcrumbs } from '../../../components/ui/Breadcrumbs';
import { AuditCtaBand } from '../../../components/ui/AuditCtaBand';
import { blogPosts } from '../../../data/blogPosts';
import { siteConfig } from '../../../config/siteConfig';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

const blogMetaMap: Record<string, { title: string; description: string }> = {
  'seo-myths-and-fixes': {
    title: 'SEO Myths Explained and What to Do Instead | Whistlenaut',
    description: 'Learn the common SEO myths that sound right but don’t help, and the simple fixes that work instead, explained clearly for business owners and beginners.',
  },
  'local-seo-checklist': {
    title: 'A Simple Local SEO Checklist for Any Business | Whistlenaut',
    description: 'Follow a simple local SEO checklist any business can use to show up better in local searches, from your Google profile to reviews and useful local content.',
  },
  'how-google-ranks-a-website': {
    title: 'How Google Finds and Ranks a Website: SEO 101 | Whistlenaut',
    description: 'A calm walkthrough of how Google finds, indexes and ranks a website, with the SEO basics every business owner should understand before making changes.',
  },
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = blogMetaMap[slug];

  if (!meta) {
    return {
      title: { absolute: 'Article Not Found | Whistlenaut' },
      description: 'The requested guide could not be found.',
    };
  }

  return {
    title: {
      absolute: meta.title,
    },
    description: meta.description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/blog/${slug}/`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${siteConfig.siteUrl}/blog/${slug}/`,
      siteName: siteConfig.brandName,
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => 
    post.relatedPostSlugs.includes(p.slug)
  );

  const articleStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": post.title,
      "description": post.metaDescription,
      "datePublished": post.publishDate,
      "dateModified": post.publishDate,
      "author": {
        "@type": "Organization",
        "name": siteConfig.brandName,
        "url": siteConfig.siteUrl
      },
      "publisher": {
        "@type": "Organization",
        "name": siteConfig.brandName,
        "url": siteConfig.siteUrl,
        "logo": {
          "@type": "ImageObject",
          "url": `${siteConfig.siteUrl}/favicon.svg`
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${siteConfig.siteUrl}/blog/${post.slug}/`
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": `${siteConfig.siteUrl}/blog/${post.slug}/`
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />

      {/* Navy Title Band */}
      <div className="bg-[#17305B] text-[#F8F2E7] py-16 md:py-20 lg:py-24">
        <div className="max-w-[1080px] mx-auto px-5">
          <Breadcrumbs
            items={[
              { label: 'Blog', path: '/blog/' },
              { label: post.title }
            ]}
          />
          <div className="inline-block text-xs font-bold uppercase tracking-wider text-[#8CC3A3] mb-3">
            {post.topicTag}
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,6vw,3.4rem)] font-semibold text-[#F8F2E7] leading-[1.14] tracking-[-0.015em] mb-4">
            {post.title}
          </h1>

          {/* Meta bar: Author, Date, Reading Time */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#C3CFE0] pt-2">
            <span>Author: <strong className="text-white font-medium">{siteConfig.brandName}</strong></span>
            <span>•</span>
            <span>{post.formattedDate}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>

      {/* Article Content on Sand Background */}
      <article className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[800px] mx-auto px-5">
          {/* Table of Contents Box */}
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-7 mb-10 shadow-card">
            <h2 className="font-serif text-lg font-semibold text-navy mb-3">
              Table of Contents
            </h2>
            <ol className="space-y-2 text-sm text-navy pl-5 list-decimal">
              {post.toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-[#2F6B50] hover:underline transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Article Introduction */}
          <div className="text-lg text-[#17305B] leading-relaxed mb-10 pb-8 border-b border-[#E6DCC6]">
            <p>{post.intro}</p>
          </div>

          {/* Article Body Sections */}
          <div className="space-y-12 mb-16">
            {post.content.map((sec, idx) => (
              <section 
                key={idx} 
                id={sec.sectionId} 
                className="scroll-mt-24"
              >
                {sec.sectionTitle && (
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
                    {sec.sectionTitle}
                  </h2>
                )}

                <div className="space-y-4 text-base sm:text-lg text-[#17305B] leading-relaxed">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.listItems && (
                  <ul className="my-5 space-y-2 bg-[#FFFDF8] border border-[#E6DCC6] rounded-[18px] p-5 pl-8 list-disc text-sm sm:text-base text-navy">
                    {sec.listItems.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="my-6 p-5 rounded-[18px] bg-[#E3F1E7] border-l-4 border-[#2F6B50] text-sm sm:text-base text-[#17305B] font-medium leading-relaxed">
                    {sec.callout}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section className="pt-10 border-t border-[#E6DCC6] mb-10">
              <h2 className="font-serif text-2xl font-semibold text-navy mb-6">
                Related articles
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}/`}
                    className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-5 sm:p-6 hover:border-[#8CC3A3] hover:translate-y-[-3px] transition-all no-underline group"
                  >
                    <span className="tg inline-block text-[0.78rem] font-bold text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full mb-2">
                      {related.topicTag}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-[#2F6B50] mb-2 leading-snug">
                      {related.title}
                    </h3>
                    <p className="text-xs text-[#4A5E7A] line-clamp-2 m-0">
                      {related.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <AuditCtaBand />
    </>
  );
}
