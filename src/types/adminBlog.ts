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
