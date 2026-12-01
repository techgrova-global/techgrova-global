import Script from 'next/script';
import BodyClassSync from './BodyClassSync';
import Header from './Header';
import Footer from './Footer';

export default function PageShell({
  bodyClass = 'home',
  stylesheets = ['/css/index-v10.css', '/css/swiper.css'],
  scripts = [],
  site,
  currentPath = '/',
  children,
}) {
  return (
    <>
      <BodyClassSync bodyClass={bodyClass} />

      {/* Page-specific stylesheets followed by techgrova-theme.css */}
      {stylesheets.map((css) => (
        <link key={css} rel="stylesheet" href={css} precedence="page" />
      ))}
      <link rel="stylesheet" href="/css/techgrova-theme.css" precedence="theme" />

      <div className="fixed_top_icon"></div>
      <div className="scrim" id="scrim" aria-hidden="true"></div>
      <div className="drawer__ov" id="drawer-ov" aria-hidden="true"></div>

      <Header site={site} currentPath={currentPath} />

      {children}

      <Footer site={site} />

      {/* Interactive Scripts (loaded after React hydration) */}
      <Script src="/js/glider.min.js" strategy="afterInteractive" />
      <Script src="/js/glide.min.js" strategy="afterInteractive" />
      <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />
      {scripts.map((js) => (
        <Script key={js} src={js} strategy="afterInteractive" />
      ))}
      <Script src="/js/menu-v9.js" strategy="afterInteractive" />
      <Script src="/js/main.js" strategy="afterInteractive" />
    </>
  );
}
