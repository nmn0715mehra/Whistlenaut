import type { MetadataRoute } from 'next';
import { servicesData } from '../data/servicesData';
import { blogPosts } from '../data/blogPosts';
import { siteConfig } from '../config/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const coreRoutes = [
    '/',
    '/free-seo-audit/',
    '/services/',
    '/blog/',
    '/about/',
    '/contact/',
    '/privacy-policy/',
    '/terms/',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === '/' ? 'weekly' : route === '/free-seo-audit/' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: route === '/' ? 1.0 : route === '/free-seo-audit/' ? 0.9 : 0.8,
  }));

  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: service.slug === 'seo' ? 0.9 : 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.publishDate),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...coreRoutes, ...serviceRoutes, ...blogRoutes];
}
