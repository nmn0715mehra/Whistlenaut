import { AdminBlogPost, AIIdea } from '../types/adminBlog';

// Generate safe unique slug
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function testGeminiConnection(apiKey: string): Promise<{ success: boolean; message: string }> {
  if (!apiKey || apiKey.trim() === '') {
    return { success: false, message: 'Please provide an API key.' };
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Hello, reply with OK.' }] }],
        }),
      }
    );

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const errMsg = errData?.error?.message || `HTTP ${res.status}`;
      return { success: false, message: `Connection failed: ${errMsg}` };
    }

    return { success: true, message: 'Gemini API connection successful!' };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown network error';
    return { success: false, message: `Connection error: ${message}` };
  }
}

// Built-in intelligent idea database for instant fallback
const fallbackIdeaPool: Array<Omit<AIIdea, 'id'>> = [
  {
    title: 'How Small Businesses Can Run Google Ads Without Wasting Budget',
    topicTag: 'Paid Ads',
    targetAudience: 'Independent service providers, local shops, and startup founders',
    coreProblem: 'Burning through ad budgets quickly with broad match keywords and zero return',
    outline: [
      'Why default automated Google Ad setups drain small budgets',
      'How exact match and negative keywords protect your money',
      'The single most important metric to track: cost per qualified lead'
    ],
    keyTakeaways: 'Start with a tight $10/day budget on high-intent search queries only.'
  },
  {
    title: 'Why Social Media Follower Count Doesn’t Pay the Bills',
    topicTag: 'Social Media',
    targetAudience: 'Founders spending hours making reels without getting actual clients',
    coreProblem: 'Confusing vanity engagement with genuine local customer intent',
    outline: [
      'The illusion of viral reach vs local customer trust',
      'How to turn passive followers into direct email subscribers or calls',
      'A weekly 2-hour posting routine that focuses strictly on problem-solving'
    ],
    keyTakeaways: 'Fifty local prospects who trust you are worth more than 50,000 random likes.'
  },
  {
    title: 'A Plain-Language Guide to Email Newsletters That Don’t Get Ignored',
    topicTag: 'Email Marketing',
    targetAudience: 'Businesses with customer email lists that never send anything',
    coreProblem: 'Fear of being perceived as spammy or running out of things to say',
    outline: [
      'The simple difference between helpful follow-ups and aggressive promotion',
      'Three email formats your customers will genuinely appreciate reading',
      'How one friendly check-in email per month keeps your business top-of-mind'
    ],
    keyTakeaways: 'Write like one person speaking to another person over coffee.'
  },
  {
    title: 'Why Your Website Traffic Isn’t Converting Into Inquiries',
    topicTag: 'Conversion & UX',
    targetAudience: 'Business owners who see visitors in analytics but zero form submissions',
    coreProblem: 'Unclear calls-to-action, confusing navigation, and friction in contact forms',
    outline: [
      'The 5-second test: Can a first-time visitor tell what you solve immediately?',
      'Why asking for too much info on your form kills 70% of conversions',
      'Replacing vague generic buttons with clear, reassuring next steps'
    ],
    keyTakeaways: 'Make the very first step risk-free and dead simple.'
  },
  {
    title: 'Local Search Basics: Claiming and Optimizing Your Google Profile',
    topicTag: 'Local SEO',
    targetAudience: 'Local service businesses, clinics, cafes, and consultants',
    coreProblem: 'Disappearing behind competitors on Google Maps when locals search nearby',
    outline: [
      'The primary ranking factors for local map pack visibility',
      'How accurate opening hours, photos, and categories boost discovery',
      'An honest, polite way to ask happy customers for Google reviews'
    ],
    keyTakeaways: 'Consistent NAP (Name, Address, Phone) details build search engine confidence.'
  }
];

