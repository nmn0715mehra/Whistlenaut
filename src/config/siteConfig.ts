/**
 * Whistlenaut Site Configuration
 * 
 * Central configuration file containing brand identity, navigation routes,
 * and external service placeholders. Replace placeholders when deploying.
 */

export const siteConfig = {
  // Brand details
  brandName: "Whistlenaut",
  domain: "whistlenaut.online",
  siteUrl: "https://whistlenaut.online",
  tagline: "Discovered. Remembered. Chosen.",
  descriptor: "Clear, honest digital marketing.",
  description: "Whistlenaut helps businesses get discovered, remembered and chosen with clear SEO, content, social, email and paid ads support. Get your free consultation.",

  // Contact & Social Details
  founderName: "Naman Mehra",
  email: "namanmehra1507@gmail.com",
  phone: "+91 8824201010",
  whatsappNumber: "918824201010", // digits only for wa.me
  whatsappPrefillMessage: "Hi Whistlenaut, I'd like to book a free marketing consultation.",
  linkedinUrl: "https://www.linkedin.com/in/namanmehra15",
  instagramUrl: "https://www.instagram.com/whistlenaut/?hl=en",

  // Integration Placeholders
  web3formsAccessKey: "[WEB3FORMS_ACCESS_KEY]",
  gtmId: "[GTM_ID]", // Google Tag Manager container ID, e.g. "GTM-XXXXXX"
  gscVerification: "[GSC_VERIFICATION]", // Google Search Console verification code

  // Optional tool stack on About page
  founderTools: "Screaming Frog, Google Search Console, Google Analytics 4, Ahrefs, and clean semantic code.",

  // Nav Links (Order: Home, Free Consultation, Services, Blog, About, Contact)
  navLinks: [
    { label: "Home", path: "/" },
    { label: "Free Consultation", path: "/free-seo-audit/" },
    { 
      label: "Services", 
      path: "/services/",
      subItems: [
        { 
          label: "SEO", 
          path: "/services/seo/", 
          summary: "Help the right people find your business on Google and Maps." 
        },
        { 
          label: "Paid Ads", 
          path: "/services/paid-ads/", 
          summary: "Google and Meta campaigns planned around your budget." 
        },
        { 
          label: "Social Media Marketing", 
          path: "/services/social-media-marketing/", 
          summary: "Consistent, thoughtful posting that builds an audience." 
        },
        { 
          label: "Email Marketing", 
          path: "/services/email-marketing/", 
          summary: "Simple emails that keep customers and leads in touch." 
        },
        { 
          label: "Content Marketing", 
          path: "/services/content-marketing/", 
          summary: "Useful pages, articles and guides that earn trust and traffic." 
        },
      ]
    },
    { label: "Blog", path: "/blog/" },
    { label: "About", path: "/about/" },
    { label: "Contact", path: "/contact/" },
  ],
};
