import { blogPosts, BlogPost } from '../data/blogPosts';
import { servicesData } from '../data/servicesData';
import { seoMetadata } from '../config/seoMetadata';
import { siteConfig } from '../config/siteConfig';
import {
  AdminBlogPost,
  AIIdea,
  AdminSettings,
  LeadItem,
  ServiceManagerItem,
  PageMetadataItem,
  WebsiteSettings,
} from '../types/adminBlog';

const POSTS_KEY = 'whistlenaut_admin_blog_posts';
const IDEAS_KEY = 'whistlenaut_admin_ai_ideas';
const SETTINGS_KEY = 'whistlenaut_admin_settings';
const AUTH_KEY = 'whistlenaut_admin_auth';
const LEADS_KEY = 'whistlenaut_admin_leads';
const SERVICES_KEY = 'whistlenaut_admin_services';
const PAGES_KEY = 'whistlenaut_admin_pages';
const WEBSITE_SETTINGS_KEY = 'whistlenaut_admin_website_settings';

export const DEFAULT_PASSCODE = 'whistle2026';

export const DEFAULT_SETTINGS: AdminSettings = {
  passcode: DEFAULT_PASSCODE,
  geminiApiKey: '',
  aiModel: 'gemini-2.5-flash',
  authorName: 'Naman Mehra',
};

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
  brandName: siteConfig.brandName,
  domain: siteConfig.domain,
  siteUrl: siteConfig.siteUrl,
  tagline: siteConfig.tagline,
  descriptor: siteConfig.descriptor,
  description: siteConfig.description,
  founderName: siteConfig.founderName,
  email: siteConfig.email,
  phone: siteConfig.phone,
  whatsappNumber: siteConfig.whatsappNumber,
  whatsappPrefillMessage: siteConfig.whatsappPrefillMessage,
  linkedinUrl: siteConfig.linkedinUrl,
  instagramUrl: siteConfig.instagramUrl,
  web3formsAccessKey: siteConfig.web3formsAccessKey,
  gtmId: siteConfig.gtmId,
  gscVerification: siteConfig.gscVerification,
  adminPasscode: DEFAULT_PASSCODE,
  geminiApiKey: '',
  aiModel: 'gemini-2.5-flash',
};

// Initial sample leads for CRM
export const INITIAL_LEADS: LeadItem[] = [
  {
    id: 'lead-1',
    name: 'Rohit Verma',
    email: 'rohit.verma@example.com',
    whatsapp: '919876543210',
    websiteUrl: 'https://theorganicloaf.in',
    businessTypeAndCity: 'Artisan Bakery & Cafe, Jaipur',
    date: '2026-11-26T14:30:00.000Z',
    status: 'new',
    notes: 'Looking for local SEO and Google Maps optimization to attract weekend brunch crowds.',
    source: 'Free Consultation Form',
  },
  {
    id: 'lead-2',
    name: 'Ananya Sharma',
    email: 'ananya@sharmalegal.com',
    whatsapp: '919811223344',
    websiteUrl: 'https://sharmalegal.com',
    businessTypeAndCity: 'Corporate & IP Law Boutique, Delhi',
    date: '2026-11-25T11:15:00.000Z',
    status: 'contacted',
    notes: 'Sent initial audit findings on organic search visibility and competitors. Follow-up call booked for Friday.',
    source: 'Free Consultation Form',
  },
  {
    id: 'lead-3',
    name: 'Karan Patel',
    email: 'karan@urbanrootsdecor.com',
    whatsapp: '919822334455',
    websiteUrl: 'https://urbanrootsdecor.com',
    businessTypeAndCity: 'E-commerce Home Decor, Mumbai',
    date: '2026-11-24T09:45:00.000Z',
    status: 'in_progress',
    notes: 'Evaluating Meta and Google Shopping ad campaigns with an initial trial budget.',
    source: 'Contact Page Inquiry',
  },
];

// Initial baseline services from servicesData.ts
export function getInitialServices(): ServiceManagerItem[] {
  return servicesData.map((s) => ({
    id: s.id,
    slug: s.slug,
    number: s.number,
    title: s.title,
    shortDescription: s.shortDescription,
    heroSummary: s.heroSummary,
    whatIncluded: s.whatIncluded,
    whoItsFor: s.whoItsFor,
    active: true,
  }));
}

// Initial baseline pages from seoMetadata.js
export function getInitialPages(): PageMetadataItem[] {
  return seoMetadata.map((p) => {
    let section: 'main' | 'service' | 'blog' | 'legal' = 'main';
    if (p.path.startsWith('/services/')) section = 'service';
    else if (p.path.startsWith('/blog/')) section = 'blog';
    else if (p.path.includes('privacy') || p.path.includes('terms')) section = 'legal';
    return {
      path: p.path,
      title: p.title,
      description: p.description,
      section,
    };
  });
}

