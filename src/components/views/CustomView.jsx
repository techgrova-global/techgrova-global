import CmsFullPage from '../layout/CmsFullPage';

export default function CustomView({ pageData, cmsSections }) {
  return (
    <main style={{ background: '#0b1120', minHeight: '80vh' }}>
      <section
        className="hero-section"
        style={{
          padding: '120px 0 70px',
          background: 'linear-gradient(180deg, rgba(79,70,229,0.12) 0%, rgba(11,17,32,0) 100%)',
        }}
      >
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ maxWidth: '860px' }}>
            {pageData?.breadcrumbs && (
              <div style={{ fontSize: '13px', color: '#a855f7', marginBottom: '16px', fontWeight: 600 }}>
                <a href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>
                  Home
                </a>{' '}
                &bull; {pageData.breadcrumbs}
              </div>
            )}

            {pageData?.badge && (
              <div
                style={{
                  display: 'inline-block',
                  padding: '5px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(168,85,247,0.15)',
                  color: '#c084fc',
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '16px',
                }}
              >
                {pageData.badge}
              </div>
            )}

            <h1 style={{ fontSize: '42px', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, marginBottom: '18px' }}>
              {pageData?.heading || pageData?.title || 'Custom Software Services'}
            </h1>

            {(pageData?.subheading || pageData?.tagline) && (
              <p style={{ fontSize: '19px', color: '#cbd5e1', fontWeight: 500, marginBottom: '20px', lineHeight: 1.5 }}>
                {pageData.subheading || pageData.tagline}
              </p>
            )}

            {pageData?.description && (
              <p style={{ fontSize: '16px', color: '#94a3b8', lineHeight: 1.7, marginBottom: '30px' }}>
                {pageData.description}
              </p>
            )}

            {Array.isArray(pageData?.highlights) && pageData.highlights.length > 0 && (
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 35px 0',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '12px',
                }}
              >
                {pageData.highlights.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#e2e8f0', fontSize: '14px' }}>
                    <span style={{ color: '#10b981', fontWeight: 'bold' }}>&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div>
              <a
                href={pageData?.ctaLink || '/contact'}
                className="btn rounded"
                style={{
                  background: '#4f46e5',
                  color: '#ffffff',
                  padding: '14px 32px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                {pageData?.ctaText || 'Talk to Our Team'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CmsFullPage pageData={pageData} cmsSections={cmsSections} />
    </main>
  );
}
