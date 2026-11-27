'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Sparkles,
  Search,
  Settings,
  Lock,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Download,
  Upload,
  RefreshCw,
  Phone,
  Mail,
  MessageSquare,
  Globe,
  ShieldCheck,
  Code,
  X,
  Menu,
  ChevronRight,
  Send,
  BookOpen,
  Filter,
  Check,
  Share2,
} from 'lucide-react';

import {
  AdminBlogPost,
  AIIdea,
  LeadItem,
  ServiceManagerItem,
  PageMetadataItem,
  WebsiteSettings,
} from '../../types/adminBlog';

import {
  getAdminPosts,
  saveAdminPosts,
  getAIIdeas,
  saveAIIdeas,
  getStoredLeads,
  saveStoredLeads,
  addLead,
  updateLead,
  deleteLead,
  exportLeadsCSV,
  getStoredServices,
  saveStoredServices,
  getStoredPages,
  saveStoredPages,
  getStoredWebsiteSettings,
  saveStoredWebsiteSettings,
  checkIsAuthenticated,
  setAuthenticated,
  generateTypeScriptCode,
  generateSiteConfigTypeScript,
  exportFullBackupJSON,
  restoreFullBackupJSON,
  DEFAULT_PASSCODE,
} from '../../services/storageService';

import {
  generateBlogIdeas,
  generateFullArticle,
  testGeminiApiKey,
} from '../../services/aiService';

// Main Navigation Modules
type MainTab = 'dashboard' | 'leads' | 'services' | 'pages' | 'blog' | 'technical' | 'settings';

// Blog Sub-tabs inside Blog Module
type BlogSubTab = 'posts' | 'ai' | 'editor' | 'export';

