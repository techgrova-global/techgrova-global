import PageRenderer from '@/components/PageRenderer';
import { resolveStaticPage } from '@/lib/pageResolver';

export function generateMetadata() {
  const resolved = resolveStaticPage('/', 'index');
  return {
    title: resolved?.pageData?.title || 'Techgrova Global | Software Development & Dedicated Tech Teams',
    description:
      resolved?.pageData?.metaDescription ||
      resolved?.pageData?.description ||
      'Techgrova Global builds custom software, cloud systems, and AI tools with skilled teams that help your business grow.',
  };
}

export default function HomePage() {
  const resolved = resolveStaticPage('/', 'index');
  return <PageRenderer resolved={resolved} />;
}
