export interface ServiceSection {
  title: string;
  description: string;
  keyPoints: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  heroSummary: string;
  whatItIs: string;
  whoItsFor: string[];
  whatIncluded: string[];
  howItWorks: {
    step: number;
    title: string;
    description: string;
  }[];
  honestExpectations: string;
  seoSections?: ServiceSection[];
  relatedServices: {
    slug: string;
    title: string;
  }[];
  relatedBlogSlug: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'seo',
    slug: 'seo',
    number: '01',
    title: 'SEO',
    shortDescription: 'Help the right people find your business on Google and Maps.',
    heroSummary: 'Whistlenaut’s flagship search engine optimization service covers local discovery, content structure, technical crawlability, and manual audits to help interested searchers find you naturally.',
    whatItIs: 'Search engine optimization (SEO) is the steady, methodical craft of helping search engines understand your website and connect it with people actively searching for what you provide. Rather than interrupting users with unwanted ads, organic search positions your business directly in front of existing demand. Whistlenaut approaches SEO from the foundation up: diagnosing crawl roadblocks, clarifying page content, building clean technical signals, and establishing durable visibility.',
    whoItsFor: [
      'Independent businesses and service providers wanting to be discovered by local customers in their area.',
      'Startups and growing brands seeking sustainable traffic without paying for every single click.',
      'E-commerce stores needing well-organized categories and discoverable product pages.',
      'Agencies and founders looking for a transparent, educational partner to handle search fundamentals.'
    ],
    whatIncluded: [
      'Full technical site crawl and diagnostic indexability review.',
      'Targeted keyword and search intent mapping for core landing pages.',
      'Title tag, meta description, and heading hierarchy restructuring.',
      'Google Search Console setup, XML sitemap verification, and error remediation.',
      'Local search visibility optimization and profile alignment.',
      'Clear, plain-language monthly review showing indexing progress and query impressions.'
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Audit',
        description: 'Whistlenaut conducts a deep diagnostic review of how search crawlers read your pages, uncovering technical errors, broken pathways, and missed keyword opportunities.'
      },
      {
        step: 2,
        title: 'Plan',
        description: 'We build an orderly roadmap prioritizing high-impact foundational fixes first, clearly explaining the rationale behind each action item in plain words.'
      },
      {
        step: 3,
        title: 'Fix',
        description: 'We refine titles, restructure headings, enhance page copy, fix internal linking, and ensure search engines receive clean, unambiguous indexation signals.'
      },
      {
        step: 4,
        title: 'Track',
        description: 'We monitor Google Search Console metrics over time, watching crawl trends, organic impressions, and search clicks, sharing honest observations without hype.'
      }
    ],
    honestExpectations: 'Search engine algorithms evaluate hundreds of factors, and competitors continuously update their sites. No ethical practitioner can ever guarantee a specific ranking position or an exact timeline. Meaningful organic improvements typically require several months of consistent work. Whistlenaut never promises overnight success, focusing instead on honest, durable, and measurable progress.',
    seoSections: [
      {
        title: 'Local SEO',
        description: 'Local SEO helps people near your physical location or service area discover your business when searching for nearby providers. Whistlenaut aligns your business details, categories, and landing page signals so search engines connect you with your community.',
        keyPoints: [
          'Consistent business profile information across authoritative directories',
          'Locally focused service landing pages with clear service area descriptions',
          'Guidance on gathering authentic client feedback following search guidelines'
        ]
      },
      {
        title: 'On-page and Content SEO',
        description: 'On-page SEO ensures that every page clearly communicates its primary topic to both human readers and search engine crawlers. We organize headings, refine text, and format answers so searchers find exact solutions.',
        keyPoints: [
          'Descriptive title tags and meta descriptions formatted for search results',
          'Logical heading hierarchy (H1, H2, H3) that guides readers through your answers',
          'Natural keyword integration that avoids artificial keyword stuffing'
        ]
      },
      {
        title: 'Technical SEO',
        description: 'Technical SEO deals with the infrastructure beneath your pages: crawlability, speed, sitemaps, and mobile responsiveness. If search engines struggle to crawl your website, even brilliant content remains unseen.',
        keyPoints: [
          'Clean robots.txt directives and accurate XML sitemap submissions',
          'Elimination of 404 errors, redirect loops, and canonical duplication issues',
          'Core Web Vitals evaluation and asset streamlining for fast page loads'
        ]
      },
      {
        title: 'Link Building',
        description: 'Backlinks are references from other websites pointing to yours, acting as digital votes of credibility. Whistlenaut pursues natural, ethical link-building through useful resources and genuine outreach, never purchasing low-quality link packages.',
        keyPoints: [
          'Creation of informative reference guides that people naturally want to share',
          'Outreach to industry directories, associations, and relevant partners',
          'Audit of existing backlink profiles to identify and resolve spam risks'
        ]
      },
      {
        title: 'E-commerce SEO',
        description: 'E-commerce search optimization helps shoppers discover your catalog when searching for specific products. We structure product categories, optimize descriptions, and implement schema markup for rich search results.',
        keyPoints: [
          'Structured category hierarchies that prevent crawl bloat and duplicate content',
          'Clear, persuasive product page copy answering buying questions',
          'Product schema markup providing search engines with pricing and availability cues'
        ]
      },
      {
        title: 'SEO Audits',
        description: 'A comprehensive SEO audit is the essential first step before implementing any strategy. Whistlenaut manually inspects your entire web presence and delivers an actionable, prioritized PDF report highlighting exact fixes.',
        keyPoints: [
          'Holistic evaluation across technical health, content, and search presence',
          'Prioritized list of fixes ranked by estimated effort and expected impact',
          'Written in plain, accessible language with zero confusing industry jargon'
        ]
      }
    ],
    relatedServices: [
      { slug: 'paid-ads', title: 'Paid Ads' },
      { slug: 'social-media-marketing', title: 'Social Media Marketing' }
    ],
    relatedBlogSlug: 'how-google-ranks-a-website'
  },
  {
    id: 'paid-ads',
    slug: 'paid-ads',
    number: '02',
    title: 'Paid Ads',
    shortDescription: 'Google and Meta campaigns planned around your budget.',
    heroSummary: 'Whistlenaut plans, configures, and manages targeted Google and Meta advertising campaigns designed around your budget, with precise audience research and transparent tracking.',
    whatItIs: 'Paid advertising allows your business to appear immediately before specific audiences based on what they search for on Google or their professional interests on Meta platforms (Facebook and Instagram). When planned thoughtfully, paid ads complement organic SEO by providing immediate visibility while search rankings compound. Whistlenaut manages campaigns prudently, focusing on tightly targeted keywords, clear ad copy, and transparent reporting so every dollar has an identifiable purpose.',
    whoItsFor: [
      'Businesses launching a new service that needs immediate visibility while SEO builds momentum.',
      'Companies with a defined ad budget that want professional setup and ongoing management.',
      'Founders who previously ran ads with disappointing results or confusing dashboards.',
      'Service providers wanting targeted local exposure to capture high-intent searchers.'
    ],
    whatIncluded: [
      'Detailed keyword and audience targeting research tailored to your budget constraints.',
      'Compelling ad copy writing and creative variation testing for maximum clarity.',
      'Conversion tracking configuration in Google Analytics to measure real inquiry actions.',
      'Negative keyword management to prevent wasteful spending on irrelevant search queries.',
      'Monthly performance reviews explaining spend, clicks, inquiries, and future recommendations.'
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Audit',
        description: 'We review past advertising accounts, landing page conversion health, and competitor ad strategies to establish a realistic baseline for your budget.'
      },
      {
        step: 2,
        title: 'Plan',
        description: 'We structure targeted campaigns with tightly focused ad groups, negative keyword lists, and dedicated landing page destinations.'
      },
      {
        step: 3,
        title: 'Fix',
        description: 'We write clear ad headlines, configure conversion tracking parameters, establish bidding guardrails, and launch campaigns smoothly.'
      },
      {
        step: 4,
        title: 'Track',
        description: 'We evaluate search term reports weekly, pausing non-performing queries, adjusting bids, and sharing honest monthly breakdowns of spend and outcomes.'
      }
    ],
    honestExpectations: 'Digital advertising is an active testing environment. Platform ad costs fluctuate based on competition, auction dynamics, and seasonal trends. Whistlenaut never promises guaranteed returns on ad spend (ROAS), fixed cost-per-click numbers, or guaranteed sales. We commit to disciplined budget management, transparent reporting, and relentless reduction of wasteful ad spend.',
    relatedServices: [
      { slug: 'seo', title: 'SEO' },
      { slug: 'social-media-marketing', title: 'Social Media Marketing' }
    ],
    relatedBlogSlug: 'how-google-ranks-a-website'
  },
  {
    id: 'social-media-marketing',
    slug: 'social-media-marketing',
    number: '03',
    title: 'Social Media Marketing',
    shortDescription: 'Consistent, thoughtful posting that builds an audience.',
    heroSummary: 'Whistlenaut shapes realistic social media schedules, writes engaging post copy, and provides clear visual direction to help your business stay consistently visible without overwhelm.',
    whatItIs: 'Social media marketing is the practice of maintaining an active, thoughtful presence on relevant social platforms where your prospective clients spend their time. For small businesses, social media should not mean burning out trying to produce endless viral videos. Instead, Whistlenaut focuses on calm consistency: sharing useful insights, highlighting customer work, answering common questions, and reinforcing your brand identity with clear, dependable messaging.',
    whoItsFor: [
      'Busy business owners who struggle to post regularly due to day-to-day operational demands.',
      'B2B providers and professional services wanting a polished, credible presence on LinkedIn.',
      'Consumer brands and local studios looking to stay connected with their existing community.',
      'Companies wanting an organized publishing routine instead of sporadic, hurried updates.'
    ],
    whatIncluded: [
      'Platform evaluation focusing your efforts only where your target clients actually engage.',
      'Monthly content calendar planning themes, discussion topics, and publication dates.',
      'Engaging, conversational post copy written in your brand voice with clear takeaways.',
      'Visual layout guidance ensuring your graphics and images present a unified appearance.',
      'Community interaction suggestions to cultivate authentic conversations with followers.'
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Audit',
        description: 'We review your current social profiles, past engagement rates, and competitors to determine which platforms and topics deserve your time.'
      },
      {
        step: 2,
        title: 'Plan',
        description: 'We design a sustainable monthly schedule with recurring content themes, ensuring you never have to scramble wondering what to post next.'
      },
      {
        step: 3,
        title: 'Fix',
        description: 'We write clear, informative post drafts, refine profile bios, and coordinate publication schedules for predictable, timely delivery.'
      },
      {
        step: 4,
        title: 'Track',
        description: 'We review monthly reach, profile visits, and engagement patterns to identify which discussion topics resonated most with your audience.'
      }
    ],
    honestExpectations: 'Social media algorithms shift frequently, and organic reach varies widely across platforms. Genuine audience growth requires patience and sustained effort over many months. We do not use automated follower bots, follow-unfollow schemes, or fabricated engagement pods. We build credible, authentic presence that reflects your true business values.',
    relatedServices: [
      { slug: 'paid-ads', title: 'Paid Ads' },
      { slug: 'email-marketing', title: 'Email Marketing' }
    ],
    relatedBlogSlug: 'local-seo-checklist'
  },
  {
    id: 'email-marketing',
    slug: 'email-marketing',
    number: '04',
    title: 'Email Marketing',
    shortDescription: 'Simple emails that keep customers and leads in touch.',
    heroSummary: 'Whistlenaut designs simple, dependable email campaigns, from automated welcome sequences to valuable newsletters, that keep your business connected with interested subscribers.',
    whatItIs: 'Email marketing provides a direct line of communication with people who have explicitly asked to hear from your business. Unlike third-party social media algorithms that control who sees your updates, your subscriber list is an asset you own completely. Whistlenaut builds calm, respectful email communications that deliver genuine value: sharing educational guides, announcing service updates, and reminding past clients of how you can assist them.',
    whoItsFor: [
      'Service businesses wanting to stay top-of-mind with past clients for repeat inquiries.',
      'Companies with a list of contacts that has remained inactive or neglected for months.',
      'Startups and agencies looking for an automated welcome sequence for new inquiries.',
      'Brands wanting to share educational newsletters without sounding spammy or aggressive.'
    ],
    whatIncluded: [
      'Email platform review, template styling, and list organization.',
      'Automated welcome and onboarding sequence introducing your philosophy and services.',
      'Regular newsletter creation delivering helpful tips, industry news, and brand updates.',
      'Subject line crafting and layout optimization for reliable inbox deliverability.',
      'List hygiene guidance to remove inactive contacts and maintain strong sender reputation.'
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Audit',
        description: 'We evaluate your current subscriber list, sender reputation, past campaign open rates, and existing email signup touchpoints across your website.'
      },
      {
        step: 2,
        title: 'Plan',
        description: 'We outline an email cadence that respects your audience’s inbox, drafting automated sequences for new subscribers and regular newsletter themes.'
      },
      {
        step: 3,
        title: 'Fix',
        description: 'We write conversational, clean email copy, configure email templates for mobile devices, and test links and formatting across common email clients.'
      },
      {
        step: 4,
        title: 'Track',
        description: 'We monitor deliverability, open rates, and link clicks, analyzing which subject lines and topics generate the most meaningful reader interest.'
      }
    ],
    honestExpectations: 'Effective email marketing depends on consent, trust, and subscriber quality, not massive purchased lists. We never purchase or scrape email addresses, as doing so damages sender reputation and violates privacy standards. Success is measured by consistent engagement, warm replies, and long-term client retention rather than spamming hundreds of cold contacts.',
    relatedServices: [
      { slug: 'content-marketing', title: 'Content Marketing' },
      { slug: 'seo', title: 'SEO' }
    ],
    relatedBlogSlug: 'seo-myths-and-fixes'
  },
  {
    id: 'content-marketing',
    slug: 'content-marketing',
    number: '05',
    title: 'Content Marketing',
    shortDescription: 'Useful pages, articles and guides that earn trust and traffic.',
    heroSummary: 'Whistlenaut creates helpful blog articles, website copy, and educational guides that answer customer questions, build authority, and support your long-term organic search rankings.',
    whatItIs: 'Content marketing is the deliberate creation and sharing of educational, relevant information that solves genuine problems for your target audience. Rather than broadcasting repetitive sales pitches, thoughtful content positions your business as a knowledgeable, trustworthy resource. When potential clients search for solutions to their challenges, your articles provide clear answers, introducing your services naturally at the moment of intent.',
    whoItsFor: [
      'Businesses wanting to educate their buyers rather than relying on aggressive direct pitches.',
      'Founders looking to establish industry credibility through helpful guides and articles.',
      'Websites that need fresh, topical content to earn search rankings for informative queries.',
      'Brands with existing websites whose written copy feels outdated, thin, or unclear.'
    ],
    whatIncluded: [
      'Audience question research identifying what your prospective customers actually search for.',
      'Content calendar outlining topics, publication schedules, and target search phrases.',
      'Well-researched, clearly written articles and website copy tailored to your brand voice.',
      'Internal linking strategy connecting blog posts directly to relevant service pages.',
      'Review and revitalization of older, underperforming articles to recover visibility.'
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Audit',
        description: 'We examine your existing site content, identifying top-performing pages, outdated copy, and critical subject areas your website currently overlooks.'
      },
      {
        step: 2,
        title: 'Plan',
        description: 'We construct a practical editorial plan focused on questions your customers frequently ask, organizing topics by relevance and search opportunity.'
      },
      {
        step: 3,
        title: 'Fix',
        description: 'Whistlenaut drafts plain-language articles, structures informative headers, and writes clear explanations that make complex subjects easy to grasp.'
      },
      {
        step: 4,
        title: 'Track',
        description: 'We monitor page views, search queries driving readers to each article, and user engagement metrics to refine subsequent publication topics.'
      }
    ],
    honestExpectations: 'Content marketing is a compounding investment rather than an immediate traffic tap. A single blog post rarely transforms a business overnight. Consistent, quality writing builds domain authority over six to twelve months as search engines recognize your depth of knowledge. We focus on clarity, accuracy, and reader utility rather than vanity publishing volume.',
    relatedServices: [
      { slug: 'seo', title: 'SEO' },
      { slug: 'email-marketing', title: 'Email Marketing' }
    ],
    relatedBlogSlug: 'seo-myths-and-fixes'
  }
];