// Baseline posts from blogPosts.ts
export function getInitialPosts(): AdminBlogPost[] {
  return blogPosts.map((post, idx) => ({
    ...post,
    id: `static-${idx + 1}-${post.slug}`,
    status: 'active',
    createdAt: post.publishDate,
    updatedAt: post.publishDate,
    isAiGenerated: false,
  }));
}

// --- AUTHENTICATION ---
export function checkIsAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(AUTH_KEY) === 'true' || localStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAuthenticated(status: boolean, remember: boolean = false): void {
  if (typeof window === 'undefined') return;
  try {
    if (status) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      if (remember) {
        localStorage.setItem(AUTH_KEY, 'true');
      }
    } else {
      sessionStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_KEY);
    }
  } catch (err) {
    console.error('Failed to set auth state:', err);
  }
}

// --- BLOG POSTS ---
export function getAdminPosts(): AdminBlogPost[] {
  if (typeof window === 'undefined') {
    return getInitialPosts();
  }

  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (!raw) {
      const initial = getInitialPosts();
      localStorage.setItem(POSTS_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getInitialPosts();
  } catch {
    return getInitialPosts();
  }
}

export function saveAdminPosts(posts: AdminBlogPost[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch (err) {
    console.error('Failed to save posts to localStorage:', err);
  }
}

// --- AI IDEAS ---
export function getAIIdeas(): AIIdea[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(IDEAS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAIIdeas(ideas: AIIdea[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
  } catch (err) {
    console.error('Failed to save AI ideas:', err);
  }
}

// --- ADMIN SETTINGS ---
export function getAdminSettings(): AdminSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAdminSettings(settings: AdminSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save settings:', err);
  }
}

// --- LEADS CRM ---
export function getStoredLeads(): LeadItem[] {
  if (typeof window === 'undefined') return INITIAL_LEADS;
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    if (!raw) {
      localStorage.setItem(LEADS_KEY, JSON.stringify(INITIAL_LEADS));
      return INITIAL_LEADS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_LEADS;
  } catch {
    return INITIAL_LEADS;
  }
}

export function saveStoredLeads(leads: LeadItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  } catch (err) {
    console.error('Failed to save leads:', err);
  }
}

export function addLead(leadData: Omit<LeadItem, 'id' | 'date'>): LeadItem {
  const newLead: LeadItem = {
    ...leadData,
    id: `lead_${Date.now()}`,
    date: new Date().toISOString(),
  };
  const current = getStoredLeads();
  saveStoredLeads([newLead, ...current]);
  return newLead;
}

export function updateLead(updated: LeadItem): void {
  const current = getStoredLeads();
  const next = current.map((l) => (l.id === updated.id ? updated : l));
  saveStoredLeads(next);
}

export function deleteLead(id: string): void {
  const current = getStoredLeads();
  saveStoredLeads(current.filter((l) => l.id !== id));
}

export function exportLeadsCSV(leads: LeadItem[]): string {
  const headers = ['ID', 'Date', 'Name', 'Email', 'WhatsApp', 'Business & City', 'Website', 'Status', 'Source', 'Notes'];
  const rows = leads.map((l) => [
    `"${l.id}"`,
    `"${new Date(l.date).toLocaleString()}"`,
    `"${l.name.replace(/"/g, '""')}"`,
    `"${l.email.replace(/"/g, '""')}"`,
    `"${l.whatsapp.replace(/"/g, '""')}"`,
    `"${l.businessTypeAndCity.replace(/"/g, '""')}"`,
    `"${(l.websiteUrl || '').replace(/"/g, '""')}"`,
    `"${l.status}"`,
    `"${(l.source || '').replace(/"/g, '""')}"`,
    `"${(l.notes || '').replace(/"/g, '""')}"`,
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

// --- SERVICES MANAGER ---
export function getStoredServices(): ServiceManagerItem[] {
  if (typeof window === 'undefined') return getInitialServices();
  try {
    const raw = localStorage.getItem(SERVICES_KEY);
    if (!raw) {
      const initial = getInitialServices();
      localStorage.setItem(SERVICES_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getInitialServices();
  } catch {
    return getInitialServices();
  }
}

export function saveStoredServices(services: ServiceManagerItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  } catch (err) {
    console.error('Failed to save services:', err);
  }
}

// --- PAGES & SEO METADATA ---
export function getStoredPages(): PageMetadataItem[] {
  if (typeof window === 'undefined') return getInitialPages();
  try {
    const raw = localStorage.getItem(PAGES_KEY);
    if (!raw) {
      const initial = getInitialPages();
      localStorage.setItem(PAGES_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getInitialPages();
  } catch {
    return getInitialPages();
  }
}

export function saveStoredPages(pages: PageMetadataItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PAGES_KEY, JSON.stringify(pages));
  } catch (err) {
    console.error('Failed to save pages:', err);
  }
}

// --- FULL WEBSITE SETTINGS ---
export function getStoredWebsiteSettings(): WebsiteSettings {
  if (typeof window === 'undefined') return DEFAULT_WEBSITE_SETTINGS;
  try {
    const raw = localStorage.getItem(WEBSITE_SETTINGS_KEY);
    if (!raw) {
      localStorage.setItem(WEBSITE_SETTINGS_KEY, JSON.stringify(DEFAULT_WEBSITE_SETTINGS));
      return DEFAULT_WEBSITE_SETTINGS;
    }
    return { ...DEFAULT_WEBSITE_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_WEBSITE_SETTINGS;
  }
}

export function saveStoredWebsiteSettings(settings: WebsiteSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WEBSITE_SETTINGS_KEY, JSON.stringify(settings));
    // Also sync the passcode to admin settings
    const adminSettings = getAdminSettings();
    saveAdminSettings({
      ...adminSettings,
      passcode: settings.adminPasscode,
      geminiApiKey: settings.geminiApiKey,
      aiModel: settings.aiModel,
    });
  } catch (err) {
    console.error('Failed to save website settings:', err);
  }
}

// Convert AdminBlogPost[] to clean TypeScript code for src/data/blogPosts.ts
export function generateTypeScriptCode(posts: AdminBlogPost[]): string {
  const cleanPosts: BlogPost[] = posts
    .filter((p) => p.status === 'active')
    .map((p) => {
      const { slug, title, metaDescription, publishDate, formattedDate, readTime, topicTag, excerpt, intro, toc, content, relatedPostSlugs } = p;
      return { slug, title, metaDescription, publishDate, formattedDate, readTime, topicTag, excerpt, intro, toc, content, relatedPostSlugs };
    });

  return `export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  publishDate: string;
  formattedDate: string;
  readTime: string;
  topicTag: string;
  excerpt: string;
  intro: string;
  toc: { id: string; title: string }[];
  content: {
    sectionId?: string;
    sectionTitle?: string;
    paragraphs: string[];
    callout?: string;
    listItems?: string[];
  }[];
  relatedPostSlugs: string[];
}

export const blogPosts: BlogPost[] = ${JSON.stringify(cleanPosts, null, 2)};
`;
}

// Convert WebsiteSettings to clean TypeScript code for src/config/siteConfig.ts
export function generateSiteConfigTypeScript(settings: WebsiteSettings): string {
  return `export const siteConfig = {
  brandName: ${JSON.stringify(settings.brandName)},
  domain: ${JSON.stringify(settings.domain)},
  siteUrl: ${JSON.stringify(settings.siteUrl)},
  tagline: ${JSON.stringify(settings.tagline)},
  descriptor: ${JSON.stringify(settings.descriptor)},
  description: ${JSON.stringify(settings.description)},
  founderName: ${JSON.stringify(settings.founderName)},
  email: ${JSON.stringify(settings.email)},
  phone: ${JSON.stringify(settings.phone)},
  whatsappNumber: ${JSON.stringify(settings.whatsappNumber)},
  whatsappPrefillMessage: ${JSON.stringify(settings.whatsappPrefillMessage)},
  linkedinUrl: ${JSON.stringify(settings.linkedinUrl)},
  instagramUrl: ${JSON.stringify(settings.instagramUrl)},
  web3formsAccessKey: ${JSON.stringify(settings.web3formsAccessKey)},
  gtmId: ${JSON.stringify(settings.gtmId)},
  gscVerification: ${JSON.stringify(settings.gscVerification)},
};
`;
}

// Export Full Admin Data Backup as JSON
export function exportFullBackupJSON(): string {
  const backup = {
    exportedAt: new Date().toISOString(),
    website: 'Whistlenaut',
    leads: getStoredLeads(),
    posts: getAdminPosts(),
    ideas: getAIIdeas(),
    services: getStoredServices(),
    pages: getStoredPages(),
    websiteSettings: getStoredWebsiteSettings(),
  };
  return JSON.stringify(backup, null, 2);
}

// Restore Full Admin Data Backup
export function restoreFullBackupJSON(jsonStr: string): boolean {
  try {
    const data = JSON.parse(jsonStr);
    if (data.leads && Array.isArray(data.leads)) saveStoredLeads(data.leads);
    if (data.posts && Array.isArray(data.posts)) saveAdminPosts(data.posts);
    if (data.ideas && Array.isArray(data.ideas)) saveAIIdeas(data.ideas);
    if (data.services && Array.isArray(data.services)) saveStoredServices(data.services);
    if (data.pages && Array.isArray(data.pages)) saveStoredPages(data.pages);
    if (data.websiteSettings) saveStoredWebsiteSettings(data.websiteSettings);
    return true;
  } catch (err) {
    console.error('Failed to restore backup:', err);
    return false;
  }
}