export async function generateBlogIdeas(topicPrompt: string, apiKey?: string): Promise<AIIdea[]> {
  const prompt = topicPrompt.trim();

  // If Gemini API Key is provided, call live Gemini model
  if (apiKey && apiKey.trim() !== '') {
    try {
      const systemInstruction = `You are a world-class digital marketing strategist for Whistlenaut, a calm, honest marketing consultancy.
Generate 4 distinct, engaging blog ideas for independent business owners based on: "${prompt || 'modern digital marketing, SEO, paid ads, or email marketing'}".
Each idea must strictly follow this JSON schema:
[
  {
    "title": "Clear, compelling title (50-65 chars)",
    "topicTag": "Short 2-3 word category",
    "targetAudience": "Who this is written for",
    "coreProblem": "The specific struggle it solves",
    "outline": ["Point 1", "Point 2", "Point 3"],
    "keyTakeaways": "One sentence main takeaway"
  }
]
Return ONLY raw valid JSON array, no markdown wrappers, no backticks.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemInstruction }] }],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item, idx) => ({
            id: `ai-idea-${Date.now()}-${idx}`,
            title: item.title || 'Untitled Idea',
            topicTag: item.topicTag || 'Digital Marketing',
            targetAudience: item.targetAudience || 'Small business owners',
            coreProblem: item.coreProblem || 'Navigating digital marketing without confusion',
            outline: Array.isArray(item.outline) ? item.outline : ['Overview', 'Implementation', 'Next Steps'],
            keyTakeaways: item.keyTakeaways || 'Focus on calm, consistent progress.',
          }));
        }
      }
    } catch {
      // Graceful fallback if Gemini call fails
    }
  }

  // Smart Offline Generator
  if (!prompt) {
    return fallbackIdeaPool.map((idea, idx) => ({
      ...idea,
      id: `fallback-idea-${Date.now()}-${idx}`,
    }));
  }

  // Customized fallback based on user's topic
  const sanitized = prompt.charAt(0).toUpperCase() + prompt.slice(1);
  return [
    {
      id: `custom-idea-${Date.now()}-1`,
      title: `${sanitized}: What Business Owners Need to Know First`,
      topicTag: 'Strategy',
      targetAudience: 'Small business founders exploring new marketing channels',
      coreProblem: `Jumping into ${sanitized.toLowerCase()} without a clear roadmap or realistic budget`,
      outline: [
        `The basic fundamentals of ${sanitized.toLowerCase()} explained simply`,
        'Common beginner mistakes that burn time and money',
        'A sensible 30-day starting plan with measurable goals'
      ],
      keyTakeaways: 'Master the core basics before paying for expensive tools or agencies.'
    },
    {
      id: `custom-idea-${Date.now()}-2`,
      title: `3 Honest Mistakes to Avoid When Doing ${sanitized}`,
      topicTag: 'Best Practices',
      targetAudience: 'Teams managing their own marketing in-house',
      coreProblem: `Unintentionally following outdated advice about ${sanitized.toLowerCase()}`,
      outline: [
        'Mistake 1: Focusing on vanity numbers over qualified client inquiries',
        'Mistake 2: Changing strategies before giving data enough time to mature',
        'Mistake 3: Neglecting plain-language communication in your copy'
      ],
      keyTakeaways: 'Consistent execution beats clever tricks every single time.'
    },
    {
      id: `custom-idea-${Date.now()}-3`,
      title: `How to Measure Return on Investment for ${sanitized}`,
      topicTag: 'Analytics & ROI',
      targetAudience: 'Owners who need to know if their investment is actually paying off',
      coreProblem: 'Struggling to connect marketing effort to actual customer revenue',
      outline: [
        'Setting up simple conversion tracking without complex software',
        'The difference between traffic, leads, and paying customers',
        'How to calculate your true customer acquisition cost calmly'
      ],
      keyTakeaways: 'Track only the 3 numbers that directly impact your bank balance.'
    },
    {
      id: `custom-idea-${Date.now()}-4`,
      title: `A Beginner’s Step-by-Step Checklist for ${sanitized}`,
      topicTag: 'Checklist',
      targetAudience: 'Busy entrepreneurs needing a clear, straightforward checklist',
      coreProblem: 'Feeling overwhelmed by dozens of conflicting marketing blog posts',
      outline: [
        'Phase 1: Setting up your account and core message (Day 1-7)',
        'Phase 2: Launching your first focused test campaign (Day 8-20)',
        'Phase 3: Reviewing the numbers and making one steady fix (Day 21-30)'
      ],
      keyTakeaways: 'Take one clean step per week instead of trying to do everything at once.'
    }
  ];
}

export async function generateBlogPost(
  topicPrompt: string,
  tone: string = 'Calm & Plain-language (Whistlenaut style)',
  apiKey?: string,
  customKeywords?: string
): Promise<AdminBlogPost> {
  const prompt = topicPrompt.trim() || 'How to Start Digital Marketing Without the Confusion';
  const slug = slugify(prompt);
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const formattedDate = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // If Gemini API Key is provided, call live Gemini API
  if (apiKey && apiKey.trim() !== '') {
    try {
      const systemInstruction = `You are the lead content writer for Whistlenaut (whistlenaut.online), an independent digital marketing practice.
Tone: ${tone}. Clear, honest, reassuring, educational, no aggressive buzzwords.
Write a full, publication-ready article on: "${prompt}".
Keywords to naturally include: ${customKeywords || 'digital marketing, SEO, transparent results'}.

IMPORTANT SEO RULES:
- metaDescription MUST be strictly between 150 and 159 characters. Count characters accurately!
- title MUST be between 50 and 65 characters.
- Return ONLY valid JSON adhering exactly to this schema:
{
  "title": "Article Title",
  "metaDescription": "A concise, engaging meta description that is exactly between 150 and 159 characters long for optimal search engine display.",
  "topicTag": "2-word category",
  "readTime": "5 min read",
  "excerpt": "A 1-2 sentence hook explaining what the reader will learn.",
  "intro": "A 2-3 paragraph introductory section setting up the problem calmly.",
  "toc": [
    {"id": "section-1", "title": "Heading of Section 1"},
    {"id": "section-2", "title": "Heading of Section 2"},
    {"id": "section-3", "title": "Heading of Section 3"}
  ],
  "content": [
    {
      "sectionId": "section-1",
      "sectionTitle": "Heading of Section 1",
      "paragraphs": ["Paragraph 1 explaining the concept simply.", "Paragraph 2 with practical advice."],
      "callout": "A calm, actionable takeaway tip."
    },
    {
      "sectionId": "section-2",
      "sectionTitle": "Heading of Section 2",
      "paragraphs": ["Paragraph 1 with real-world examples.", "Paragraph 2 breaking down steps."],
      "callout": "Another helpful insight."
    },
    {
      "sectionId": "section-3",
      "sectionTitle": "Heading of Section 3",
      "paragraphs": ["Summary and steady next steps forward.", "Reassurance to avoid overwhelm."]
    }
  ]
}
Return ONLY raw JSON, no markdown codeblocks.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemInstruction }] }],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleaned);

        // Ensure metaDescription fits 150-159 chars
        let meta = (parsed.metaDescription || '').trim();
        if (meta.length < 150) {
          meta = (meta + ' Discover practical recommendations and honest steps from Whistlenaut.').slice(0, 155);
        } else if (meta.length > 159) {
          meta = meta.slice(0, 155).trim() + '...';
        }

        return {
          id: `post-${Date.now()}`,
          status: 'draft',
          createdAt: dateStr,
          updatedAt: dateStr,
          isAiGenerated: true,
          slug: slugify(parsed.title || prompt),
          title: parsed.title || prompt,
          metaDescription: meta,
          publishDate: dateStr,
          formattedDate,
          readTime: parsed.readTime || '5 min read',
          topicTag: parsed.topicTag || 'Digital Marketing',
          excerpt: parsed.excerpt || `A calm, practical guide to ${prompt.toLowerCase()} for business owners.`,
          intro: parsed.intro || `Navigating ${prompt.toLowerCase()} does not have to be intimidating or filled with jargon. Here is a clear breakdown.`,
          toc: parsed.toc || [
            { id: 'part-1', title: 'Understanding the Foundations' },
            { id: 'part-2', title: 'Common Mistakes to Avoid' },
            { id: 'part-3', title: 'Practical Steps to Take Next' }
          ],
          content: parsed.content || [],
          relatedPostSlugs: ['seo-myths-and-fixes', 'how-google-ranks-a-website']
        };
      }
    } catch {
      // Fallback if network or parsing issue
    }
  }

  // High-Quality Intelligent Fallback
  const sanitizedTitle = prompt.charAt(0).toUpperCase() + prompt.slice(1);
  const fallbackMeta = `Learn how ${prompt.toLowerCase()} really works for independent businesses, with clear, honest steps and zero marketing jargon from Whistlenaut today.`.slice(0, 156);

  return {
    id: `post-${Date.now()}`,
    status: 'draft',
    createdAt: dateStr,
    updatedAt: dateStr,
    isAiGenerated: true,
    slug,
    title: sanitizedTitle,
    metaDescription: fallbackMeta,
    publishDate: dateStr,
    formattedDate,
    readTime: '5 min read',
    topicTag: 'Digital Marketing',
    excerpt: `A calm, plain-language walkthrough of ${prompt.toLowerCase()}, written specifically for business owners who want honest results.`,
    intro: `Marketing in today’s digital landscape often feels needlessly complicated. Agencies throw acronyms and confusing dashboards at business owners, making simple growth look like rocket science. When it comes to ${prompt.toLowerCase()}, the reality is far more grounded. By focusing on clarity, genuine customer needs, and steady execution, any business can earn durable visibility without burning out or wasting budget.`,
    toc: [
      { id: 'foundation', title: '1. What this really means for your business' },
      { id: 'common-pitfalls', title: '2. The two biggest traps to steer clear of' },
      { id: 'action-plan', title: '3. A simple 3-step action plan to start today' }
    ],
    content: [
      {
        sectionId: 'foundation',
        sectionTitle: '1. What this really means for your business',
        paragraphs: [
          `At its core, ${prompt.toLowerCase()} is not about gaming algorithms or following the latest social media fad. It is about understanding where your ideal customers are searching and presenting your solution with total clarity.`,
          'When potential buyers search for services like yours, they are looking for reassurance and simplicity. A clear explanation of what you do and transparent pricing will always outperform aggressive sales tactics.'
        ],
        callout: 'Remember: Your marketing should answer the questions your customers are already asking in their heads.'
      },
      {
        sectionId: 'common-pitfalls',
        sectionTitle: '2. The two biggest traps to steer clear of',
        paragraphs: [
          'The first common mistake is spreading yourself too thin across five different marketing channels at once. It is far better to master one dependable channel—whether that is local search, targeted Google Ads, or a steady email newsletter—than to post half-hearted updates everywhere.',
          'The second trap is expecting overnight miracles. Sustainable marketing growth takes steady, measured effort over several months. Businesses that look for instant viral hacks usually end up disappointed and exhausted.'
        ]
      },
      {
        sectionId: 'action-plan',
        sectionTitle: '3. A simple 3-step action plan to start today',
        paragraphs: [
          'First, review your website from the eyes of a first-time customer. Is your main offering obvious within five seconds? If not, rewrite your headline in simple conversational English.',
          'Second, pick one specific action to test for the next 30 days. Track whether it generates real customer inquiries rather than just vanity likes.',
          'Third, stay calm and keep going. When you treat marketing like a steady craft rather than a lottery, you build a foundation that compounds for years to come.'
        ],
        callout: 'Whistlenaut Rule: If you cannot explain the purpose of a marketing task in one plain sentence, it is probably not worth doing yet.'
      }
    ],
    relatedPostSlugs: ['seo-myths-and-fixes', 'local-seo-checklist']
  };
}

// Aliases for admin panel convenience
export const generateFullArticle = generateBlogPost;
export const testGeminiApiKey = async (apiKey: string): Promise<boolean> => {
  const res = await testGeminiConnection(apiKey);
  return res.success;
};

