import { notFound } from 'next/navigation';
import PageRenderer from '@/components/PageRenderer';
import { resolveDynamicRoute } from '@/lib/pageResolver';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pathname = '/' + (Array.isArray(slug) ? slug.join('/') : slug || '');
  const resolved = resolveDynamicRoute(pathname);

  if (!resolved) {
    return {
      title: 'Page Not Found | Techgrova Global',
      description: 'The requested page was not found. Please contact us for help.',
    };
  }

  return {
    title: resolved.pageData.title || 'Techgrova Global',
    description:
      resolved.pageData.metaDescription ||
      resolved.pageData.description ||
      'Techgrova Global is a software engineering partner providing skilled teams for custom software, cloud, and AI solutions.',
  };
}

export default async function DynamicSlugPage({ params }) {
  const { slug } = await params;
  const pathname = '/' + (Array.isArray(slug) ? slug.join('/') : slug || '');
  const resolved = resolveDynamicRoute(pathname);

  if (!resolved) {
    notFound();
  }

  return <PageRenderer resolved={resolved} />;
}
