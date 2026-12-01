import pagesData from '../../data/pagesData';
import siteData from '../../data/siteData';
import faqsData from '../../data/faqs';

export const corePages = {
  '/': {
    slug: '/',
    title: 'Techgrova Global | Reliable Software Development & Dedicated Teams',
    template: 'index',
    badge: 'Software Engineering',
    heading: 'Dedicated Software Teams That Build Fast and Deliver On Time',
    subheading: 'Smart AI Tools. Skilled Human Engineers.',
    tagline: 'Smart AI Tools. Skilled Human Engineers.',
    description: 'We work with founders, product teams, and growing companies to plan, build, and scale reliable software. From first-version startup products to large cloud systems, we write clean code and ship on schedule.',
    ctaText: 'Talk to Our Team',
    ctaLink: '/contact',
    breadcrumbs: 'Home',
    status: 'published',
  },
  '/about': {
    slug: '/about',
    title: 'About Techgrova Global | Our Story, Values & Team',
    template: 'about',
    badge: 'About Us',
    heading: 'Building Reliable Software With Clear Ownership',
    subheading: 'Simple Process. Honest Updates. Real Results.',
    tagline: 'Simple Process. Honest Updates. Real Results.',
    description: 'Techgrova Global builds custom software, upgrades old systems, and sets up AI tools for businesses around the world. With over 700 full-time engineers, we turn complex ideas into working products people love to use.',
    ctaText: 'Meet Our Leaders',
    ctaLink: '/contact',
    breadcrumbs: 'About Us',
    status: 'published',
  },
  '/services': {
    slug: '/services',
    title: 'Custom Software Development Services | Techgrova Global',
    template: 'services',
    badge: 'Custom Software',
    heading: 'Custom Software Development Services',
    subheading: 'Software Built Around How Your Business Works',
    tagline: 'Software Built Around How Your Business Works',
    description: 'Custom software helps your team work faster, cut down on manual tasks, and keep daily work organized. We build reliable web, mobile, and cloud apps designed to grow with your business.',
    ctaText: 'Get Your Project Plan',
    ctaLink: '/contact',
    breadcrumbs: 'Services',
    highlights: [
      'Fast AI tools checked by senior engineers',
      'Clear plans and steady weekly progress',
      'Software built for your exact daily workflow',
      'Easy connections with your current tools',
    ],
    status: 'published',
  },
  '/solutions': {
    slug: '/solutions',
    title: 'AI Services & Smart Business Solutions | Techgrova Global',
    template: 'solutions',
    badge: 'AI & Cloud Solutions',
    heading: 'Artificial Intelligence Services & Solutions',
    subheading: 'Practical AI Built for Speed, Safety, and Real Savings',
    tagline: 'Practical AI Built for Speed, Safety, and Real Savings',
    description: 'AI helps businesses automate repetitive work, understand large amounts of data, and add smart features to their apps. We design, build, and launch AI tools that work reliably every day.',
    ctaText: 'Get a Free AI Chat',
    ctaLink: '/contact',
    breadcrumbs: 'Solutions',
    highlights: [
      'AI speed guided by experienced engineers',
      'Safe, tested AI ready for daily business use',
      'Smooth connection with your current software',
      '100% private and protected by NDA',
    ],
    status: 'published',
  },
  '/hire': {
    slug: '/hire',
    title: 'Hire Dedicated Software Developers | Techgrova Global',
    template: 'hire',
    badge: 'Dedicated Teams',
    heading: 'Hire Dedicated Software Developers & Teams',
    subheading: 'Grow Your Engineering Team Within 2 Weeks',
    tagline: 'Pre-Tested Senior Developers Ready to Join Your Team',
    description: 'Hire skilled, pre-tested software developers who join your daily calls, follow your coding rules, and help you finish your product roadmap faster.',
    ctaText: 'Hire Developers Now',
    ctaLink: '/contact',
    breadcrumbs: 'Hire Developers',
    highlights: [
      'Clear daily timesheets and progress tracking',
      'Developers using modern AI tools with human review',
      'Full ownership of your code and strict NDA protection',
      'Simple, flexible contracts with clear pricing',
      '7-day risk-free trial with zero hiring hassle',
    ],
    status: 'published',
  },
  '/case-studies': {
    slug: '/case-studies',
    title: 'Client Case Studies & Success Stories | Techgrova Global',
    template: 'case-studies',
    badge: 'Proven Results',
    heading: "We don't just write code. We deliver real results.",
    subheading: 'Clear Numbers. Smooth Launches. Built to Grow.',
    tagline: 'Real Results Across 4,500+ Projects',
    description: 'See how Techgrova Global helps growing startups and established companies build better software and launch faster without the stress.',
    ctaText: 'See Client Stories',
    ctaLink: '/contact',
    breadcrumbs: 'Case Studies',
    status: 'published',
  },
  '/contact': {
    slug: '/contact',
    title: "Contact Us | Techgrova Global — Let's Talk About Your Project",
    template: 'contact',
    badge: 'Get In Touch',
    heading: 'Your software team is just one message away.',
    subheading: 'A real person reads every message and replies within 8 business hours.',
    tagline: 'A real person reads every message and replies within 8 business hours.',
    description: 'Reach out to Techgrova Global to share what you want to build and see how our team can help you grow.',
    ctaText: 'Send Your Project Details',
    ctaLink: '/contact',
    breadcrumbs: 'Contact',
    status: 'published',
  },
  '/privacy-policy': {
    slug: '/privacy-policy',
    title: 'Privacy Policy | Techgrova Global',
    template: 'privacy-policy',
    badge: 'Privacy & Safety',
    heading: 'Privacy Policy & Data Protection',
    subheading: 'GDPR, CCPA & ISO 27001 Standards',
    tagline: 'How we protect your personal info, ideas, and project data.',
    description: 'Techgrova Global follows global privacy laws including GDPR and CCPA, and keeps ISO/IEC 27001 security standards.',
    breadcrumbs: 'Privacy Policy',
    status: 'published',
  },
  '/terms': {
    slug: '/terms',
    title: 'Terms of Service | Techgrova Global',
    template: 'terms',
    badge: 'Terms & Rules',
    heading: 'Terms of Service',
    subheading: 'Simple rules for using our site and services',
    tagline: 'Terms that explain how we work with you.',
    description: 'These Terms of Service cover how you use the Techgrova Global website and our software development services.',
    breadcrumbs: 'Terms of Service',
    status: 'published',
  },
};

