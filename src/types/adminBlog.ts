import { BlogPost } from '../data/blogPosts';

export interface AdminBlogPost extends BlogPost {
  id: string;
  status: 'active' | 'draft';
  createdAt: string;
  updatedAt: string;
  isAiGenerated?: boolean;
}

export interface AIIdea {
  id: string;
  title: string;
  topicTag: string;
  targetAudience: string;
  coreProblem: string;
  outline: string[];
  keyTakeaways: string;
}

export interface AdminSettings {
  passcode: string;
  geminiApiKey: string;
  aiModel: string;
  authorName: string;
}

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  websiteUrl?: string;
  businessTypeAndCity: string;
  date: string;
  status: 'new' | 'contacted' | 'in_progress' | 'converted' | 'archived';
  notes?: string;
  source: string;
}

export interface ServiceManagerItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  heroSummary: string;
  whatIncluded: string[];
  whoItsFor: string[];
  active: boolean;
}

export interface PageMetadataItem {
  path: string;
  title: string;
  description: string;
  section: 'main' | 'service' | 'blog' | 'legal';
}

export interface WebsiteSettings {
  brandName: string;
  domain: string;
  siteUrl: string;
  tagline: string;
  descriptor: string;
  description: string;
  founderName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappPrefillMessage: string;
  linkedinUrl: string;
  instagramUrl: string;
  web3formsAccessKey: string;
  gtmId: string;
  gscVerification: string;
  adminPasscode: string;
  geminiApiKey: string;
  aiModel: string;
}
