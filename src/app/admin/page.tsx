'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Check,
  Copy,
  Download,
  Search,
  Filter,
  ArrowRight,
  Lock,
  Unlock,
  Settings,
  FileText,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
  Sliders,
  X,
  BookOpen,
  Calendar,
  Clock,
  Tag,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { AdminBlogPost, AIIdea, AdminSettings } from '../../types/adminBlog';
import {
  getAdminPosts,
  saveAdminPosts,
  getAIIdeas,
  saveAIIdeas,
  getAdminSettings,
  saveAdminSettings,
  checkIsAuthenticated,
  setAuthenticated,
  generateTypeScriptCode,
  DEFAULT_PASSCODE
} from '../../services/storageService';
import { generateBlogIdeas, generateBlogPost, testGeminiConnection, slugify } from '../../services/aiService';

type ActiveTab = 'dashboard' | 'blog' | 'ai' | 'editor' | 'export' | 'settings';
type AiSubTab = 'ideas' | 'writer' | 'config';

export default function AdminPage() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcodeAttempt, setPasscodeAttempt] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string>('');

  // Main Admin State
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [posts, setPosts] = useState<AdminBlogPost[]>([]);
  const [aiIdeas, setAiIdeas] = useState<AIIdea[]>([]);
  const [settings, setSettings] = useState<AdminSettings>(getAdminSettings());

  // Blog Manager State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'draft'>('all');
  const [previewPost, setPreviewPost] = useState<AdminBlogPost | null>(null);

  // Editor State
  const [editingPost, setEditingPost] = useState<AdminBlogPost>({
    id: '',
    status: 'draft',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
    slug: '',
    title: '',
    metaDescription: '',
    publishDate: new Date().toISOString().split('T')[0],
    formattedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    readTime: '5 min read',
    topicTag: 'Digital Marketing',
    excerpt: '',
    intro: '',
    toc: [{ id: 'overview', title: '1. Overview' }],
    content: [
      {
        sectionId: 'overview',
        sectionTitle: '1. Overview',
        paragraphs: ['Explain your concept clearly in conversational, friendly language.'],
        callout: 'A practical tip for the reader.'
      }
    ],
    relatedPostSlugs: ['seo-myths-and-fixes']
  });
  const [editorPreviewMode, setEditorPreviewMode] = useState<boolean>(false);

  // AI Studio State
  const [aiSubTab, setAiSubTab] = useState<AiSubTab>('ideas');
  const [ideaPrompt, setIdeaPrompt] = useState<string>('');
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState<boolean>(false);
  const [writerPrompt, setWriterPrompt] = useState<string>('');
  const [writerTone, setWriterTone] = useState<string>('Calm & Plain-language (Whistlenaut style)');
  const [writerKeywords, setWriterKeywords] = useState<string>('');
  const [isGeneratingArticle, setIsGeneratingArticle] = useState<boolean>(false);
  const [generatedArticlePreview, setGeneratedArticlePreview] = useState<AdminBlogPost | null>(null);
  const [apiTestStatus, setApiTestStatus] = useState<{ testing: boolean; message: string; success?: boolean }>({
    testing: false,
    message: ''
  });

  // Export State
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Initial Load
  useEffect(() => {
    const isAuth = checkIsAuthenticated();
    setIsAuthenticated(isAuth);
    if (isAuth) {
      setPosts(getAdminPosts());
      setAiIdeas(getAIIdeas());
      setSettings(getAdminSettings());
    }
  }, []);

  // Sync posts whenever they change
  const handleUpdatePosts = (newPosts: AdminBlogPost[]) => {
    setPosts(newPosts);
    saveAdminPosts(newPosts);
  };

  // Auth Submit
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedSettings = getAdminSettings();
    if (passcodeAttempt === storedSettings.passcode || passcodeAttempt === DEFAULT_PASSCODE) {
      setIsAuthenticated(true);
      setAuthenticated(true, rememberMe);
      setAuthError('');
      setPosts(getAdminPosts());
      setAiIdeas(getAIIdeas());
      setSettings(storedSettings);
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setIsAuthenticated(false);
    setPasscodeAttempt('');
  };

  // Toggle Post Status (Active vs Draft)
  const handleToggleStatus = (id: string) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        const nextStatus: 'active' | 'draft' = p.status === 'active' ? 'draft' : 'active';
        return { ...p, status: nextStatus, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return p;
    });
    handleUpdatePosts(updated);
  };

  // Delete Post
  const handleDeletePost = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      const updated = posts.filter((p) => p.id !== id);
      handleUpdatePosts(updated);
    }
  };

  // Duplicate Post
  const handleDuplicatePost = (post: AdminBlogPost) => {
    const duplicate: AdminBlogPost = {
      ...post,
      id: `post-${Date.now()}`,
      title: `${post.title} (Copy)`,
      slug: `${post.slug}-copy`,
      status: 'draft',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    handleUpdatePosts([duplicate, ...posts]);
  };

  // Open Post in Editor
  const handleEditPost = (post: AdminBlogPost) => {
    setEditingPost(JSON.parse(JSON.stringify(post)));
    setEditorPreviewMode(false);
    setActiveTab('editor');
  };

  // Create Fresh Post
  const handleCreateNewPost = () => {
    const now = new Date();
    setEditingPost({
      id: `post-${Date.now()}`,
      status: 'draft',
      createdAt: now.toISOString().split('T')[0],
      updatedAt: now.toISOString().split('T')[0],
      slug: '',
      title: '',
      metaDescription: '',
      publishDate: now.toISOString().split('T')[0],
      formattedDate: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      topicTag: 'Digital Marketing',
      excerpt: '',
      intro: '',
      toc: [{ id: 'part-1', title: '1. What this means' }],
      content: [
        {
          sectionId: 'part-1',
          sectionTitle: '1. What this means',
          paragraphs: ['Write your first section explanation here in calm, plain language.'],
          callout: 'Actionable takeaway tip for the client.'
        }
      ],
      relatedPostSlugs: ['seo-myths-and-fixes']
    });
    setEditorPreviewMode(false);
    setActiveTab('editor');
  };

  // Save Editor Post
  const handleSaveEditorPost = (asStatus?: 'active' | 'draft') => {
    if (!editingPost.title.trim()) {
      alert('Please enter a post title.');
      return;
    }
    const finalSlug = editingPost.slug.trim() || slugify(editingPost.title);
    const targetStatus = asStatus || editingPost.status;
    const finalPost: AdminBlogPost = {
      ...editingPost,
      id: editingPost.id || `post-${Date.now()}`,
      slug: finalSlug,
      status: targetStatus,
      updatedAt: new Date().toISOString().split('T')[0],
    };

    const exists = posts.some((p) => p.id === finalPost.id);
    let updated: AdminBlogPost[];
    if (exists) {
      updated = posts.map((p) => (p.id === finalPost.id ? finalPost : p));
    } else {
      updated = [finalPost, ...posts];
    }

    handleUpdatePosts(updated);
    setActiveTab('blog');
  };

  // Section Management in Editor
  const handleAddSection = () => {
    const num = editingPost.content.length + 1;
    const newSection = {
      sectionId: `section-${num}`,
      sectionTitle: `${num}. New Section Heading`,
      paragraphs: ['Write clear, practical guidance for this section.'],
      callout: ''
    };
    const newTocItem = { id: `section-${num}`, title: `${num}. New Section Heading` };
    setEditingPost({
      ...editingPost,
      toc: [...editingPost.toc, newTocItem],
      content: [...editingPost.content, newSection]
    });
  };

  const handleRemoveSection = (idx: number) => {
    if (editingPost.content.length <= 1) {
      alert('A post must have at least one content section.');
      return;
    }
    const newContent = editingPost.content.filter((_, i) => i !== idx);
    const newToc = editingPost.toc.filter((_, i) => i !== idx);
    setEditingPost({ ...editingPost, content: newContent, toc: newToc });
  };

  // AI Idea Generation
  const handleGenerateIdeas = async () => {
    setIsGeneratingIdeas(true);
    try {
      const ideas = await generateBlogIdeas(ideaPrompt, settings.geminiApiKey);
      const combined = [...ideas, ...aiIdeas];
      setAiIdeas(combined);
      saveAIIdeas(combined);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  // Convert Idea to Article Prompt
  const handleUseIdeaForArticle = (idea: AIIdea) => {
    setWriterPrompt(idea.title);
    setAiSubTab('writer');
  };

  // AI Article Generation
  const handleGenerateArticle = async () => {
    if (!writerPrompt.trim()) {
      alert('Please enter a topic or title for the AI to write about.');
      return;
    }
    setIsGeneratingArticle(true);
    try {
      const article = await generateBlogPost(writerPrompt, writerTone, settings.geminiApiKey, writerKeywords);
      setGeneratedArticlePreview(article);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingArticle(false);
    }
  };

  // Save Generated Article
  const handleSaveGeneratedArticle = (status: 'active' | 'draft') => {
    if (!generatedArticlePreview) return;
    const postToSave: AdminBlogPost = {
      ...generatedArticlePreview,
      status,
      id: `post-${Date.now()}`
    };
    handleUpdatePosts([postToSave, ...posts]);
    setGeneratedArticlePreview(null);
    setActiveTab('blog');
  };

  // Test Gemini Key
  const handleTestApiKey = async () => {
    setApiTestStatus({ testing: true, message: 'Verifying with Google Gemini API...' });
    const res = await testGeminiConnection(settings.geminiApiKey);
    setApiTestStatus({ testing: false, message: res.message, success: res.success });
  };

  // Filtered Posts
  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.topicTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.slug.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [posts, searchQuery, statusFilter]);

  // Copy Code to Clipboard
  const handleCopyCode = () => {
    const code = generateTypeScriptCode(posts);
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  // Download TypeScript File
  const handleDownloadFile = () => {
    const code = generateTypeScriptCode(posts);
    const blob = new Blob([code], { type: 'text/typescript;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'blogPosts.ts';
    link.click();
    URL.revokeObjectURL(url);
  };

  // -------------------------------------------------------------
  // RENDER: Lock Screen if not authenticated
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8F2E7] flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-[#17305B] text-[#F8F2E7] rounded-[28px] p-8 sm:p-10 shadow-2xl border border-[#3B5C93]/50">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#8CC3A3] text-[#17305B] mx-auto mb-5 font-bold">
            <Lock className="w-7 h-7" />
          </div>

          <div className="text-center mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8CC3A3] mb-1">
              Whistlenaut Control Room
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Admin & Blog Studio
            </h1>
            <p className="text-[#C3CFE0] text-sm mt-2">
              Enter your admin passcode to manage blog articles and generate AI content.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="passcode" className="block text-xs font-semibold text-[#8CC3A3] uppercase tracking-wider mb-2">
                Passcode
              </label>
              <input
                id="passcode"
                type="password"
                value={passcodeAttempt}
                onChange={(e) => setPasscodeAttempt(e.target.value)}
                placeholder="Enter passcode (default: whistle2026)"
                className="w-full bg-[#22427A] border border-[#3B5C93] rounded-xl px-4 py-3 text-white placeholder-[#7C97C0] text-sm focus:outline-none focus:border-[#8CC3A3] transition-colors"
                autoFocus
              />
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-[#C3CFE0]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#3B5C93] bg-[#22427A] text-[#8CC3A3] focus:ring-0"
                />
                <span>Remember me on this browser</span>
              </label>
              <span className="text-[#8CC3A3] opacity-75">v1.0</span>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-6 rounded-full font-semibold text-[#17305B] bg-[#8CC3A3] hover:bg-[#A3D6B8] hover:translate-y-[-1px] transition-all shadow-btn text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#2A4D8A] text-center">
            <Link href="/" className="text-xs text-[#C3CFE0] hover:text-[#8CC3A3] transition-colors">
              ← Return to Whistlenaut Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: Authenticated Admin Dashboard
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#F8F2E7] text-[#17305B] flex flex-col font-sans">
      {/* Top Admin Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#17305B] text-[#F8F2E7] border-b-2 border-[#8CC3A3] shadow-md px-4 sm:px-6 py-3">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#8CC3A3] text-[#17305B] flex items-center justify-center font-bold text-sm">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-white text-base">Whistlenaut</span>
                <span className="text-[0.65rem] font-bold bg-[#8CC3A3] text-[#17305B] px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Admin
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'dashboard' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('blog')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'blog' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Blog Panel</span>
              <span className="ml-1 text-[0.65rem] bg-[#17305B] text-white px-1.5 py-0.2 rounded-full border border-[#3B5C93]">
                {posts.filter((p) => p.status === 'active').length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'ai' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'editor' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>

            <button
              onClick={() => setActiveTab('export')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'export' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Code</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'settings' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:bg-[#22427A]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>
          </nav>

          {/* Quick Actions / Logout */}
          <div className="flex items-center gap-3">
            <Link
              href="/blog/"
              target="_blank"
              className="text-xs text-[#8CC3A3] hover:underline flex items-center gap-1"
            >
              <span>View Blog</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <button
              onClick={handleLogout}
              className="text-xs text-[#C3CFE0] hover:text-white px-2.5 py-1 rounded bg-[#22427A] hover:bg-[#2A4D8A] transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* ========================================================= */}
        {/* TAB 1: DASHBOARD                                         */}
        {/* ========================================================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Welcome Banner */}
            <div className="bg-[#17305B] text-[#F8F2E7] rounded-[24px] p-6 sm:p-8 shadow-card border border-[#3B5C93]/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8CC3A3] mb-1.5">
                  Overview & Controls
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Welcome to Whistlenaut Studio
                </h2>
                <p className="text-[#C3CFE0] text-sm sm:text-base max-w-[38em] mt-1.5 leading-relaxed">
                  Manage your marketing blog, brainstorm fresh topic ideas with AI, generate structured guides, and publish calmly.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setAiSubTab('ideas');
                    setActiveTab('ai');
                  }}
                  className="px-5 py-2.5 rounded-full font-semibold text-xs bg-[#8CC3A3] text-[#17305B] hover:bg-[#A3D6B8] transition-all flex items-center gap-2 shadow-btn cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#17305B]" />
                  <span>AI Idea Generator</span>
                </button>
                <button
                  onClick={handleCreateNewPost}
                  className="px-5 py-2.5 rounded-full font-semibold text-xs bg-white text-[#17305B] hover:bg-[#E3F1E7] transition-all flex items-center gap-2 shadow-btn cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Manual Post</span>
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 shadow-card">
                <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider block">
                  Total Articles
                </span>
                <span className="font-serif text-3xl font-bold text-navy mt-1 block">
                  {posts.length}
                </span>
                <span className="text-xs text-[#2F6B50] font-medium mt-1 block">
                  In repository & browser
                </span>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 shadow-card">
                <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider block">
                  Active (Published)
                </span>
                <span className="font-serif text-3xl font-bold text-[#2F6B50] mt-1 block">
                  {posts.filter((p) => p.status === 'active').length}
                </span>
                <span className="text-xs text-[#4A5E7A] mt-1 block">
                  Live on website
                </span>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 shadow-card">
                <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider block">
                  Drafts
                </span>
                <span className="font-serif text-3xl font-bold text-amber-600 mt-1 block">
                  {posts.filter((p) => p.status === 'draft').length}
                </span>
                <span className="text-xs text-[#4A5E7A] mt-1 block">
                  Ready to review
                </span>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 shadow-card">
                <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider block">
                  AI Ideas Saved
                </span>
                <span className="font-serif text-3xl font-bold text-navy mt-1 block">
                  {aiIdeas.length}
                </span>
                <span className="text-xs text-[#4A5E7A] mt-1 block">
                  Ready for drafting
                </span>
              </div>
            </div>

            {/* Quick Post List */}
            <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    Recent Articles
                  </h3>
                  <p className="text-xs text-[#4A5E7A] mt-0.5">
                    Click the toggle to activate or deactivate any article immediately.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('blog')}
                  className="text-xs font-semibold text-[#2F6B50] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View All in Blog Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3">
                {posts.slice(0, 5).map((post) => (
                  <div
                    key={post.id}
                    className="p-4 rounded-[16px] bg-[#F8F2E7]/60 border border-[#E6DCC6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#F8F2E7] transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[0.7rem] font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1E7] text-[#2F6B50]">
                          {post.topicTag}
                        </span>
                        {post.isAiGenerated && (
                          <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">
                            <Sparkles className="w-2.5 h-2.5" /> AI
                          </span>
                        )}
                        <span className="text-xs text-[#4A5E7A]">{post.formattedDate}</span>
                      </div>
                      <h4 className="font-serif font-semibold text-navy text-base leading-snug">
                        {post.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-[#E6DCC6]">
                      <button
                        onClick={() => handleToggleStatus(post.id)}
                        className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 cursor-pointer transition-colors ${
                          post.status === 'active'
                            ? 'bg-[#8CC3A3] text-[#17305B]'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        title="Click to toggle status"
                      >
                        {post.status === 'active' ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5" />
                            <span>Draft</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleEditPost(post)}
                        className="text-xs font-semibold text-navy hover:text-[#2F6B50] px-2.5 py-1 rounded hover:bg-white transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: BLOG PANEL (MANAGEMENT)                           */}
        {/* ========================================================= */}
        {activeTab === 'blog' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header & Controls Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#FFFDF8] p-5 rounded-[22px] border border-[#E6DCC6] shadow-card">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  Blog Management Panel
                </h2>
                <p className="text-xs text-[#4A5E7A] mt-1">
                  Activate, edit, draft, and organize all marketing guides and articles.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => {
                    setAiSubTab('writer');
                    setActiveTab('ai');
                  }}
                  className="px-4 py-2 rounded-full font-semibold text-xs bg-[#17305B] text-[#F8F2E7] hover:bg-[#22427A] transition-all flex items-center gap-1.5 shadow-btn cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Write with AI</span>
                </button>

                <button
                  onClick={handleCreateNewPost}
                  className="px-4 py-2 rounded-full font-semibold text-xs bg-[#8CC3A3] text-[#17305B] hover:bg-[#A3D6B8] transition-all flex items-center gap-1.5 shadow-btn cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Article</span>
                </button>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FFFDF8] p-4 rounded-[18px] border border-[#E6DCC6]">
              {/* Search */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#7C97C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by title or tag..."
                  className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-full pl-9 pr-4 py-2 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                />
              </div>

              {/* Status Filter Pills */}
              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
                <span className="text-xs text-[#4A5E7A] mr-1 hidden sm:inline">Status:</span>
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    statusFilter === 'all' ? 'bg-[#17305B] text-white' : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#E3F1E7]'
                  }`}
                >
                  All ({posts.length})
                </button>
                <button
                  onClick={() => setStatusFilter('active')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    statusFilter === 'active' ? 'bg-[#2F6B50] text-white' : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#E3F1E7]'
                  }`}
                >
                  Active ({posts.filter((p) => p.status === 'active').length})
                </button>
                <button
                  onClick={() => setStatusFilter('draft')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    statusFilter === 'draft' ? 'bg-amber-600 text-white' : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#E3F1E7]'
                  }`}
                >
                  Drafts ({posts.filter((p) => p.status === 'draft').length})
                </button>
              </div>
            </div>

            {/* Articles List */}
            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="bg-[#FFFDF8] rounded-[24px] p-12 text-center border border-[#E6DCC6]">
                  <p className="text-base font-semibold text-navy">No articles match your search criteria.</p>
                  <p className="text-xs text-[#4A5E7A] mt-1">Try clearing filters or create a new article.</p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-5 sm:p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {/* Status Badge Toggle */}
                        <button
                          onClick={() => handleToggleStatus(post.id)}
                          className={`font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 cursor-pointer transition-colors ${
                            post.status === 'active'
                              ? 'bg-[#E3F1E7] text-[#2F6B50] border border-[#8CC3A3]'
                              : 'bg-amber-50 text-amber-800 border border-amber-300'
                          }`}
                          title="Click to toggle Active vs Draft"
                        >
                          {post.status === 'active' ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Active / Live</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3" />
                              <span>Draft Only</span>
                            </>
                          )}
                        </button>

                        <span className="text-[0.75rem] font-bold px-2.5 py-0.5 rounded-full bg-[#F8F2E7] text-navy border border-[#E6DCC6]">
                          {post.topicTag}
                        </span>

                        {post.isAiGenerated && (
                          <span className="text-[0.7rem] font-medium px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 flex items-center gap-1">
                            <Sparkles className="w-2.5 h-2.5 text-purple-600" /> AI Generated
                          </span>
                        )}

                        <span className="text-[#4A5E7A] flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {post.formattedDate}
                        </span>
                        <span className="text-[#4A5E7A]">•</span>
                        <span className="text-[#4A5E7A] flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-navy leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#4A5E7A] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="text-[0.7rem] text-[#7C97C0] font-mono">
                        URL Slug: /blog/{post.slug}/
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap md:flex-col lg:flex-row items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-[#E6DCC6] w-full md:w-auto justify-end">
                      <button
                        onClick={() => handleToggleStatus(post.id)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#17305B] text-navy hover:bg-[#17305B] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                        title={post.status === 'active' ? 'Set as Draft' : 'Set as Active'}
                      >
                        {post.status === 'active' ? <ToggleRight className="w-4 h-4 text-[#2F6B50]" /> : <ToggleLeft className="w-4 h-4 text-gray-400" />}
                        <span>{post.status === 'active' ? 'Deactivate' : 'Activate'}</span>
                      </button>

                      <button
                        onClick={() => setPreviewPost(post)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E3F1E7] text-[#2F6B50] hover:bg-[#8CC3A3] hover:text-[#17305B] transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>

                      <button
                        onClick={() => handleEditPost(post)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#17305B] text-white hover:bg-[#22427A] transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDuplicatePost(post)}
                        className="p-1.5 rounded-full text-[#4A5E7A] hover:bg-[#F8F2E7] hover:text-navy transition-colors cursor-pointer"
                        title="Duplicate as draft"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeletePost(post.id, post.title)}
                        className="p-1.5 rounded-full text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: AI STUDIO (IDEA GENERATOR & BLOG WRITER)          */}
        {/* ========================================================= */}
        {activeTab === 'ai' && (
          <div className="space-y-6 animate-fadeIn">
            {/* AI Studio Header & Mode Switcher */}
            <div className="bg-[#17305B] text-[#F8F2E7] rounded-[24px] p-6 sm:p-8 shadow-card border border-[#3B5C93]/40">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8CC3A3]">
                      Whistlenaut AI Studio
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    Think Ideas & Write Guides with AI
                  </h2>
                  <p className="text-[#C3CFE0] text-sm mt-1 max-w-[42em]">
                    Tell the AI what topic or marketing problem you want to explore. Brainstorm structured blog concepts or generate complete, publication-ready guides in Whistlenaut’s calm, honest tone.
                  </p>
                </div>

                {/* Sub-tab pills */}
                <div className="flex items-center gap-1.5 bg-[#22427A] p-1.5 rounded-full border border-[#3B5C93]">
                  <button
                    onClick={() => setAiSubTab('ideas')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      aiSubTab === 'ideas' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:text-white'
                    }`}
                  >
                    1. Brainstorm Ideas
                  </button>
                  <button
                    onClick={() => setAiSubTab('writer')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      aiSubTab === 'writer' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:text-white'
                    }`}
                  >
                    2. Write Full Guide
                  </button>
                  <button
                    onClick={() => setAiSubTab('config')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      aiSubTab === 'config' ? 'bg-[#8CC3A3] text-[#17305B]' : 'text-[#C3CFE0] hover:text-white'
                    }`}
                  >
                    AI Key Settings
                  </button>
                </div>
              </div>
            </div>

            {/* AI SUB-TAB 1: IDEA GENERATOR */}
            {aiSubTab === 'ideas' && (
              <div className="space-y-6">
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card space-y-4">
                  <h3 className="font-serif text-xl font-semibold text-navy flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                    <span>Brainstorm New Blog Ideas</span>
                  </h3>
                  <p className="text-xs text-[#4A5E7A]">
                    Enter any keyword, industry, or customer question (e.g., &quot;Local SEO for coffee shops&quot;, &quot;Is Google Ads worth it for plumbers?&quot;), or leave blank for top digital marketing ideas.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={ideaPrompt}
                      onChange={(e) => setIdeaPrompt(e.target.value)}
                      placeholder="e.g. Email marketing without being spammy, or Local SEO basics..."
                      className="flex-1 bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                    <button
                      onClick={handleGenerateIdeas}
                      disabled={isGeneratingIdeas}
                      className="px-6 py-3 rounded-xl font-semibold text-xs bg-[#2F6B50] text-white hover:bg-[#23533E] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-btn cursor-pointer"
                    >
                      {isGeneratingIdeas ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Brainstorming...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Generate 4 Ideas</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Preset quick ideas */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    <span className="text-[0.7rem] font-semibold text-[#4A5E7A] mr-1">Quick Suggestions:</span>
                    {['Local SEO for Service Businesses', 'Google Ads Budget Mistakes', 'Calm Social Media Routine', 'Email Follow-up for Leads', 'Website Clarity Checklist'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setIdeaPrompt(tag)}
                        className="text-[0.7rem] font-medium px-2.5 py-1 rounded-full bg-[#E3F1E7] text-[#2F6B50] hover:bg-[#8CC3A3] hover:text-[#17305B] transition-colors cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ideas Grid */}
                <div className="space-y-4">
                  <h4 className="font-serif text-lg font-semibold text-navy">
                    Generated Ideas ({aiIdeas.length})
                  </h4>

                  <div className="grid md:grid-cols-2 gap-5">
                    {aiIdeas.map((idea) => (
                      <div
                        key={idea.id}
                        className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1E7] text-[#2F6B50]">
                              {idea.topicTag}
                            </span>
                            <span className="text-[0.7rem] text-[#7C97C0]">Idea</span>
                          </div>

                          <h4 className="font-serif text-lg font-semibold text-navy leading-snug">
                            {idea.title}
                          </h4>

                          <div className="text-xs text-[#4A5E7A] space-y-1.5 bg-[#F8F2E7]/60 p-3 rounded-xl border border-[#E6DCC6]">
                            <p><strong>Audience:</strong> {idea.targetAudience}</p>
                            <p><strong>Problem:</strong> {idea.coreProblem}</p>
                            <p><strong>Key Takeaway:</strong> {idea.keyTakeaways}</p>
                          </div>

                          <div>
                            <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[#7C97C0] block mb-1">
                              Suggested 3-Point Outline:
                            </span>
                            <ul className="text-xs text-[#4A5E7A] list-disc pl-4 space-y-1">
                              {idea.outline.map((pt, i) => (
                                <li key={i}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#E6DCC6] flex items-center justify-between gap-3">
                          <button
                            onClick={() => {
                              setEditingPost({
                                ...editingPost,
                                id: `post-${Date.now()}`,
                                title: idea.title,
                                slug: slugify(idea.title),
                                topicTag: idea.topicTag,
                                excerpt: idea.keyTakeaways,
                                intro: `Many business owners struggle with ${idea.coreProblem.toLowerCase()}. Here is a calm, honest breakdown.`,
                                toc: idea.outline.map((o, idx) => ({ id: `part-${idx + 1}`, title: `${idx + 1}. ${o}` })),
                                content: idea.outline.map((o, idx) => ({
                                  sectionId: `part-${idx + 1}`,
                                  sectionTitle: `${idx + 1}. ${o}`,
                                  paragraphs: [`Explain ${o.toLowerCase()} in plain language without jargon.`],
                                  callout: `Tip: Focus on steady execution.`
                                }))
                              });
                              setActiveTab('editor');
                            }}
                            className="text-xs font-semibold text-navy hover:text-[#2F6B50] cursor-pointer"
                          >
                            Open in Editor →
                          </button>

                          <button
                            onClick={() => handleUseIdeaForArticle(idea)}
                            className="px-4 py-2 rounded-full font-semibold text-xs bg-[#2F6B50] text-white hover:bg-[#23533E] transition-all flex items-center gap-1.5 shadow-btn cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>Write Full Guide</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* AI SUB-TAB 2: ARTICLE WRITER */}
            {aiSubTab === 'writer' && (
              <div className="space-y-6">
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 shadow-card space-y-5">
                  <h3 className="font-serif text-xl font-semibold text-navy flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-[#2F6B50]" />
                    <span>AI Blog Writer</span>
                  </h3>
                  <p className="text-xs text-[#4A5E7A]">
                    Give the AI a topic or idea title. It will write an entire structured, publication-ready guide with an introduction, table of contents, 3 detailed body sections, callout tips, and an SEO meta description.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1.5">
                        Topic or Article Title
                      </label>
                      <input
                        type="text"
                        value={writerPrompt}
                        onChange={(e) => setWriterPrompt(e.target.value)}
                        placeholder="e.g. How Small Businesses Can Run Google Ads Without Wasting Budget"
                        className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-[#2F6B50]"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-navy mb-1.5">
                          Voice & Tone
                        </label>
                        <select
                          value={writerTone}
                          onChange={(e) => setWriterTone(e.target.value)}
                          className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                        >
                          <option value="Calm & Plain-language (Whistlenaut style)">Calm & Plain-language (Whistlenaut style)</option>
                          <option value="Practical Step-by-Step Playbook">Practical Step-by-Step Playbook</option>
                          <option value="Beginner Checklist & Myths">Beginner Checklist & Myths</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-navy mb-1.5">
                          Target Keywords to Weave In (Optional)
                        </label>
                        <input
                          type="text"
                          value={writerKeywords}
                          onChange={(e) => setWriterKeywords(e.target.value)}
                          placeholder="e.g. google ads budget, local search, conversion"
                          className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleGenerateArticle}
                      disabled={isGeneratingArticle}
                      className="w-full py-3.5 px-6 rounded-full font-semibold text-sm bg-[#17305B] text-white hover:bg-[#22427A] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-btn cursor-pointer"
                    >
                      {isGeneratingArticle ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#8CC3A3]" />
                          <span>Drafting Complete Guide with AI...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Generate Complete Guide Now</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Generated Article Result Preview */}
                {generatedArticlePreview && (
                  <div className="bg-[#FFFDF8] border-2 border-[#8CC3A3] rounded-[24px] p-6 sm:p-8 shadow-card space-y-6 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-[#E6DCC6]">
                      <div>
                        <span className="text-xs font-bold text-[#2F6B50] uppercase tracking-wider block mb-1">
                          Generated Draft Preview
                        </span>
                        <h4 className="font-serif text-2xl font-bold text-navy">
                          {generatedArticlePreview.title}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => {
                            setEditingPost(generatedArticlePreview);
                            setActiveTab('editor');
                          }}
                          className="px-4 py-2 rounded-full text-xs font-semibold border border-[#17305B] text-navy hover:bg-[#17305B] hover:text-white transition-colors cursor-pointer"
                        >
                          Refine in Editor
                        </button>
                        <button
                          onClick={() => handleSaveGeneratedArticle('draft')}
                          className="px-4 py-2 rounded-full text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm cursor-pointer"
                        >
                          Save as Draft
                        </button>
                        <button
                          onClick={() => handleSaveGeneratedArticle('active')}
                          className="px-5 py-2 rounded-full text-xs font-semibold bg-[#2F6B50] text-white hover:bg-[#23533E] transition-colors shadow-btn flex items-center gap-1.5 cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Publish / Activate Now</span>
                        </button>
                      </div>
                    </div>

                    {/* Meta description preview with character count */}
                    <div className="p-4 rounded-xl bg-[#F8F2E7] border border-[#E6DCC6] space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-navy">SEO Meta Description:</span>
                        <span className={`font-mono font-bold ${
                          generatedArticlePreview.metaDescription.length >= 150 && generatedArticlePreview.metaDescription.length <= 159
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }`}>
                          {generatedArticlePreview.metaDescription.length} characters (Optimal: 150-159)
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5E7A] italic leading-relaxed">
                        &quot;{generatedArticlePreview.metaDescription}&quot;
                      </p>
                    </div>

                    {/* Article Body Excerpt & Sections */}
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-bold text-navy uppercase tracking-wider block mb-1">Introduction</span>
                        <p className="text-sm text-[#4A5E7A] leading-relaxed bg-white p-4 rounded-xl border border-[#E6DCC6]">
                          {generatedArticlePreview.intro}
                        </p>
                      </div>

                      <div className="space-y-4 pt-2">
                        <span className="text-xs font-bold text-navy uppercase tracking-wider block">Structured Content Sections:</span>
                        {generatedArticlePreview.content.map((sec, idx) => (
                          <div key={idx} className="bg-white p-5 rounded-xl border border-[#E6DCC6] space-y-3">
                            <h5 className="font-serif text-base font-semibold text-navy">
                              {sec.sectionTitle}
                            </h5>
                            {sec.paragraphs.map((p, pIdx) => (
                              <p key={pIdx} className="text-xs sm:text-sm text-[#4A5E7A] leading-relaxed">
                                {p}
                              </p>
                            ))}
                            {sec.callout && (
                              <div className="p-3 bg-[#E3F1E7] border-l-4 border-[#2F6B50] rounded-r-lg text-xs text-[#17305B] font-medium">
                                💡 {sec.callout}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* AI SUB-TAB 3: CONFIGURATION */}
            {aiSubTab === 'config' && (
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-6 sm:p-8 shadow-card space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-[#2F6B50]" />
                    <span>AI Model & Key Settings</span>
                  </h3>
                  <p className="text-xs text-[#4A5E7A] mt-1">
                    Connect your free Google Gemini API Key to enable real-time generative responses. The key is kept strictly in your local browser and is never stored on external servers.
                  </p>
                </div>

                <div className="space-y-4 max-w-xl">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Google Gemini API Key
                    </label>
                    <input
                      type="password"
                      value={settings.geminiApiKey}
                      onChange={(e) => {
                        const updated = { ...settings, geminiApiKey: e.target.value };
                        setSettings(updated);
                        saveAdminSettings(updated);
                      }}
                      placeholder="AIzaSy..."
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-3 text-xs font-mono text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                    <div className="flex items-center justify-between text-[0.7rem] text-[#4A5E7A] mt-1.5">
                      <span>Don&apos;t have a key? Get one 100% free from Google:</span>
                      <a
                        href="https://aistudio.google.com/app/apikey"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2F6B50] font-semibold hover:underline flex items-center gap-1"
                      >
                        <span>Google AI Studio</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleTestApiKey}
                      disabled={apiTestStatus.testing || !settings.geminiApiKey}
                      className="px-5 py-2 rounded-full font-semibold text-xs bg-[#17305B] text-white hover:bg-[#22427A] disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer shadow-btn"
                    >
                      {apiTestStatus.testing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                      <span>Test API Key Connection</span>
                    </button>
                    {apiTestStatus.message && (
                      <span className={`text-xs font-medium ${apiTestStatus.success ? 'text-emerald-700' : 'text-red-600'}`}>
                        {apiTestStatus.message}
                      </span>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-[#E3F1E7]/60 border border-[#8CC3A3] text-xs text-[#17305B] space-y-1">
                    <p className="font-semibold">Built-in Offline Intelligence Active</p>
                    <p className="text-[#4A5E7A]">
                      Even without an API key, Whistlenaut’s built-in digital marketing prompt engine automatically generates structured article concepts and guides instantly.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: POST EDITOR                                       */}
        {/* ========================================================= */}
        {activeTab === 'editor' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Top Editor Bar */}
            <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[22px] p-5 shadow-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2F6B50]">
                  {editingPost.id ? 'Edit Article' : 'New Article Draft'}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  {editingPost.title || 'Untitled Article'}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setEditorPreviewMode(!editorPreviewMode)}
                  className="px-4 py-2 rounded-full text-xs font-semibold border border-[#17305B] text-navy hover:bg-[#17305B] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{editorPreviewMode ? 'Return to Edit Form' : 'Live Preview'}</span>
                </button>

                <button
                  onClick={() => handleSaveEditorPost('draft')}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm cursor-pointer"
                >
                  Save as Draft
                </button>

                <button
                  onClick={() => handleSaveEditorPost('active')}
                  className="px-5 py-2 rounded-full text-xs font-semibold bg-[#2F6B50] text-white hover:bg-[#23533E] transition-colors shadow-btn flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save & Activate</span>
                </button>
              </div>
            </div>

            {/* Editor Body or Live Preview */}
            {!editorPreviewMode ? (
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-6">
                {/* Basic Meta Fields */}
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Article Title *
                    </label>
                    <input
                      type="text"
                      value={editingPost.title}
                      onChange={(e) => {
                        const newTitle = e.target.value;
                        setEditingPost({
                          ...editingPost,
                          title: newTitle,
                          slug: editingPost.slug || slugify(newTitle)
                        });
                      }}
                      placeholder="e.g. A Simple Local SEO Checklist for Any Business"
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-sm text-navy font-semibold focus:outline-none focus:border-[#2F6B50]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      URL Slug * (kebab-case)
                    </label>
                    <input
                      type="text"
                      value={editingPost.slug}
                      onChange={(e) => setEditingPost({ ...editingPost, slug: slugify(e.target.value) })}
                      placeholder="e.g. simple-local-seo-checklist"
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-sm font-mono text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Topic Tag
                    </label>
                    <input
                      type="text"
                      value={editingPost.topicTag}
                      onChange={(e) => setEditingPost({ ...editingPost, topicTag: e.target.value })}
                      placeholder="e.g. Local SEO, Paid Ads"
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Read Time
                    </label>
                    <input
                      type="text"
                      value={editingPost.readTime}
                      onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                      placeholder="e.g. 5 min read"
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Publish Date
                    </label>
                    <input
                      type="date"
                      value={editingPost.publishDate}
                      onChange={(e) => {
                        const val = e.target.value;
                        const dateObj = new Date(val);
                        setEditingPost({
                          ...editingPost,
                          publishDate: val,
                          formattedDate: dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                        });
                      }}
                      className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                    />
                  </div>
                </div>

                {/* Meta Description with SEO Character Gauge */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-navy">
                      SEO Meta Description (Target: 150 - 159 characters)
                    </label>
                    <span className={`text-xs font-mono font-bold ${
                      editingPost.metaDescription.length >= 150 && editingPost.metaDescription.length <= 159
                        ? 'text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full'
                        : 'text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full'
                    }`}>
                      {editingPost.metaDescription.length} / 159 chars
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={editingPost.metaDescription}
                    onChange={(e) => setEditingPost({ ...editingPost, metaDescription: e.target.value })}
                    placeholder="Concise summary shown in Google search results..."
                    className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl p-3 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Short Excerpt (Displayed on Blog Cards)
                  </label>
                  <input
                    type="text"
                    value={editingPost.excerpt}
                    onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                    placeholder="1-2 sentences summarizing the article hook..."
                    className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                  />
                </div>

                {/* Introduction */}
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Introduction Section
                  </label>
                  <textarea
                    rows={4}
                    value={editingPost.intro}
                    onChange={(e) => setEditingPost({ ...editingPost, intro: e.target.value })}
                    placeholder="Opening context explaining the problem calmly..."
                    className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl p-3 text-sm text-navy leading-relaxed focus:outline-none focus:border-[#2F6B50]"
                  />
                </div>

                {/* Content Sections Builder */}
                <div className="space-y-4 pt-4 border-t border-[#E6DCC6]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-navy">
                        Article Content Sections ({editingPost.content.length})
                      </h4>
                      <p className="text-xs text-[#4A5E7A]">
                        Each section is automatically included in the Table of Contents.
                      </p>
                    </div>

                    <button
                      onClick={handleAddSection}
                      className="px-4 py-2 rounded-full text-xs font-semibold bg-[#8CC3A3] text-[#17305B] hover:bg-[#A3D6B8] transition-colors flex items-center gap-1.5 cursor-pointer shadow-btn"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Section</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {editingPost.content.map((sec, sIdx) => (
                      <div key={sIdx} className="bg-[#F8F2E7]/60 border border-[#E6DCC6] rounded-[20px] p-5 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-bold text-[#2F6B50] uppercase tracking-wider">
                            Section {sIdx + 1}
                          </span>
                          <button
                            onClick={() => handleRemoveSection(sIdx)}
                            className="text-xs text-red-600 hover:text-red-800 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy mb-1">
                            Section Heading
                          </label>
                          <input
                            type="text"
                            value={sec.sectionTitle || ''}
                            onChange={(e) => {
                              const newTitle = e.target.value;
                              const updatedContent = [...editingPost.content];
                              updatedContent[sIdx].sectionTitle = newTitle;
                              const updatedToc = [...editingPost.toc];
                              if (updatedToc[sIdx]) {
                                updatedToc[sIdx].title = newTitle;
                              }
                              setEditingPost({ ...editingPost, content: updatedContent, toc: updatedToc });
                            }}
                            className="w-full bg-white border border-[#E6DCC6] rounded-xl px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:border-[#2F6B50]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy mb-1">
                            Paragraphs (Separate multiple paragraphs with blank lines)
                          </label>
                          <textarea
                            rows={4}
                            value={sec.paragraphs.join('\n\n')}
                            onChange={(e) => {
                              const split = e.target.value.split('\n\n').filter((p) => p.trim() !== '');
                              const updatedContent = [...editingPost.content];
                              updatedContent[sIdx].paragraphs = split;
                              setEditingPost({ ...editingPost, content: updatedContent });
                            }}
                            className="w-full bg-white border border-[#E6DCC6] rounded-xl p-3 text-xs text-navy leading-relaxed focus:outline-none focus:border-[#2F6B50]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy mb-1">
                            Callout Tip (Optional highlighted takeaway)
                          </label>
                          <input
                            type="text"
                            value={sec.callout || ''}
                            onChange={(e) => {
                              const updatedContent = [...editingPost.content];
                              updatedContent[sIdx].callout = e.target.value;
                              setEditingPost({ ...editingPost, content: updatedContent });
                            }}
                            placeholder="e.g. Simple test: Read your sentence aloud to see if it sounds natural."
                            className="w-full bg-white border border-[#E6DCC6] rounded-xl px-3.5 py-2 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Live Preview within Editor */
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] overflow-hidden shadow-card">
                <div className="bg-[#17305B] text-[#F8F2E7] py-10 px-6 sm:px-10">
                  <div className="max-w-[800px] mx-auto space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8CC3A3]">
                      {editingPost.topicTag}
                    </span>
                    <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-white">
                      {editingPost.title || 'Untitled Article'}
                    </h1>
                    <div className="flex items-center gap-4 text-xs text-[#C3CFE0] pt-1">
                      <span>Author: {settings.authorName}</span>
                      <span>•</span>
                      <span>{editingPost.formattedDate}</span>
                      <span>•</span>
                      <span>{editingPost.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="py-10 px-6 sm:px-10 max-w-[800px] mx-auto space-y-8">
                  <div className="p-5 rounded-2xl bg-[#F8F2E7] border border-[#E6DCC6]">
                    <span className="text-xs font-bold text-navy uppercase tracking-wider block mb-2">
                      Table of Contents
                    </span>
                    <ul className="text-xs text-[#2F6B50] space-y-1 list-disc pl-5">
                      {editingPost.toc.map((t, i) => (
                        <li key={i}>{t.title}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-base text-[#17305B] leading-relaxed">
                    {editingPost.intro}
                  </p>

                  {editingPost.content.map((sec, i) => (
                    <section key={i} className="space-y-3 pt-3">
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy">
                        {sec.sectionTitle}
                      </h2>
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base text-[#4A5E7A] leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.callout && (
                        <div className="p-4 bg-[#E3F1E7] border-l-4 border-[#2F6B50] rounded-r-xl text-xs sm:text-sm text-[#17305B] font-medium">
                          💡 {sec.callout}
                        </div>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: CODE EXPORT & DEPLOY HELPER                       */}
        {/* ========================================================= */}
        {activeTab === 'export' && (
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2F6B50]">
                Production Synchronization
              </span>
              <h2 className="font-serif text-2xl font-semibold text-navy mt-1">
                Export to Static Website Code
              </h2>
              <p className="text-xs text-[#4A5E7A] mt-1 max-w-[44em]">
                Whistlenaut runs as a high-performance static website on GitHub Pages. Any posts marked <strong>Active</strong> in this panel can be exported into the source code (`src/data/blogPosts.ts`) to be permanently baked into future production builds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyCode}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#2F6B50] text-white hover:bg-[#23533E] transition-all flex items-center gap-1.5 shadow-btn cursor-pointer"
              >
                {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCode ? 'Code Copied to Clipboard!' : 'Copy TypeScript Code'}</span>
              </button>

              <button
                onClick={handleDownloadFile}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#17305B] text-white hover:bg-[#22427A] transition-all flex items-center gap-1.5 shadow-btn cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download blogPosts.ts</span>
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-navy">
                Generated `src/data/blogPosts.ts` Code:
              </label>
              <pre className="p-4 rounded-2xl bg-[#17305B] text-[#C3CFE0] text-xs font-mono overflow-x-auto max-h-[450px] border border-[#3B5C93]/60 leading-relaxed">
                {generateTypeScriptCode(posts)}
              </pre>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 6: SETTINGS                                          */}
        {/* ========================================================= */}
        {activeTab === 'settings' && (
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-6 animate-fadeIn max-w-xl">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">
                Admin Panel Settings
              </h2>
              <p className="text-xs text-[#4A5E7A] mt-1">
                Customize your security passcode and publishing preferences.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">
                  Change Admin Passcode
                </label>
                <input
                  type="text"
                  value={settings.passcode}
                  onChange={(e) => {
                    const updated = { ...settings, passcode: e.target.value };
                    setSettings(updated);
                    saveAdminSettings(updated);
                  }}
                  className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-xs font-mono text-navy focus:outline-none focus:border-[#2F6B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">
                  Author Name on Articles
                </label>
                <input
                  type="text"
                  value={settings.authorName}
                  onChange={(e) => {
                    const updated = { ...settings, authorName: e.target.value };
                    setSettings(updated);
                    saveAdminSettings(updated);
                  }}
                  className="w-full bg-[#F8F2E7]/70 border border-[#E6DCC6] rounded-xl px-4 py-2.5 text-xs text-navy focus:outline-none focus:border-[#2F6B50]"
                />
              </div>

              <div className="pt-4 border-t border-[#E6DCC6] flex items-center justify-between">
                <span className="text-xs text-[#4A5E7A]">Reset posts to initial defaults:</span>
                <button
                  onClick={() => {
                    if (window.confirm('Reset all posts to default static articles?')) {
                      localStorage.removeItem('whistlenaut_admin_blog_posts');
                      window.location.reload();
                    }
                  }}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Reset All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Preview Modal for Blog Manager */}
      {previewPost && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative">
            <div className="sticky top-0 z-10 bg-[#17305B] text-white p-4 px-6 flex items-center justify-between border-b border-[#3B5C93]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8CC3A3]">
                Previewing: {previewPost.title}
              </span>
              <button
                onClick={() => setPreviewPost(null)}
                className="p-1 rounded-full text-white hover:bg-[#22427A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1E7] text-[#2F6B50]">
                  {previewPost.topicTag}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  {previewPost.title}
                </h2>
                <div className="text-xs text-[#4A5E7A] flex items-center gap-3">
                  <span>{previewPost.formattedDate}</span>
                  <span>•</span>
                  <span>{previewPost.readTime}</span>
                  <span>•</span>
                  <span className={previewPost.status === 'active' ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
                    Status: {previewPost.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F2E7] border border-[#E6DCC6] text-xs space-y-1">
                <span className="font-bold text-navy">Meta Description:</span>
                <p className="text-[#4A5E7A] italic">{previewPost.metaDescription}</p>
              </div>

              <p className="text-sm text-[#17305B] leading-relaxed">
                {previewPost.intro}
              </p>

              <div className="space-y-4 pt-2">
                {previewPost.content.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="font-serif text-lg font-semibold text-navy">
                      {sec.sectionTitle}
                    </h3>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-xs sm:text-sm text-[#4A5E7A] leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.callout && (
                      <div className="p-3 bg-[#E3F1E7] border-l-4 border-[#2F6B50] rounded-r-lg text-xs text-[#17305B] font-medium">
                        💡 {sec.callout}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#F8F2E7] border-t border-[#E6DCC6] flex justify-end">
              <button
                onClick={() => setPreviewPost(null)}
                className="px-5 py-2 rounded-full text-xs font-semibold bg-[#17305B] text-white hover:bg-[#22427A] cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
