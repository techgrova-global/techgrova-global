/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/faq',
        destination: '/contact#faq',
        permanent: false,
      },
      {
        source: '/faqs',
        destination: '/contact#faq',
        permanent: false,
      },
      {
        source: '/cost-calculators',
        destination: '/contact',
        permanent: false,
      },
      {
        source: '/cost-calculators/:path*',
        destination: '/contact',
        permanent: false,
      },
      {
        source: '/blog',
        destination: '/case-studies',
        permanent: false,
      },
      {
        source: '/blog/:path*',
        destination: '/case-studies',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/file-uploader.php',
        destination: '/api/upload',
      },
    ];
  },
};

export default nextConfig;
