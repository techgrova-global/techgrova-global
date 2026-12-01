import PageRenderer from '@/components/PageRenderer';
import { siteData, faqsData } from '@/lib/pageResolver';

export const metadata = {
  title: 'Page Not Found | ' + (siteData.brandName || 'Techgrova Global'),
  description: 'The requested page was not found. Please contact us for help.',
};

export default function NotFound() {
  const resolved = {
    template: 'contact',
    pageData: {
      heading: 'Page Not Found',
      subheading: '404 - Page Not Found',
      description: 'This page is not published or does not exist.',
    },
    cmsPage: null,
    cmsSections: [],
    site: siteData,
    faqs: faqsData.filter((f) => f.active !== false),
    currentPath: '/404',
  };

  return <PageRenderer resolved={resolved} />;
}
