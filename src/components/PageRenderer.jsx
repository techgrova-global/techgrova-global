import PageShell from './layout/PageShell';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import SolutionsView from './views/SolutionsView';
import HireView from './views/HireView';
import CaseStudiesView from './views/CaseStudiesView';
import ContactView from './views/ContactView';
import PrivacyPolicyView from './views/PrivacyPolicyView';
import TermsView from './views/TermsView';
import CustomView from './views/CustomView';

const TEMPLATE_CONFIG = {
  index: {
    Component: HomeView,
    bodyClass: 'home',
    stylesheets: ['/css/index-v10.css', '/css/swiper.css'],
    scripts: [],
  },
  about: {
    Component: AboutView,
    bodyClass: 'wp-singular page-template-template-aboutus themeAdd',
    stylesheets: ['/css/company.css', '/css/index-v10.css', '/css/swiper.css'],
    scripts: [],
  },
  services: {
    Component: ServicesView,
    bodyClass:
      'wp-singular page-template page-template-page-templates page-template-tpl-services-v6-0 page-template-page-templatestpl-services-v6-0-php page page-id-2942 wp-theme-techgrova no-sidebar velm-enterprises',
    stylesheets: ['/css/services-v5-min.css', '/css/services-v6.css'],
    scripts: [],
  },
  solutions: {
    Component: SolutionsView,
    bodyClass:
      'wp-singular page-template page-template-page-templates page-template-tpl-services-v5-0 page-template-page-templatestpl-services-v5-0-php page page-id-3722 page-parent wp-theme-techgrova no-sidebar velm-ai-ml',
    stylesheets: ['/css/services-v5-min.css', '/css/services-v6.css'],
    scripts: [],
  },
  hire: {
    Component: HireView,
    bodyClass:
      'wp-singular page-template page-template-page-templates page-template-template-hirepage-v2 page-template-page-templatestemplate-hirepage-v2-php page page-id-8024 page-parent wp-theme-techgrova no-sidebar velm-demand-teams',
    stylesheets: [
      '/css/hire-page-v6.css',
      '/css/footer-form.css',
      '/css/use-cases.css',
      '/css/eveluations-cards.css',
      '/css/tech-stacks-v2.css',
      '/css/form-masterhead.css',
    ],
    scripts: ['/js/form-masterhead.js'],
  },
  'case-studies': {
    Component: CaseStudiesView,
    bodyClass: 'home case-studies-page',
    stylesheets: ['/css/index-listing.css'],
    scripts: [],
  },
  contact: {
    Component: ContactView,
    bodyClass: 'contact-page',
    stylesheets: ['/css/contact-v11.css'],
    scripts: ['/js/contact-v11.js'],
  },
  'privacy-policy': {
    Component: PrivacyPolicyView,
    bodyClass: 'home',
    stylesheets: ['/css/index-v10.css', '/css/swiper.css'],
    scripts: [],
  },
  terms: {
    Component: TermsView,
    bodyClass: 'home',
    stylesheets: ['/css/index-v10.css', '/css/swiper.css'],
    scripts: [],
  },
  custom: {
    Component: CustomView,
    bodyClass: 'custom-cms-page',
    stylesheets: ['/css/services-v6.css'],
    scripts: [],
  },
};

export default function PageRenderer({ resolved }) {
  const config = TEMPLATE_CONFIG[resolved.template] || TEMPLATE_CONFIG.services;
  const { Component, bodyClass, stylesheets, scripts } = config;

  return (
    <PageShell
      bodyClass={bodyClass}
      stylesheets={stylesheets}
      scripts={scripts}
      site={resolved.site}
      currentPath={resolved.currentPath}
    >
      <Component
        pageData={resolved.pageData}
        site={resolved.site}
        faqs={resolved.faqs}
        cmsSections={resolved.cmsSections}
        currentPath={resolved.currentPath}
      />
    </PageShell>
  );
}