export function buildFallbackPageData(slug, template) {
  const segments = slug.split('/').filter(Boolean);
  const last = segments[segments.length - 1] || 'services';
  const ACRONYMS = new Set(['ai', 'ml', 'nlp', 'mcp', 'ar', 'vr', 'iot', 'api', 'crm', 'erp', 'qa', 'hr', 'bfsi', 'cicd', 'mvp', 'saas', 'aws', 'gcp', 'php', 'ios', 'sap', 'mern', 'mean']);
  const formatSegment = (seg) =>
    seg
      .split('-')
      .map((w) => (ACRONYMS.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');

  const readable = formatSegment(last);
  const parentReadable = segments.length > 1 ? formatSegment(segments[0]) : '';
  const heading =
    readable.toLowerCase().includes('hire') || template !== 'hire'
      ? readable
      : `Hire Dedicated ${readable} Developers`;

  const badge = parentReadable || (template === 'hire' ? 'Dedicated Teams' : template === 'solutions' ? 'Solutions' : 'Engineering Services');
  const ctaText = template === 'hire' ? 'Hire Developers Now' : 'Get Your Project Plan';

  return {
    slug,
    title: `${heading} | ${siteData.brandName || 'Techgrova Global'}`,
    metaDescription: `Explore ${heading} at Techgrova Global. Senior engineering teams, clear delivery, and full IP ownership.`,
    template,
    badge,
    heading,
    subheading: 'Built Around Your Business Goals With Senior Engineers',
    tagline: 'Built Around Your Business Goals With Senior Engineers',
    description: `Techgrova Global helps growing companies and enterprises deliver ${readable} with senior engineers, modern AI-assisted workflows, and transparent weekly progress.`,
    breadcrumbs: readable,
    ctaText,
    ctaLink: '/contact',
    highlights: [
      'Senior engineers with 5+ years of real-world product experience',
      'Fast kickoff with clear milestones and weekly demos',
      'Clean, well-tested code with full IP ownership and NDA protection',
      'Flexible team scaling tailored to your roadmap',
    ],
    status: 'published',
  };
}

export function normalizePageData(pageDoc) {
  return {
    ...pageDoc,
    title: pageDoc.title || 'Techgrova Global',
    metaDescription: pageDoc.metaDescription || '',
    badge: pageDoc.badge || '',
    heading: pageDoc.heading || '',
    heroHeading: pageDoc.heading || '',
    subheading: pageDoc.subheading || pageDoc.tagline || '',
    tagline: pageDoc.tagline || pageDoc.subheading || '',
    heroTagline: pageDoc.tagline || pageDoc.subheading || '',
    description: pageDoc.description || '',
    heroDescription: pageDoc.description || '',
    breadcrumbs: pageDoc.breadcrumbs || '',
    ctaText: pageDoc.ctaText || '',
    heroCtaText: pageDoc.ctaText || '',
    ctaLink: pageDoc.ctaLink || '/contact',
    heroCtaLink: pageDoc.ctaLink || '/contact',
    highlights: Array.isArray(pageDoc.highlights) ? pageDoc.highlights : [],
    overviewHeading: pageDoc.overviewHeading || '',
    overviewSubheading: pageDoc.overviewSubheading || '',
    bodyContent: pageDoc.bodyContent || '',
    featuresHeading: pageDoc.featuresHeading || '',
    featuresSubheading: pageDoc.featuresSubheading || '',
    features: Array.isArray(pageDoc.features) ? pageDoc.features : [],
    statsHeading: pageDoc.statsHeading || '',
    stats: Array.isArray(pageDoc.stats) ? pageDoc.stats : [],
    processHeading: pageDoc.processHeading || '',
    processSubheading: pageDoc.processSubheading || '',
    processSteps: Array.isArray(pageDoc.processSteps) ? pageDoc.processSteps : [],
    faqsHeading: pageDoc.faqsHeading || '',
    faqItems: Array.isArray(pageDoc.faqItems) ? pageDoc.faqItems : [],
    ctaHeading: pageDoc.ctaHeading || '',
    ctaSubheading: pageDoc.ctaSubheading || '',
    ctaButtonText: pageDoc.ctaButtonText || '',
    ctaButtonLink: pageDoc.ctaButtonLink || '',
    customHtml: pageDoc.customHtml || '',
  };
}

export function resolveStaticPage(slugInput, defaultTemplate = 'services', { allowFallback = false } = {}) {
  const cleanSlug = slugInput.startsWith('/') ? slugInput : `/${slugInput}`;
  const trimmed = cleanSlug.length > 1 && cleanSlug.endsWith('/') ? cleanSlug.slice(0, -1) : cleanSlug;

  let pageDoc =
    corePages[cleanSlug] ||
    corePages[trimmed] ||
    (pagesData[cleanSlug] ? { ...pagesData[cleanSlug], slug: cleanSlug, template: defaultTemplate, status: 'published' } : null) ||
    (pagesData[trimmed] ? { ...pagesData[trimmed], slug: trimmed, template: defaultTemplate, status: 'published' } : null);

  if (!pageDoc && allowFallback) {
    pageDoc = buildFallbackPageData(trimmed || cleanSlug, defaultTemplate);
  }

  if (!pageDoc) {
    return null;
  }

  const pageData = normalizePageData(pageDoc);
  const finalTemplate =
    pageDoc.template && pageDoc.template !== 'custom'
      ? pageDoc.template
      : pageDoc.template === 'custom'
      ? 'custom'
      : defaultTemplate;

  return {
    template: finalTemplate,
    pageData,
    cmsPage: pageDoc,
    cmsSections: [],
    site: siteData,
    faqs: faqsData.filter((f) => f.active !== false),
    currentPath: cleanSlug,
  };
}

const SERVICE_EXACT_SLUGS = new Set([
  '/custom-software-development-services-company',
  '/software-development-services-company',
  '/enterprise-software-development-services',
  '/web-application-development',
  '/mobile-application-development',
  '/cross-platform-app-development-services',
  '/api-development-services',
  '/mvp-app-development-company',
  '/outsource-software-product-development-services',
  '/product-ui-ux-design',
  '/data-engineering',
  '/cloud-services',
  '/salesforce',
  '/modernization-services',
  '/digital-transformation-services',
  '/it-strategy-consulting-firms',
  '/software-quality-assurance-testing-services',
  '/supply-chain-management',
  '/crm',
  '/erp',
  '/software-outsourcing-services-company',
  '/offshore-software-development-services-company',
  '/discovery-phase-process',
  '/java-web-application-development-company',
  '/startup-consulting-services',
  '/saas-consulting-development-services',
]);

const SOLUTION_EXACT_SLUGS = new Set([
  '/application-modernization',
  '/machine-learning',
  '/chatbot-development-company',
  '/blockchain-development-company',
]);

const HIRE_EXACT_SLUGS = new Set([
  '/it-staff-augmentation-services',
  '/offshore-software-development-center-india',
]);

const ABOUT_EXACT_SLUGS = new Set(['/gdpr-compliance', '/in-media', '/partnership-program']);

export function resolveDynamicRoute(pathname) {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;

  if (clean === '/privacy') return resolveStaticPage('/privacy-policy', 'privacy-policy');
  if (clean === '/terms-of-service') return resolveStaticPage('/terms', 'terms');

  if (clean.startsWith('/industries')) {
    return resolveStaticPage(clean, 'solutions', { allowFallback: true });
  }
  if (clean.startsWith('/ai') || clean.startsWith('/solutions') || SOLUTION_EXACT_SLUGS.has(clean)) {
    return resolveStaticPage(clean, 'solutions', { allowFallback: true });
  }
  if (
    clean.startsWith('/hire-developers') ||
    clean.startsWith('/hire') ||
    clean.startsWith('/dedicated-development-teams') ||
    HIRE_EXACT_SLUGS.has(clean)
  ) {
    return resolveStaticPage(clean, 'hire', { allowFallback: true });
  }
  if (
    clean.startsWith('/data') ||
    clean.startsWith('/cloud-services') ||
    clean.startsWith('/cloud') ||
    clean.startsWith('/services') ||
    SERVICE_EXACT_SLUGS.has(clean)
  ) {
    return resolveStaticPage(clean, 'services', { allowFallback: true });
  }
  if (clean.startsWith('/about-us') || clean.startsWith('/company') || ABOUT_EXACT_SLUGS.has(clean)) {
    return resolveStaticPage('/about', 'about');
  }
  if (clean.startsWith('/case-studies')) {
    return resolveStaticPage('/case-studies', 'case-studies');
  }

  return resolveStaticPage(clean, 'services', { allowFallback: false });
}

export { siteData, faqsData };
