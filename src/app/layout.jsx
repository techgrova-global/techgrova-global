export const metadata = {
  title: 'Techgrova Global | Software Development & Dedicated Tech Teams',
  description:
    'Techgrova Global is a software engineering partner providing skilled teams for custom software, cloud, and AI solutions.',
  icons: {
    icon: '/assets/dev-img/techgrova-logo.png',
    shortcut: '/assets/dev-img/techgrova-logo.png',
    apple: '/assets/dev-img/techgrova-logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        {/* Global Base Stylesheets */}
        <link rel="stylesheet" href="/css/form-county.css" precedence="default" />
        <link rel="stylesheet" href="/css/glide.core.css" precedence="default" />
        <link rel="stylesheet" href="/css/menu-v9.css" precedence="default" />
        <link rel="stylesheet" href="/css/nice-select2.css" precedence="default" />
        <link rel="stylesheet" href="/css/footer.css" precedence="default" />
        <link rel="stylesheet" href="/css/dev-style.css" precedence="default" />
      </head>
      <body className="home">{children}</body>
    </html>
  );
}
