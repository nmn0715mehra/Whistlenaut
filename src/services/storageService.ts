import { blogPosts, BlogPost } from '../data/blogPosts';
import { AdminBlogPost, AIIdea, AdminSettings } from '../types/adminBlog';

const POSTS_KEY = 'whistlenaut_admin_blog_posts';
const IDEAS_KEY = 'whistlenaut_admin_ai_ideas';
const SETTINGS_KEY = 'whistlenaut_admin_settings';
const AUTH_KEY = 'whistlenaut_admin_auth';

export const DEFAULT_PASSCODE = 'whistle2026';

export const DEFAULT_SETTINGS: AdminSettings = {
  passcode: DEFAULT_PASSCODE,
  geminiApiKey: '',
  aiModel: 'gemini-2.5-flash',
  authorName: 'Naman Mehra',
};

// Seed baseline posts from blogPosts.ts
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

// Convert AdminBlogPost[] to clean TypeScript code for src/data/blogPosts.ts
export function generateTypeScriptCode(posts: AdminBlogPost[]): string {
  // Only export active posts for production build, or all with status comments
  const cleanPosts: BlogPost[] = posts
    .filter((p) => p.status === 'active')
    .map((p) => {
      // Clean out admin-only fields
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