export default function AdminPage() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcodeAttempt, setPasscodeAttempt] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [isClient, setIsClient] = useState<boolean>(false);

  // Navigation State
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [blogSubTab, setBlogSubTab] = useState<BlogSubTab>('posts');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Data Collections
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [posts, setPosts] = useState<AdminBlogPost[]>([]);
  const [ideas, setIdeas] = useState<AIIdea[]>([]);
  const [services, setServices] = useState<ServiceManagerItem[]>([]);
  const [pages, setPages] = useState<PageMetadataItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<WebsiteSettings>(getStoredWebsiteSettings());

  // Notification Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Leads Filter & Search
  const [leadSearch, setLeadSearch] = useState<string>('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('all');
  const [showAddLeadModal, setShowAddLeadModal] = useState<boolean>(false);
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    websiteUrl: '',
    businessTypeAndCity: '',
    status: 'new' as LeadItem['status'],
    notes: '',
  });

  // Blog Filter & Editor
  const [blogSearch, setBlogSearch] = useState<string>('');
  const [blogTagFilter, setBlogTagFilter] = useState<string>('all');
  const [previewPost, setPreviewPost] = useState<AdminBlogPost | null>(null);
  const [editingPost, setEditingPost] = useState<AdminBlogPost | null>(null);
  const [editorFormData, setEditorFormData] = useState({
    title: '',
    slug: '',
    metaDescription: '',
    topicTag: 'SEO',
    readTime: '4 min read',
    excerpt: '',
    intro: '',
    section1Title: '',
    section1Body: '',
    section2Title: '',
    section2Body: '',
    section3Title: '',
    section3Body: '',
    callout: '',
    status: 'active' as 'active' | 'draft',
  });

  // AI Studio State
  const [aiTopicInput, setAiTopicInput] = useState<string>('Local SEO for Independent Cafes & Bakeries');
  const [aiAudienceInput, setAiAudienceInput] = useState<string>('Small business owners and local service providers');
  const [aiIsBrainstorming, setAiIsBrainstorming] = useState<boolean>(false);
  const [aiIsWriting, setAiIsWriting] = useState<boolean>(false);
  const [generatedArticle, setGeneratedArticle] = useState<AdminBlogPost | null>(null);

  // Pages & SEO Filter & Editor
  const [pageSearch, setPageSearch] = useState<string>('');
  const [pageSectionFilter, setPageSectionFilter] = useState<string>('all');
  const [editingPage, setEditingPage] = useState<PageMetadataItem | null>(null);

  // Services Editor
  const [editingService, setEditingService] = useState<ServiceManagerItem | null>(null);

  // Technical Diagnostics
  const [crawlerRunning, setCrawlerRunning] = useState<boolean>(false);
  const [crawlerResults, setCrawlerResults] = useState<{ checked: number; passed: number; issues: string[] } | null>(null);

  // Settings State
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [apiKeyTesting, setApiKeyTesting] = useState<boolean>(false);
  const [apiKeyStatus, setApiKeyStatus] = useState<string | null>(null);
  const [newPasscode, setNewPasscode] = useState<string>('');

  // Hydrate Data on Mount
  useEffect(() => {
    setIsClient(true);
    const authed = checkIsAuthenticated();
    setIsAuthenticated(authed);

    if (authed) {
      refreshAllData();
    }
  }, []);

  const refreshAllData = () => {
    setLeads(getStoredLeads());
    setPosts(getAdminPosts());
    setIdeas(getAIIdeas());
    setServices(getStoredServices());
    setPages(getStoredPages());
    const s = getStoredWebsiteSettings();
    setSiteSettings(s);
    setApiKeyInput(s.geminiApiKey || '');
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // --- AUTHENTICATION HANDLERS ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const stored = getStoredWebsiteSettings();
    const expected = stored.adminPasscode || DEFAULT_PASSCODE;

    if (passcodeAttempt.trim() === expected) {
      setAuthenticated(true, rememberMe);
      setIsAuthenticated(true);
      setAuthError('');
      setPasscodeAttempt('');
      refreshAllData();
      showToast('Welcome back to Whistlenaut Admin Hub');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setIsAuthenticated(false);
    showToast('Logged out of Admin Hub');
  };

  // --- LEADS CRM HANDLERS ---
  const handleStatusChange = (id: string, status: LeadItem['status']) => {
    const target = leads.find((l) => l.id === id);
    if (!target) return;
    const updated = { ...target, status };
    updateLead(updated);
    setLeads(getStoredLeads());
    showToast(`Lead status updated to ${status}`);
  };

  const handleDeleteLead = (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      setLeads(getStoredLeads());
      showToast('Lead removed');
    }
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.name.trim() || !newLeadForm.email.trim() || !newLeadForm.whatsapp.trim()) {
      alert('Name, Email, and WhatsApp are required.');
      return;
    }
    addLead({
      name: newLeadForm.name.trim(),
      email: newLeadForm.email.trim(),
      whatsapp: newLeadForm.whatsapp.trim(),
      websiteUrl: newLeadForm.websiteUrl.trim(),
      businessTypeAndCity: newLeadForm.businessTypeAndCity.trim() || 'General Business',
      status: newLeadForm.status,
      notes: newLeadForm.notes.trim() || 'Manually logged in Admin Hub',
      source: 'Direct Phone / Admin Log',
    });
    setLeads(getStoredLeads());
    setShowAddLeadModal(false);
    setNewLeadForm({
      name: '',
      email: '',
      whatsapp: '',
      websiteUrl: '',
      businessTypeAndCity: '',
      status: 'new',
      notes: '',
    });
    showToast('New lead added to CRM');
  };

  const handleExportLeadsCSV = () => {
    const csv = exportLeadsCSV(leads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `whistlenaut-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    showToast('Leads CSV downloaded');
  };

  // --- BLOG HANDLERS ---
  const handleTogglePostStatus = (id: string) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        const nextStatus = p.status === 'active' ? 'draft' : 'active';
        return { ...p, status: nextStatus as 'active' | 'draft', updatedAt: new Date().toISOString() };
      }
      return p;
    });
    saveAdminPosts(updated);
    setPosts(updated);
    showToast('Post status updated');
  };

  const handleDeletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      const updated = posts.filter((p) => p.id !== id);
      saveAdminPosts(updated);
      setPosts(updated);
      showToast('Article deleted');
    }
  };

  const handleDuplicatePost = (post: AdminBlogPost) => {
    const dup: AdminBlogPost = {
      ...post,
      id: `copy_${Date.now()}`,
      slug: `${post.slug}-copy`,
      title: `${post.title} (Copy)`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [dup, ...posts];
    saveAdminPosts(updated);
    setPosts(updated);
    showToast('Article duplicated as draft');
  };

  const handleOpenEditor = (post?: AdminBlogPost) => {
    if (post) {
      setEditingPost(post);
      setEditorFormData({
        title: post.title,
        slug: post.slug,
        metaDescription: post.metaDescription,
        topicTag: post.topicTag,
        readTime: post.readTime,
        excerpt: post.excerpt,
        intro: post.intro,
        section1Title: post.content[0]?.sectionTitle || '',
        section1Body: post.content[0]?.paragraphs?.join('\n\n') || '',
        section2Title: post.content[1]?.sectionTitle || '',
        section2Body: post.content[1]?.paragraphs?.join('\n\n') || '',
        section3Title: post.content[2]?.sectionTitle || '',
        section3Body: post.content[2]?.paragraphs?.join('\n\n') || '',
        callout: post.content[0]?.callout || '',
        status: post.status,
      });
    } else {
      setEditingPost(null);
      setEditorFormData({
        title: '',
        slug: '',
        metaDescription: '',
        topicTag: 'SEO',
        readTime: '4 min read',
        excerpt: '',
        intro: '',
        section1Title: 'Understanding the Core Problem',
        section1Body: '',
        section2Title: 'Step-by-Step Implementation',
        section2Body: '',
        section3Title: 'Measuring What Actually Works',
        section3Body: '',
        callout: '',
        status: 'active',
      });
    }
    setActiveTab('blog');
    setBlogSubTab('editor');
  };

  const handleSaveEditor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editorFormData.title.trim() || !editorFormData.slug.trim()) {
      alert('Title and Slug are required.');
      return;
    }

    const content = [
      {
        sectionId: 'section-1',
        sectionTitle: editorFormData.section1Title,
        paragraphs: editorFormData.section1Body.split('\n\n').filter((p) => p.trim()),
        callout: editorFormData.callout || undefined,
      },
      {
        sectionId: 'section-2',
        sectionTitle: editorFormData.section2Title,
        paragraphs: editorFormData.section2Body.split('\n\n').filter((p) => p.trim()),
      },
      {
        sectionId: 'section-3',
        sectionTitle: editorFormData.section3Title,
        paragraphs: editorFormData.section3Body.split('\n\n').filter((p) => p.trim()),
      },
    ].filter((s) => s.paragraphs.length > 0 || s.sectionTitle);

    const toc = content
      .filter((s) => s.sectionTitle)
      .map((s) => ({
        id: s.sectionId,
        title: s.sectionTitle,
      }));

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (editingPost) {
      const updated = posts.map((p) => {
        if (p.id === editingPost.id) {
          return {
            ...p,
            title: editorFormData.title.trim(),
            slug: editorFormData.slug.trim(),
            metaDescription: editorFormData.metaDescription.trim(),
            topicTag: editorFormData.topicTag,
            readTime: editorFormData.readTime,
            excerpt: editorFormData.excerpt.trim(),
            intro: editorFormData.intro.trim(),
            status: editorFormData.status,
            updatedAt: now.toISOString(),
            content,
            toc,
          };
        }
        return p;
      });
      saveAdminPosts(updated);
      setPosts(updated);
      showToast('Article updated successfully');
    } else {
      const newPost: AdminBlogPost = {
        id: `post_${Date.now()}`,
        slug: editorFormData.slug.trim(),
        title: editorFormData.title.trim(),
        metaDescription: editorFormData.metaDescription.trim(),
        publishDate: now.toISOString().slice(0, 10),
        formattedDate,
        readTime: editorFormData.readTime,
        topicTag: editorFormData.topicTag,
        excerpt: editorFormData.excerpt.trim(),
        intro: editorFormData.intro.trim(),
        toc,
        content,
        relatedPostSlugs: ['local-seo-checklist', 'seo-myths-and-fixes'],
        status: editorFormData.status,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      };
      const updated = [newPost, ...posts];
      saveAdminPosts(updated);
      setPosts(updated);
      showToast('New article published to blog');
    }

    setBlogSubTab('posts');
  };

  // --- AI STUDIO HANDLERS ---
  const handleBrainstormIdeas = async () => {
    if (!aiTopicInput.trim()) return;
    setAiIsBrainstorming(true);
    try {
      const results = await generateBlogIdeas(aiTopicInput, siteSettings.geminiApiKey);
      setIdeas(results);
      saveAIIdeas(results);
      showToast('Generated 3 fresh content strategies');
    } catch {
      showToast('Idea generation error');
    } finally {
      setAiIsBrainstorming(false);
    }
  };

  const handleGenerateFullArticle = async (topicTitle: string, targetAudience?: string) => {
    setAiIsWriting(true);
    try {
      const article = await generateFullArticle(
        topicTitle,
        targetAudience || aiAudienceInput,
        siteSettings.geminiApiKey
      );
      setGeneratedArticle(article);
      showToast('AI article generated successfully');
    } catch {
      showToast('Article generation error');
    } finally {
      setAiIsWriting(false);
    }
  };

  const handleSaveAiArticleToBlog = () => {
    if (!generatedArticle) return;
    const updated = [generatedArticle, ...posts];
    saveAdminPosts(updated);
    setPosts(updated);
    setGeneratedArticle(null);
    setBlogSubTab('posts');
    showToast('AI article saved and activated on Blog!');
  };

  // --- SERVICES HANDLERS ---
  const handleToggleService = (id: string) => {
    const updated = services.map((s) => (s.id === id ? { ...s, active: !s.active } : s));
    saveStoredServices(updated);
    setServices(updated);
    showToast('Service status toggled');
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const updated = services.map((s) => (s.id === editingService.id ? editingService : s));
    saveStoredServices(updated);
    setServices(updated);
    setEditingService(null);
    showToast('Service details updated');
  };

  // --- PAGES & SEO HANDLERS ---
  const handleSavePageMetadata = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;
    const updated = pages.map((p) => (p.path === editingPage.path ? editingPage : p));
    saveStoredPages(updated);
    setPages(updated);
    setEditingPage(null);
    showToast('Page SEO metadata saved');
  };

  // --- TECHNICAL DIAGNOSTICS HANDLER ---
  const handleRunCrawlerCheck = () => {
    setCrawlerRunning(true);
    setTimeout(() => {
      let passed = 0;
      const issues: string[] = [];

      pages.forEach((p) => {
        const titleLen = p.title.length;
        const descLen = p.description.length;
        const titleValid = titleLen >= 55 && titleLen <= 59;
        const descValid = descLen >= 150 && descLen <= 159;

        if (titleValid && descValid) {
          passed++;
        } else {
          if (!titleValid) issues.push(`${p.path}: Title length is ${titleLen} (expected 55-59 chars)`);
          if (!descValid) issues.push(`${p.path}: Description length is ${descLen} (expected 150-159 chars)`);
        }
      });

      setCrawlerResults({
        checked: pages.length,
        passed,
        issues,
      });
      setCrawlerRunning(false);
      showToast('Technical crawl diagnostics completed');
    }, 900);
  };

  // --- SETTINGS HANDLERS ---
  const handleTestApiKey = async () => {
    if (!apiKeyInput.trim()) {
      alert('Please enter a Gemini API Key to test.');
      return;
    }
    setApiKeyTesting(true);
    setApiKeyStatus(null);
    const ok = await testGeminiApiKey(apiKeyInput.trim());
    setApiKeyTesting(false);
    if (ok) {
      setApiKeyStatus('valid');
      const updated = { ...siteSettings, geminiApiKey: apiKeyInput.trim() };
      saveStoredWebsiteSettings(updated);
      setSiteSettings(updated);
      showToast('Gemini API key verified & saved!');
    } else {
      setApiKeyStatus('invalid');
      showToast('Key test failed. Check key format.');
    }
  };

  const handleSavePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasscode.length < 6) {
      alert('Passcode must be at least 6 characters.');
      return;
    }
    const updated = { ...siteSettings, adminPasscode: newPasscode.trim() };
    saveStoredWebsiteSettings(updated);
    setSiteSettings(updated);
    setNewPasscode('');
    showToast('Admin passcode updated successfully');
  };

  const handleSaveGeneralSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoredWebsiteSettings(siteSettings);
    showToast('Website brand settings updated');
  };

  const handleDownloadFullBackup = () => {
    const json = exportFullBackupJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `whistlenaut-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    showToast('Full backup downloaded');
  };

  const handleRestoreBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target?.result as string;
      if (restoreFullBackupJSON(text)) {
        refreshAllData();
        showToast('Backup restored successfully');
      } else {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  if (!isClient) return null;

  // --- PASSCODE LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8F2E7] flex items-center justify-center px-4 py-12">
        <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-8 sm:p-12 max-w-[460px] w-full shadow-card text-center">
          <div className="w-16 h-16 rounded-full bg-[#17305B] text-[#8CC3A3] flex items-center justify-center mx-auto mb-6 shadow-btn">
            <Lock className="w-7 h-7" />
          </div>
          <span className="inline-block text-xs font-bold tracking-[0.14em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full mb-3">
            Whistlenaut Administration
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#17305B] mb-2">
            Master Admin Hub
          </h1>
          <p className="text-sm text-[#4A5E7A] mb-8 leading-relaxed">
            Enter your admin passcode to access site management, CRM leads, blog studio, and SEO controls.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={passcodeAttempt}
                onChange={(e) => setPasscodeAttempt(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-5 py-3.5 rounded-full border border-[#D5C9B3] bg-white text-[#17305B] text-center text-lg tracking-wider focus:outline-none focus:border-[#17305B] transition-all"
                autoFocus
              />
              {authError && <p className="text-xs text-red-600 mt-2 font-medium">{authError}</p>}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#4A5E7A]">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-[#17305B] focus:ring-0"
              />
              <label htmlFor="remember">Remember login on this browser</label>
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] bg-[#17305B] text-[#F8F2E7] rounded-full font-semibold text-base shadow-btn hover:translate-y-[-1px] transition-transform"
            >
              Unlock Admin Hub
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E6DCC6] text-xs text-[#4A5E7A]">
            Default passcode for initial setup:{' '}
            <code className="bg-[#EAE1D0] px-2 py-0.5 rounded text-[#17305B] font-mono font-semibold">
              whistle2026
            </code>
          </div>
        </div>
      </div>
    );
  }

  // Filtered Leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
      lead.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
      lead.businessTypeAndCity.toLowerCase().includes(leadSearch.toLowerCase()) ||
      lead.whatsapp.includes(leadSearch);
    const matchesStatus = leadStatusFilter === 'all' || lead.status === leadStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Posts
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(blogSearch.toLowerCase());
    const matchesTag = blogTagFilter === 'all' || post.topicTag === blogTagFilter;
    return matchesSearch && matchesTag;
  });

  // Filtered Pages
  const filteredPages = pages.filter((page) => {
    const matchesSearch =
      page.path.toLowerCase().includes(pageSearch.toLowerCase()) ||
      page.title.toLowerCase().includes(pageSearch.toLowerCase());
    const matchesSection = pageSectionFilter === 'all' || page.section === pageSectionFilter;
    return matchesSearch && matchesSection;
  });

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const activePostsCount = posts.filter((p) => p.status === 'active').length;

  return (
    <div className="min-h-screen bg-[#F8F2E7] text-[#17305B] flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#17305B] text-[#F8F2E7] px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-[#8CC3A3]/30 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#8CC3A3]" />
          <span className="text-sm font-medium">{toastMsg}</span>
        </div>
      )}

      {/* TOP HEADER BAR */}
      <header className="sticky top-0 z-40 bg-[#17305B] text-[#F8F2E7] border-b border-[#2A436E] px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-[#C3CFE0] hover:text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link href="/admin/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#8CC3A3] text-[#17305B] font-serif font-black text-xl flex items-center justify-center shadow-sm">
              W
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight block leading-none">
                Whistlenaut
              </span>
              <span className="text-[10px] text-[#8CC3A3] font-bold tracking-[0.14em] uppercase block mt-0.5">
                Admin Control Center
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs text-[#C3CFE0] bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Site Live: whistlenaut.online</span>
          </div>

          <a
            href="https://whistlenaut.online"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#8CC3A3] bg-white/10 hover:bg-white/15 px-3.5 py-1.5 rounded-full transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C3CFE0] hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER WITH SIDEBAR */}
      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR NAVIGATION */}
        <aside
          className={`fixed md:static inset-y-0 left-0 z-30 w-64 bg-[#17305B] text-[#F8F2E7] p-4 flex flex-col justify-between border-r border-[#2A436E] transition-transform duration-200 ease-in-out md:translate-x-0 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="space-y-1.5 pt-2">
            <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8CC3A3] px-3 py-1 mb-1">
              Website Management
            </div>

            <button
              onClick={() => {
                setActiveTab('dashboard');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('leads');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'leads'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Inquiries & Leads</span>
              </div>
              {newLeadsCount > 0 && (
                <span className="text-xs bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full">
                  {newLeadsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                setActiveTab('services');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'services'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4" />
                <span>Services</span>
              </div>
              <span className="text-xs text-[#8CC3A3] font-mono">5</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('pages');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'pages'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" />
                <span>Site Pages & SEO</span>
              </div>
              <span className="text-xs text-[#8CC3A3] font-mono">17</span>
            </button>

            <div className="pt-3 pb-1">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8CC3A3] px-3 py-1 mb-1">
                Content Engine
              </div>
            </div>

            {/* BLOG PANEL BUTTON WITH SUB-INDICATOR */}
            <button
              onClick={() => {
                setActiveTab('blog');
                setBlogSubTab('posts');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'blog'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4" />
                <span>Blog & AI Studio</span>
              </div>
              <span className="text-xs bg-[#17305B] text-[#8CC3A3] font-bold px-2 py-0.5 rounded-full border border-[#8CC3A3]/40">
                {activePostsCount} Active
              </span>
            </button>

            <div className="pt-3 pb-1">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8CC3A3] px-3 py-1 mb-1">
                Technical & System
              </div>
            </div>

            <button
              onClick={() => {
                setActiveTab('technical');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'technical'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Technical Audits</span>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('settings');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'settings'
                  ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                  : 'text-[#C3CFE0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Settings className="w-4 h-4" />
                <span>Website Settings</span>
              </div>
            </button>
          </div>

          <div className="pt-4 border-t border-[#2A436E] text-xs text-[#C3CFE0] space-y-2">
            <div className="flex items-center justify-between">
              <span>Branch:</span>
              <span className="font-mono text-emerald-400">main</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Framework:</span>
              <span className="font-mono">Next.js 16 (SSG)</span>
            </div>
            <div className="text-[11px] text-[#8CC3A3]/80 pt-1">
              Whistlenaut © 2026
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="max-w-[1200px] mx-auto space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                  Executive Overview
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#17305B] mt-2 mb-2">
                  Website Health & Operations
                </h2>
                <p className="text-sm text-[#4A5E7A] max-w-2xl">
                  Comprehensive real-time telemetry for Whistlenaut: leads capture, services catalog, blog articles, and technical compliance.
                </p>
              </div>

              {/* 4 CORE KPI METRICS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider">
                      Inquiries & Leads
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#E3F1E7] text-[#2F6B50] flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#17305B] mb-1">
                    {leads.length}
                  </div>
                  <div className="text-xs text-[#2F6B50] font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {newLeadsCount} new consultation requests
                  </div>
                </div>

                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider">
                      Published Pages
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#E6EEF8] text-[#17305B] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#17305B] mb-1">
                    {pages.length}
                  </div>
                  <div className="text-xs text-[#2F6B50] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    100% SEO Title/Meta compliant
                  </div>
                </div>

                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider">
                      Core Services
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#F6EFE0] text-[#8A6D3B] flex items-center justify-center">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#17305B] mb-1">
                    {services.filter((s) => s.active).length} / {services.length}
                  </div>
                  <div className="text-xs text-[#4A5E7A]">
                    SEO, Ads, Social, Email, Content
                  </div>
                </div>

                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#4A5E7A] uppercase tracking-wider">
                      Blog Articles
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#E3F1E7] text-[#2F6B50] flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="font-serif text-3xl font-bold text-[#17305B] mb-1">
                    {activePostsCount}
                  </div>
                  <div className="text-xs text-[#2F6B50] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Studio Connected & Ready
                  </div>
                </div>
              </div>

              {/* QUICK ACTIONS BANNER */}
              <div className="bg-[#17305B] text-[#F8F2E7] rounded-[28px] p-6 sm:p-8 shadow-card">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#8CC3A3] block mb-1">
                      Quick Operations
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-white mb-2">
                      Ready to create content or follow up with leads?
                    </h3>
                    <p className="text-xs text-[#C3CFE0] max-w-xl leading-relaxed">
                      Launch the AI Content Studio to brainstorm ideas or draft a full 1,000-word marketing article in seconds, or view your latest consultation submissions.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setActiveTab('blog');
                        setBlogSubTab('ai');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#8CC3A3] text-[#17305B] font-bold text-sm shadow-btn hover:translate-y-[-1px] transition-transform"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Launch AI Studio</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors border border-white/20"
                    >
                      <Users className="w-4 h-4" />
                      <span>Review Leads ({leads.length})</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* TWO COLUMN GRID: RECENT LEADS & TECHNICAL STATUS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* RECENT LEADS (2 COLS) */}
                <div className="lg:col-span-2 bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-7 shadow-card">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#17305B]">
                        Recent Consultation Inquiries
                      </h3>
                      <p className="text-xs text-[#4A5E7A]">
                        Prospective clients requesting free audits and guidance
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-bold text-[#2F6B50] hover:underline flex items-center gap-1"
                    >
                      <span>View all</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E6DCC6]/60">
                    {leads.slice(0, 3).map((lead) => (
                      <div key={lead.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-serif font-bold text-base text-[#17305B]">
                              {lead.name}
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                lead.status === 'new'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : lead.status === 'contacted'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {lead.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A5E7A]">
                            {lead.businessTypeAndCity} • {lead.email}
                          </p>
                          <p className="text-xs text-[#7B8EA7] mt-1 italic">
                            &quot;{lead.notes}&quot;
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-center">
                          <a
                            href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Hi ${lead.name}, thank you for reaching out to Whistlenaut. We reviewed your inquiry regarding ${lead.businessTypeAndCity} and would love to share our recommendations.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </a>
                          <a
                            href={`mailto:${lead.email}?subject=${encodeURIComponent(
                              'Whistlenaut Marketing Consultation & Audit'
                            )}`}
                            className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TECHNICAL HEALTH STATUS (1 COL) */}
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-7 shadow-card flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#17305B] mb-1">
                      System Telemetry
                    </h3>
                    <p className="text-xs text-[#4A5E7A] mb-5">
                      Production infrastructure and crawler status
                    </p>

                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F8F2E7]">
                        <span className="font-medium text-[#17305B]">robots.txt</span>
                        <span className="font-bold text-[#2F6B50] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Live & Disallowed /admin/
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F8F2E7]">
                        <span className="font-medium text-[#17305B]">sitemap.xml</span>
                        <span className="font-bold text-[#2F6B50] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          17 URLs Mapped
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F8F2E7]">
                        <span className="font-medium text-[#17305B]">SSL / HTTPS</span>
                        <span className="font-bold text-[#2F6B50] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Enforced (HSTS)
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F8F2E7]">
                        <span className="font-medium text-[#17305B]">AI Studio Engine</span>
                        <span className="font-bold text-[#17305B] flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#8CC3A3]" />
                          Gemini 2.5 Flash
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('technical')}
                    className="mt-6 w-full py-2.5 rounded-full border border-[#D5C9B3] text-xs font-semibold text-[#17305B] hover:bg-[#17305B] hover:text-[#F8F2E7] transition-colors"
                  >
                    Run Detailed Technical Check
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INQUIRIES & LEADS CRM */}
          {activeTab === 'leads' && (
            <div className="max-w-[1200px] mx-auto space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                    Client Relationship Management
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                    Inquiries & Leads
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Manage consultation requests from the free audit form and direct contact page.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleExportLeadsCSV}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF8] border border-[#D5C9B3] text-xs font-semibold text-[#17305B] hover:border-[#17305B] transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => setShowAddLeadModal(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#17305B] text-[#F8F2E7] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Manual Lead</span>
                  </button>
                </div>
              </div>

              {/* SEARCH & STATUS FILTER BAR */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-4 sm:p-5 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#7B8EA7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    placeholder="Search by name, email, city..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-full border border-[#D5C9B3] text-xs text-[#17305B] focus:outline-none focus:border-[#17305B]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                  {(['all', 'new', 'contacted', 'in_progress', 'converted', 'archived'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setLeadStatusFilter(status)}
                      className={`text-xs px-3 py-1.5 rounded-full font-semibold capitalize transition-all ${
                        leadStatusFilter === status
                          ? 'bg-[#17305B] text-white shadow-sm'
                          : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#EAE1D0]'
                      }`}
                    >
                      {status === 'all' ? 'All Leads' : status.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* LEADS LIST */}
              <div className="space-y-4">
                {filteredLeads.length === 0 ? (
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-12 text-center text-[#7B8EA7]">
                    <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
                    <p className="font-serif text-lg text-[#17305B] font-semibold mb-1">
                      No matching leads found
                    </p>
                    <p className="text-xs">Try adjusting your search query or status filter.</p>
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-5 sm:p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-lg font-bold text-[#17305B]">
                            {lead.name}
                          </h3>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              lead.status === 'new'
                                ? 'bg-emerald-100 text-emerald-800'
                                : lead.status === 'contacted'
                                ? 'bg-blue-100 text-blue-800'
                                : lead.status === 'in_progress'
                                ? 'bg-amber-100 text-amber-800'
                                : lead.status === 'converted'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {lead.status.replace('_', ' ')}
                          </span>
                          <span className="text-[11px] text-[#7B8EA7]">
                            • {new Date(lead.date).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#4A5E7A]">
                          <div>
                            <span className="font-semibold text-[#17305B]">Business & City:</span>{' '}
                            {lead.businessTypeAndCity}
                          </div>
                          <div>
                            <span className="font-semibold text-[#17305B]">Email:</span> {lead.email}
                          </div>
                          <div>
                            <span className="font-semibold text-[#17305B]">WhatsApp:</span> +{lead.whatsapp}
                          </div>
                        </div>

                        {lead.websiteUrl && (
                          <div className="text-xs text-[#4A5E7A]">
                            <span className="font-semibold text-[#17305B]">Website:</span>{' '}
                            <a
                              href={lead.websiteUrl.startsWith('http') ? lead.websiteUrl : `https://${lead.websiteUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#2F6B50] hover:underline"
                            >
                              {lead.websiteUrl}
                            </a>
                          </div>
                        )}

                        {lead.notes && (
                          <div className="bg-[#F8F2E7] p-3 rounded-xl text-xs text-[#4A5E7A] border border-[#E6DCC6]/60">
                            <span className="font-semibold text-[#17305B]">Inquiry / Notes:</span> {lead.notes}
                          </div>
                        )}
                      </div>

                      {/* ACTIONS & STATUS SELECTOR */}
                      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-[#E6DCC6]">
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-[#4A5E7A] font-semibold hidden md:inline">
                            Status:
                          </label>
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadItem['status'])}
                            className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#D5C9B3] bg-white text-[#17305B] focus:outline-none"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="in_progress">In Progress</option>
                            <option value="converted">Converted</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Hi ${lead.name}, thank you for reaching out to Whistlenaut. We reviewed your inquiry regarding ${lead.businessTypeAndCity} and would love to share our recommendations.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>

                          <a
                            href={`mailto:${lead.email}?subject=${encodeURIComponent(
                              'Whistlenaut Marketing Consultation & Audit'
                            )}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 hover:bg-blue-100 text-xs font-semibold transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </a>

                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-1.5 rounded-full text-red-500 hover:bg-red-50 transition-colors"
                            title="Delete lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* MODAL: ADD MANUAL LEAD */}
              {showAddLeadModal && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-8 max-w-lg w-full shadow-2xl animate-fade-in">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                        Log Client Lead
                      </h3>
                      <button
                        onClick={() => setShowAddLeadModal(false)}
                        className="p-1.5 rounded-full text-[#7B8EA7] hover:bg-black/5"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Client Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={newLeadForm.name}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                          placeholder="e.g. Priya Sundaram"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="font-semibold text-[#17305B] block mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={newLeadForm.email}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                            placeholder="priya@example.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                          />
                        </div>
                        <div>
                          <label className="font-semibold text-[#17305B] block mb-1">
                            WhatsApp Number *
                          </label>
                          <input
                            type="text"
                            required
                            value={newLeadForm.whatsapp}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, whatsapp: e.target.value })}
                            placeholder="919876543210"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Business Type & City
                        </label>
                        <input
                          type="text"
                          value={newLeadForm.businessTypeAndCity}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, businessTypeAndCity: e.target.value })}
                          placeholder="e.g. Boutique Yoga Studio, Bangalore"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Website URL (optional)
                        </label>
                        <input
                          type="text"
                          value={newLeadForm.websiteUrl}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, websiteUrl: e.target.value })}
                          placeholder="https://example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Lead Notes & Requirements
                        </label>
                        <textarea
                          rows={3}
                          value={newLeadForm.notes}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, notes: e.target.value })}
                          placeholder="Interested in local SEO and Google reviews audit..."
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none focus:border-[#17305B]"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-3">
                        <button
                          type="button"
                          onClick={() => setShowAddLeadModal(false)}
                          className="px-4 py-2 rounded-full border border-[#D5C9B3] text-[#4A5E7A] font-semibold text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-full bg-[#17305B] text-white font-bold text-xs shadow-btn"
                        >
                          Save Lead
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SERVICES MANAGER */}
          {activeTab === 'services' && (
            <div className="max-w-[1200px] mx-auto space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                    Core Offerings
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                    Services Manager
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Manage the 5 core Whistlenaut digital marketing services, hero messaging, and deliverables.
                  </p>
                </div>
                <Link
                  href="/services/"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF8] border border-[#D5C9B3] text-xs font-semibold text-[#17305B] hover:border-[#17305B] transition-colors"
                >
                  <span>Preview Public /services/</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-sm font-bold text-[#2F6B50]">
                          {service.number}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleService(service.id)}
                            className={`text-xs px-3 py-1 rounded-full font-bold transition-colors ${
                              service.active
                                ? 'bg-[#E3F1E7] text-[#2F6B50]'
                                : 'bg-gray-200 text-gray-600'
                            }`}
                          >
                            {service.active ? 'Active' : 'Inactive'}
                          </button>
                        </div>
                      </div>

                      <h3 className="font-serif text-xl font-bold text-[#17305B] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#4A5E7A] leading-relaxed mb-4">
                        {service.shortDescription}
                      </p>

                      <div className="bg-[#F8F2E7] p-3.5 rounded-xl mb-4 text-xs text-[#4A5E7A]">
                        <span className="font-semibold text-[#17305B] block mb-1">Hero Summary:</span>
                        {service.heroSummary}
                      </div>

                      <div className="space-y-1 mb-4">
                        <span className="text-xs font-semibold text-[#17305B] block mb-1">
                          Included Deliverables ({service.whatIncluded?.length || 0}):
                        </span>
                        <ul className="text-xs text-[#4A5E7A] space-y-1 list-disc list-inside">
                          {service.whatIncluded?.slice(0, 3).map((item, idx) => (
                            <li key={idx} className="line-clamp-1">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E6DCC6] flex items-center justify-between text-xs">
                      <Link
                        href={`/services/${service.slug}/`}
                        target="_blank"
                        className="text-[#2F6B50] font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        <span>View detail page</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        onClick={() => setEditingService(service)}
                        className="inline-flex items-center gap-1 text-[#17305B] font-bold hover:text-[#2F6B50]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Details</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* MODAL: EDIT SERVICE */}
              {editingService && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-8 max-w-xl w-full shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                        Edit Service: {editingService.title}
                      </h3>
                      <button
                        onClick={() => setEditingService(null)}
                        className="p-1.5 rounded-full text-[#7B8EA7] hover:bg-black/5"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleSaveService} className="space-y-4 text-xs">
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Service Title
                        </label>
                        <input
                          type="text"
                          value={editingService.title}
                          onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Short Description (Cards)
                        </label>
                        <textarea
                          rows={2}
                          value={editingService.shortDescription}
                          onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Hero Summary (Detail Page Banner)
                        </label>
                        <textarea
                          rows={3}
                          value={editingService.heroSummary}
                          onChange={(e) => setEditingService({ ...editingService, heroSummary: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-3">
                        <button
                          type="button"
                          onClick={() => setEditingService(null)}
                          className="px-4 py-2 rounded-full border border-[#D5C9B3] text-[#4A5E7A] font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-full bg-[#17305B] text-white font-bold shadow-btn"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SITE PAGES & SEO HUB */}
          {activeTab === 'pages' && (
            <div className="max-w-[1200px] mx-auto space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                    SEO & Page Metadata
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                    Site Pages & Meta Tags
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Inspect and validate Title tags (55–59 chars) and Meta descriptions (150–159 chars) across all 17 routes.
                  </p>
                </div>
                <button
                  onClick={handleRunCrawlerCheck}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#17305B] text-[#F8F2E7] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${crawlerRunning ? 'animate-spin' : ''}`} />
                  <span>Verify All Meta Tags</span>
                </button>
              </div>

              {/* SEARCH & SECTION FILTER */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-4 sm:p-5 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#7B8EA7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={pageSearch}
                    onChange={(e) => setPageSearch(e.target.value)}
                    placeholder="Search by path or title..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-full border border-[#D5C9B3] text-xs text-[#17305B] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                  {(['all', 'main', 'service', 'blog', 'legal'] as const).map((sec) => (
                    <button
                      key={sec}
                      onClick={() => setPageSectionFilter(sec)}
                      className={`text-xs px-3 py-1.5 rounded-full font-semibold capitalize transition-all ${
                        pageSectionFilter === sec
                          ? 'bg-[#17305B] text-white shadow-sm'
                          : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#EAE1D0]'
                      }`}
                    >
                      {sec === 'all' ? 'All (17)' : `${sec} Pages`}
                    </button>
                  ))}
                </div>
              </div>

              {/* PAGES TABLE / CARDS */}
              <div className="space-y-3.5">
                {filteredPages.map((page) => {
                  const titleLen = page.title.length;
                  const descLen = page.description.length;
                  const titleOk = titleLen >= 55 && titleLen <= 59;
                  const descOk = descLen >= 150 && descLen <= 159;

                  return (
                    <div
                      key={page.path}
                      className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[20px] p-5 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <code className="text-xs font-mono font-bold text-[#17305B] bg-[#EAE1D0] px-2.5 py-1 rounded-md">
                            {page.path}
                          </code>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B8EA7] bg-white border border-[#D5C9B3] px-2 py-0.5 rounded-full">
                            {page.section}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#17305B]">Title:</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                titleOk ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {titleLen} chars {titleOk ? '✓ (55-59)' : '✗ outside 55-59'}
                            </span>
                          </div>
                          <p className="text-xs text-[#17305B] font-medium mt-0.5">{page.title}</p>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#17305B]">Description:</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                descOk ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {descLen} chars {descOk ? '✓ (150-159)' : '✗ outside 150-159'}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A5E7A] mt-0.5 leading-relaxed">{page.description}</p>
                        </div>
                      </div>

                      <div className="flex lg:flex-col items-center lg:items-end justify-between gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#E6DCC6]">
                        <a
                          href={page.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#2F6B50] font-semibold hover:underline"
                        >
                          <span>Open Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          onClick={() => setEditingPage(page)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#17305B] hover:text-[#2F6B50] bg-[#F8F2E7] px-3 py-1.5 rounded-full"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Meta</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* MODAL: EDIT PAGE METADATA */}
              {editingPage && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-8 max-w-xl w-full shadow-2xl animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                          Edit SEO Meta
                        </h3>
                        <code className="text-xs text-[#2F6B50] font-mono">{editingPage.path}</code>
                      </div>
                      <button
                        onClick={() => setEditingPage(null)}
                        className="p-1.5 rounded-full text-[#7B8EA7] hover:bg-black/5"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleSavePageMetadata} className="space-y-4 text-xs">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="font-semibold text-[#17305B]">
                            Page Title (Target: 55-59 chars)
                          </label>
                          <span
                            className={`font-mono text-xs font-bold ${
                              editingPage.title.length >= 55 && editingPage.title.length <= 59
                                ? 'text-emerald-600'
                                : 'text-amber-600'
                            }`}
                          >
                            {editingPage.title.length} chars
                          </span>
                        </div>
                        <input
                          type="text"
                          value={editingPage.title}
                          onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="font-semibold text-[#17305B]">
                            Meta Description (Target: 150-159 chars)
                          </label>
                          <span
                            className={`font-mono text-xs font-bold ${
                              editingPage.description.length >= 150 && editingPage.description.length <= 159
                                ? 'text-emerald-600'
                                : 'text-amber-600'
                            }`}
                          >
                            {editingPage.description.length} chars
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={editingPage.description}
                          onChange={(e) => setEditingPage({ ...editingPage, description: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-3">
                        <button
                          type="button"
                          onClick={() => setEditingPage(null)}
                          className="px-4 py-2 rounded-full border border-[#D5C9B3] text-[#4A5E7A] font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-full bg-[#17305B] text-white font-bold shadow-btn"
                        >
                          Save Metadata
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: BLOG PANEL & AI STUDIO (THE NESTED BLOG MODULE) */}
          {activeTab === 'blog' && (
            <div className="max-w-[1200px] mx-auto space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                    Content Marketing Engine
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                    Blog Panel & AI Studio
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Manage published articles, brainstorm new ideas, generate full guides with AI, and activate live posts.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditor()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#17305B] text-[#F8F2E7] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Write New Post</span>
                  </button>
                  <Link
                    href="/blog/"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF8] border border-[#D5C9B3] text-xs font-semibold text-[#17305B] hover:border-[#17305B] transition-colors"
                  >
                    <span>View /blog/</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* NESTED SUB-TAB NAVIGATION */}
              <div className="flex items-center gap-2 border-b border-[#E6DCC6] pb-3 overflow-x-auto">
                <button
                  onClick={() => setBlogSubTab('posts')}
                  className={`text-xs px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    blogSubTab === 'posts'
                      ? 'bg-[#17305B] text-white shadow-sm'
                      : 'bg-white text-[#4A5E7A] hover:bg-[#EAE1D0]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Articles Library ({posts.length})</span>
                </button>

                <button
                  onClick={() => setBlogSubTab('ai')}
                  className={`text-xs px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    blogSubTab === 'ai'
                      ? 'bg-[#8CC3A3] text-[#17305B] shadow-sm'
                      : 'bg-white text-[#4A5E7A] hover:bg-[#EAE1D0]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>AI Studio (Writer & Brainstormer)</span>
                </button>

                <button
                  onClick={() => setBlogSubTab('editor')}
                  className={`text-xs px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    blogSubTab === 'editor'
                      ? 'bg-[#17305B] text-white shadow-sm'
                      : 'bg-white text-[#4A5E7A] hover:bg-[#EAE1D0]'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Article Editor</span>
                </button>

                <button
                  onClick={() => setBlogSubTab('export')}
                  className={`text-xs px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                    blogSubTab === 'export'
                      ? 'bg-[#17305B] text-white shadow-sm'
                      : 'bg-white text-[#4A5E7A] hover:bg-[#EAE1D0]'
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>Export Code (TypeScript)</span>
                </button>
              </div>

              {/* SUB-VIEW 1: ARTICLES LIBRARY */}
              {blogSubTab === 'posts' && (
                <div className="space-y-4">
                  {/* SEARCH & TOPIC FILTER */}
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-4 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-80">
                      <Search className="w-4 h-4 text-[#7B8EA7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={blogSearch}
                        onChange={(e) => setBlogSearch(e.target.value)}
                        placeholder="Search articles..."
                        className="w-full pl-9 pr-4 py-2 rounded-full border border-[#D5C9B3] text-xs text-[#17305B] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                      {(['all', 'SEO', 'Local SEO', 'Paid Ads', 'Content Marketing', 'Social Media'] as const).map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setBlogTagFilter(tag)}
                          className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${
                            blogTagFilter === tag
                              ? 'bg-[#17305B] text-white shadow-sm'
                              : 'bg-[#F8F2E7] text-[#4A5E7A] hover:bg-[#EAE1D0]'
                          }`}
                        >
                          {tag === 'all' ? 'All Tags' : tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* POSTS LIST */}
                  <div className="space-y-3.5">
                    {filteredPosts.map((post) => (
                      <div
                        key={post.id}
                        className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-5 sm:p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full">
                              {post.topicTag}
                            </span>
                            <span className="text-xs text-[#7B8EA7]">
                              {post.readTime} • Published {post.formattedDate}
                            </span>
                            {post.isAiGenerated && (
                              <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Sparkles className="w-3 h-3" /> AI Generated
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-lg font-bold text-[#17305B]">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[#4A5E7A] line-clamp-2 leading-relaxed">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* STATUS TOGGLE & BUTTONS */}
                        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-[#E6DCC6]">
                          <button
                            onClick={() => handleTogglePostStatus(post.id)}
                            className={`text-xs px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 ${
                              post.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                post.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400'
                              }`}
                            />
                            <span>{post.status === 'active' ? 'Active on /blog/' : 'Draft (Hidden)'}</span>
                          </button>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => setPreviewPost(post)}
                              className="p-1.5 rounded-full text-[#4A5E7A] hover:bg-black/5"
                              title="Preview"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleOpenEditor(post)}
                              className="p-1.5 rounded-full text-[#17305B] hover:bg-black/5"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDuplicatePost(post)}
                              className="p-1.5 rounded-full text-[#4A5E7A] hover:bg-black/5"
                              title="Duplicate"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeletePost(post.id)}
                              className="p-1.5 rounded-full text-red-500 hover:bg-red-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SUB-VIEW 2: AI STUDIO */}
              {blogSubTab === 'ai' && (
                <div className="space-y-8">
                  {/* GENERATOR CONTROLS */}
                  <div className="bg-[#17305B] text-[#F8F2E7] rounded-[28px] p-6 sm:p-8 shadow-card">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-[#8CC3A3]" />
                      <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#8CC3A3]">
                        AI Content Intelligence
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-2">
                      Brainstorm Concepts or Write Full Articles
                    </h3>
                    <p className="text-xs text-[#C3CFE0] max-w-2xl mb-6 leading-relaxed">
                      Powered by Google Gemini 2.5 Flash with built-in digital marketing knowledge for local businesses, SEO, paid search, and conversion audits.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-xs font-semibold text-[#8CC3A3] block mb-1">
                          Niche or Topic Keyword
                        </label>
                        <input
                          type="text"
                          value={aiTopicInput}
                          onChange={(e) => setAiTopicInput(e.target.value)}
                          placeholder="e.g. Local SEO for Artisan Bakeries"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#8CC3A3]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-[#8CC3A3] block mb-1">
                          Target Reader Audience
                        </label>
                        <input
                          type="text"
                          value={aiAudienceInput}
                          onChange={(e) => setAiAudienceInput(e.target.value)}
                          placeholder="e.g. Local business owners in India"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#8CC3A3]"
                        />
                      </div>
                    </div>

                    {/* SUGGESTION CHIPS */}
                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      <span className="text-[11px] text-[#C3CFE0]">Quick Topics:</span>
                      {[
                        'Local SEO Checklist for Retail',
                        'Google Ads Budgeting for Small Brands',
                        'Instagram vs Organic Search',
                        'Email Follow-ups that Convert',
                        'How Google Ranks Mobile Sites',
                      ].map((chip) => (
                        <button
                          key={chip}
                          onClick={() => setAiTopicInput(chip)}
                          className="text-[11px] bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full transition-colors"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={handleBrainstormIdeas}
                        disabled={aiIsBrainstorming}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8CC3A3] text-[#17305B] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform disabled:opacity-50"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{aiIsBrainstorming ? 'Brainstorming...' : 'Brainstorm 3 Ideas'}</span>
                      </button>

                      <button
                        onClick={() => handleGenerateFullArticle(aiTopicInput)}
                        disabled={aiIsWriting}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#17305B] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform disabled:opacity-50"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{aiIsWriting ? 'Writing Guide...' : 'Write Full 1,000-Word Article'}</span>
                      </button>
                    </div>
                  </div>

                  {/* GENERATED FULL ARTICLE PREVIEW BANNER */}
                  {generatedArticle && (
                    <div className="bg-[#FFFDF8] border-2 border-[#8CC3A3] rounded-[28px] p-6 sm:p-8 shadow-xl animate-fade-in space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Full Article Generated & Ready
                        </span>
                        <button
                          onClick={handleSaveAiArticleToBlog}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#2F6B50] text-white text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform"
                        >
                          <Check className="w-4 h-4" />
                          <span>Save & Activate on Blog</span>
                        </button>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                        {generatedArticle.title}
                      </h3>
                      <p className="text-xs text-[#4A5E7A] bg-[#F8F2E7] p-3 rounded-xl border border-[#E6DCC6]">
                        <span className="font-semibold text-[#17305B]">SEO Meta Description:</span>{' '}
                        {generatedArticle.metaDescription} ({generatedArticle.metaDescription.length} chars)
                      </p>

                      <div className="space-y-3 pt-2 text-xs text-[#4A5E7A]">
                        <p className="font-medium text-[#17305B]">{generatedArticle.intro}</p>
                        <div className="border-t border-[#E6DCC6] pt-3">
                          <span className="font-semibold text-[#17305B] block mb-2">Sections Included:</span>
                          <ul className="list-disc list-inside space-y-1">
                            {generatedArticle.content.map((sec, i) => (
                              <li key={i} className="font-medium text-[#17305B]">
                                {sec.sectionTitle}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BRAINSTORMED IDEAS CARDS */}
                  {ideas.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-xl font-bold text-[#17305B]">
                        Generated Content Strategies
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {ideas.map((idea) => (
                          <div
                            key={idea.id}
                            className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
                          >
                            <div className="space-y-3">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full">
                                {idea.topicTag}
                              </span>
                              <h5 className="font-serif text-lg font-bold text-[#17305B]">
                                {idea.title}
                              </h5>
                              <p className="text-xs text-[#4A5E7A]">
                                <span className="font-semibold text-[#17305B]">Problem Solved:</span>{' '}
                                {idea.coreProblem}
                              </p>
                              <div className="bg-[#F8F2E7] p-3 rounded-xl text-xs text-[#4A5E7A] space-y-1">
                                <span className="font-semibold text-[#17305B] block">Outline:</span>
                                {idea.outline?.map((pt, idx) => (
                                  <div key={idx} className="flex items-start gap-1">
                                    <span className="font-bold text-[#2F6B50]">{idx + 1}.</span>
                                    <span>{pt}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <button
                              onClick={() => handleGenerateFullArticle(idea.title, idea.targetAudience)}
                              disabled={aiIsWriting}
                              className="mt-5 w-full py-2.5 rounded-full bg-[#17305B] text-white text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform flex items-center justify-center gap-1.5 disabled:opacity-50"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Write This Article</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SUB-VIEW 3: ARTICLE EDITOR */}
              {blogSubTab === 'editor' && (
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-8 shadow-card space-y-6">
                  <div className="flex items-center justify-between border-b border-[#E6DCC6] pb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                        {editingPost ? `Edit Article: ${editingPost.title}` : 'Write New Article'}
                      </h3>
                      <p className="text-xs text-[#4A5E7A]">
                        Craft publication-ready marketing guides with live character counters.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveEditor} className="space-y-5 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Article Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={editorFormData.title}
                          onChange={(e) => setEditorFormData({ ...editorFormData, title: e.target.value })}
                          placeholder="e.g. A Simple Local SEO Checklist for Any Business"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          URL Slug * (kebab-case)
                        </label>
                        <input
                          type="text"
                          required
                          value={editorFormData.slug}
                          onChange={(e) => setEditorFormData({ ...editorFormData, slug: e.target.value })}
                          placeholder="e.g. simple-local-seo-checklist"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Topic Tag
                        </label>
                        <select
                          value={editorFormData.topicTag}
                          onChange={(e) => setEditorFormData({ ...editorFormData, topicTag: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                        >
                          <option value="SEO">SEO</option>
                          <option value="Local SEO">Local SEO</option>
                          <option value="Paid Ads">Paid Ads</option>
                          <option value="Content Marketing">Content Marketing</option>
                          <option value="Social Media">Social Media</option>
                          <option value="Email Marketing">Email Marketing</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Read Time
                        </label>
                        <input
                          type="text"
                          value={editorFormData.readTime}
                          onChange={(e) => setEditorFormData({ ...editorFormData, readTime: e.target.value })}
                          placeholder="e.g. 5 min read"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#17305B] block mb-1">
                          Publication Status
                        </label>
                        <select
                          value={editorFormData.status}
                          onChange={(e) => setEditorFormData({ ...editorFormData, status: e.target.value as 'active' | 'draft' })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                        >
                          <option value="active">Active (Visible on /blog/)</option>
                          <option value="draft">Draft (Saved privately)</option>
                        </select>
                      </div>
                    </div>

                    {/* META DESCRIPTION WITH 150-159 CHAR VALIDATOR */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-semibold text-[#17305B]">
                          SEO Meta Description (Target: 150–159 chars)
                        </label>
                        <span
                          className={`font-mono text-xs font-bold ${
                            editorFormData.metaDescription.length >= 150 && editorFormData.metaDescription.length <= 159
                              ? 'text-emerald-600'
                              : 'text-amber-600'
                          }`}
                        >
                          {editorFormData.metaDescription.length} chars
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={editorFormData.metaDescription}
                        onChange={(e) => setEditorFormData({ ...editorFormData, metaDescription: e.target.value })}
                        placeholder="Concise 150-159 character description for Google search snippets..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Excerpt (Card summary)
                      </label>
                      <textarea
                        rows={2}
                        value={editorFormData.excerpt}
                        onChange={(e) => setEditorFormData({ ...editorFormData, excerpt: e.target.value })}
                        placeholder="Short summary displayed on the blog hub..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Introduction Paragraph
                      </label>
                      <textarea
                        rows={3}
                        value={editorFormData.intro}
                        onChange={(e) => setEditorFormData({ ...editorFormData, intro: e.target.value })}
                        placeholder="The introductory lead paragraph of the guide..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>

                    {/* SECTION 1 */}
                    <div className="bg-[#F8F2E7] p-4 rounded-2xl border border-[#E6DCC6] space-y-3">
                      <span className="font-bold text-[#17305B] block">Section 1</span>
                      <input
                        type="text"
                        value={editorFormData.section1Title}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section1Title: e.target.value })}
                        placeholder="Section 1 Heading"
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                      <textarea
                        rows={3}
                        value={editorFormData.section1Body}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section1Body: e.target.value })}
                        placeholder="Paragraphs (separate with empty line)..."
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                      <input
                        type="text"
                        value={editorFormData.callout}
                        onChange={(e) => setEditorFormData({ ...editorFormData, callout: e.target.value })}
                        placeholder="Practical Callout / Tip box (optional)"
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                    </div>

                    {/* SECTION 2 */}
                    <div className="bg-[#F8F2E7] p-4 rounded-2xl border border-[#E6DCC6] space-y-3">
                      <span className="font-bold text-[#17305B] block">Section 2</span>
                      <input
                        type="text"
                        value={editorFormData.section2Title}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section2Title: e.target.value })}
                        placeholder="Section 2 Heading"
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                      <textarea
                        rows={3}
                        value={editorFormData.section2Body}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section2Body: e.target.value })}
                        placeholder="Paragraphs (separate with empty line)..."
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                    </div>

                    {/* SECTION 3 */}
                    <div className="bg-[#F8F2E7] p-4 rounded-2xl border border-[#E6DCC6] space-y-3">
                      <span className="font-bold text-[#17305B] block">Section 3</span>
                      <input
                        type="text"
                        value={editorFormData.section3Title}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section3Title: e.target.value })}
                        placeholder="Section 3 Heading"
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                      <textarea
                        rows={3}
                        value={editorFormData.section3Body}
                        onChange={(e) => setEditorFormData({ ...editorFormData, section3Body: e.target.value })}
                        placeholder="Paragraphs (separate with empty line)..."
                        className="w-full px-4 py-2 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E6DCC6]">
                      <button
                        type="button"
                        onClick={() => setBlogSubTab('posts')}
                        className="px-5 py-2.5 rounded-full border border-[#D5C9B3] text-[#4A5E7A] font-semibold text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-2.5 rounded-full bg-[#17305B] text-white font-bold text-xs shadow-btn hover:translate-y-[-1px] transition-transform"
                      >
                        Save Article
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SUB-VIEW 4: EXPORT CODE */}
              {blogSubTab === 'export' && (
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-8 shadow-card space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#17305B]">
                        Production Code Exporter
                      </h3>
                      <p className="text-xs text-[#4A5E7A]">
                        Because Whistlenaut builds statically to GitHub Pages, you can export the active articles directly into `src/data/blogPosts.ts`.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const code = generateTypeScriptCode(posts);
                          navigator.clipboard.writeText(code);
                          showToast('TypeScript code copied to clipboard');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#17305B] text-white text-xs font-bold shadow-btn"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </button>
                      <button
                        onClick={() => {
                          const code = generateTypeScriptCode(posts);
                          const blob = new Blob([code], { type: 'text/typescript' });
                          const url = URL.createObjectURL(blob);
                          const link = document.createElement('a');
                          link.href = url;
                          link.download = 'blogPosts.ts';
                          link.click();
                          showToast('blogPosts.ts downloaded');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8CC3A3] text-[#17305B] text-xs font-bold shadow-btn"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download .ts File</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <pre className="bg-[#17305B] text-[#C3CFE0] p-5 rounded-2xl text-xs font-mono overflow-x-auto max-h-[460px] border border-[#2A436E]">
                      {generateTypeScriptCode(posts)}
                    </pre>
                  </div>
                </div>
              )}

              {/* MODAL: POST PREVIEW */}
              {previewPost && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[28px] p-6 sm:p-10 max-w-2xl w-full shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between border-b border-[#E6DCC6] pb-4 mb-5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#2F6B50] bg-[#E3F1E7] px-3 py-0.5 rounded-full">
                          {previewPost.topicTag}
                        </span>
                        <span className="text-xs text-[#7B8EA7]">{previewPost.readTime}</span>
                      </div>
                      <button
                        onClick={() => setPreviewPost(null)}
                        className="p-1.5 rounded-full text-[#7B8EA7] hover:bg-black/5"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <h2 className="font-serif text-3xl font-bold text-[#17305B] mb-3 leading-snug">
                      {previewPost.title}
                    </h2>
                    <p className="text-sm text-[#4A5E7A] leading-relaxed mb-6 font-medium">
                      {previewPost.intro}
                    </p>

                    <div className="space-y-6 pt-4 border-t border-[#E6DCC6]">
                      {previewPost.content.map((sec, idx) => (
                        <div key={idx} className="space-y-2">
                          {sec.sectionTitle && (
                            <h3 className="font-serif text-xl font-bold text-[#17305B]">
                              {sec.sectionTitle}
                            </h3>
                          )}
                          {sec.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="text-xs sm:text-sm text-[#4A5E7A] leading-relaxed">
                              {p}
                            </p>
                          ))}
                          {sec.callout && (
                            <div className="bg-[#E3F1E7] border-l-4 border-[#2F6B50] p-4 rounded-r-xl text-xs text-[#2F6B50] font-medium my-3">
                              {sec.callout}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-4 border-t border-[#E6DCC6] flex justify-end">
                      <button
                        onClick={() => setPreviewPost(null)}
                        className="px-6 py-2 rounded-full bg-[#17305B] text-white font-bold text-xs"
                      >
                        Close Preview
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: TECHNICAL SEO & AUDITS */}
          {activeTab === 'technical' && (
            <div className="max-w-[1200px] mx-auto space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                    Diagnostics & Infrastructure
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                    Technical Audits
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5E7A]">
                    Live verification of robots.txt, sitemap.xml, SSL headers, and crawl directives.
                  </p>
                </div>
                <button
                  onClick={handleRunCrawlerCheck}
                  disabled={crawlerRunning}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#17305B] text-[#F8F2E7] text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${crawlerRunning ? 'animate-spin' : ''}`} />
                  <span>{crawlerRunning ? 'Running Audit...' : 'Run Diagnostics'}</span>
                </button>
              </div>

              {/* AUDIT SUMMARY CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif font-bold text-lg text-[#17305B]">robots.txt</span>
                    <span className="text-xs font-bold text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full">
                      Protected
                    </span>
                  </div>
                  <pre className="bg-[#F8F2E7] p-3 rounded-xl text-[11px] font-mono text-[#17305B] border border-[#E6DCC6] leading-relaxed mb-3">
{`User-Agent: *
Allow: /
Disallow: /admin/

Sitemap: https://whistlenaut.online/sitemap.xml`}
                  </pre>
                  <p className="text-[11px] text-[#4A5E7A]">
                    Ensures public content is crawled while /admin/ remains hidden from search bots.
                  </p>
                </div>

                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif font-bold text-lg text-[#17305B]">sitemap.xml</span>
                    <span className="text-xs font-bold text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full">
                      17 Routes
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#4A5E7A] bg-[#F8F2E7] p-3 rounded-xl border border-[#E6DCC6] mb-3">
                    <div className="flex justify-between">
                      <span>Root Priority:</span>
                      <span className="font-mono font-bold text-[#17305B]">1.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Services Priority:</span>
                      <span className="font-mono font-bold text-[#17305B]">0.9</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Blog Articles:</span>
                      <span className="font-mono font-bold text-[#17305B]">0.7</span>
                    </div>
                  </div>
                  <a
                    href="https://whistlenaut.online/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#2F6B50] hover:underline flex items-center gap-1"
                  >
                    <span>View raw XML</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif font-bold text-lg text-[#17305B]">Security & Domain</span>
                    <span className="text-xs font-bold text-[#2F6B50] bg-[#E3F1E7] px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  </div>
                  <div className="space-y-2 text-xs text-[#4A5E7A]">
                    <div className="flex items-center justify-between">
                      <span>Custom Domain:</span>
                      <span className="font-mono font-bold text-[#17305B]">whistlenaut.online</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>SSL Provider:</span>
                      <span className="font-mono text-[#17305B]">Let&apos;s Encrypt / GitHub</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Honeypot Protection:</span>
                      <span className="font-mono text-emerald-600 font-bold">botcheck Enabled</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AUDIT RESULTS BOX */}
              {crawlerResults && (
                <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 shadow-card space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-[#17305B]">
                      Crawl Verification Report
                    </h3>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        crawlerResults.issues.length === 0
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {crawlerResults.passed} / {crawlerResults.checked} Pages Passed
                    </span>
                  </div>

                  {crawlerResults.issues.length === 0 ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-3 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>All 17 pages strictly comply with title (55–59 chars) and description (150–159 chars) guidelines.</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-xs text-amber-800 bg-amber-50 p-3 rounded-xl">
                      <span className="font-bold block mb-1">Warnings identified:</span>
                      {crawlerResults.issues.map((iss, i) => (
                        <div key={i}>• {iss}</div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: WEBSITE SETTINGS & KEYS */}
          {activeTab === 'settings' && (
            <div className="max-w-[1200px] mx-auto space-y-8 animate-fade-in">
              <div>
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full">
                  Configuration & Credentials
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#17305B] mt-2 mb-1">
                  Website Settings
                </h2>
                <p className="text-xs sm:text-sm text-[#4A5E7A]">
                  Manage business contact details, Google Gemini API key, admin passcode, and data backups.
                </p>
              </div>

              {/* AI API KEY CONFIGURATION */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#8CC3A3]" />
                  <h3 className="font-serif text-xl font-bold text-[#17305B]">
                    Google Gemini AI Configuration
                  </h3>
                </div>
                <p className="text-xs text-[#4A5E7A] leading-relaxed">
                  Enter your free Google Gemini API key to power the AI Studio with live models (`gemini-2.5-flash`). If left blank, a rich built-in offline generator handles article drafting seamlessly.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="Enter AI Studio Gemini API key (AIzaSy...)"
                    className="w-full sm:w-96 px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                  />
                  <button
                    onClick={handleTestApiKey}
                    disabled={apiKeyTesting}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#17305B] text-white text-xs font-bold shadow-btn hover:translate-y-[-1px] transition-transform disabled:opacity-50"
                  >
                    {apiKeyTesting ? 'Testing Key...' : 'Test & Save Key'}
                  </button>
                </div>

                {apiKeyStatus === 'valid' && (
                  <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> API key verified and saved!
                  </p>
                )}
                {apiKeyStatus === 'invalid' && (
                  <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> Key test failed. Please verify the API key.
                  </p>
                )}
              </div>

              {/* BRAND & CONTACT DETAILS */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-5">
                <h3 className="font-serif text-xl font-bold text-[#17305B]">
                  Brand & Contact Information
                </h3>

                <form onSubmit={handleSaveGeneralSettings} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Brand Name
                      </label>
                      <input
                        type="text"
                        value={siteSettings.brandName}
                        onChange={(e) => setSiteSettings({ ...siteSettings, brandName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Founder Name
                      </label>
                      <input
                        type="text"
                        value={siteSettings.founderName}
                        onChange={(e) => setSiteSettings({ ...siteSettings, founderName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        value={siteSettings.email}
                        onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={siteSettings.phone}
                        onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17305B] block mb-1">
                        WhatsApp Number (digits only)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.whatsappNumber}
                        onChange={(e) => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#17305B] text-white font-bold text-xs shadow-btn"
                    >
                      Save Brand Details
                    </button>
                  </div>
                </form>
              </div>

              {/* SECURITY: CHANGE PASSCODE */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#17305B]" />
                  <h3 className="font-serif text-xl font-bold text-[#17305B]">
                    Admin Security Passcode
                  </h3>
                </div>
                <p className="text-xs text-[#4A5E7A]">
                  Change the security passcode used to unlock this Admin Hub.
                </p>

                <form onSubmit={handleSavePasscode} className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="password"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                    placeholder="Enter new passcode (min 6 chars)"
                    className="w-full sm:w-80 px-4 py-2.5 rounded-xl border border-[#D5C9B3] text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#17305B] text-white text-xs font-bold shadow-btn"
                  >
                    Update Passcode
                  </button>
                </form>
              </div>

              {/* DATA BACKUP & RESTORE */}
              <div className="bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-6 sm:p-8 shadow-card space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#17305B]">
                  Data Backup & Disaster Recovery
                </h3>
                <p className="text-xs text-[#4A5E7A]">
                  Export a complete JSON snapshot of all consultation leads, blog posts, services, and website configurations.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleDownloadFullBackup}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#17305B] text-white text-xs font-bold shadow-btn"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Full Backup (JSON)</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFFDF8] border border-[#D5C9B3] text-xs font-bold text-[#17305B] hover:border-[#17305B] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Restore from JSON</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleRestoreBackup}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
