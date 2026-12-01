export default function CmsSections({ cmsSections = [] }) {
  if (!Array.isArray(cmsSections) || cmsSections.length === 0) {
    return null;
  }

  return (
    <div className="cms-dynamic-sections">
      {cmsSections.map((sec, idx) => {
        if (!sec || sec.isVisible === false) return null;

        if (sec.type === 'hero') {
          return (
            <section
              key={idx}
              className="cms-section cms-hero-section"
              style={{
                padding: '70px 0',
                background: 'linear-gradient(180deg, rgba(79,70,229,0.06) 0%, rgba(15,23,42,0) 100%)',
              }}
            >
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                {sec.heading && (
                  <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', marginBottom: '14px', lineHeight: 1.25 }}>
                    {sec.heading}
                  </h2>
                )}
                {sec.subheading && (
                  <p style={{ fontSize: '18px', color: '#a855f7', fontWeight: 600, marginBottom: '16px' }}>
                    {sec.subheading}
                  </p>
                )}
                {sec.body && (
                  <div
                    style={{ fontSize: '15px', color: '#94a3b8', lineHeight: 1.7, maxWidth: '820px' }}
                    dangerouslySetInnerHTML={{ __html: sec.body }}
                  />
                )}
              </div>
            </section>
          );
        }

        if (sec.type === 'cta') {
          return (
            <section
              key={idx}
              className="cms-section cms-cta-section"
              style={{
                padding: '60px 0',
                background: '#0f172a',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div
                className="container"
                style={{
                  maxWidth: '1200px',
                  margin: '0 auto',
                  padding: '0 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '24px',
                }}
              >
                <div>
                  {sec.heading && (
                    <h3 style={{ fontSize: '26px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                      {sec.heading}
                    </h3>
                  )}
                  {sec.subheading && <p style={{ fontSize: '15px', color: '#94a3b8' }}>{sec.subheading}</p>}
                </div>
                <div>
                  <a
                    href="/contact"
                    className="btn rounded"
                    style={{
                      background: '#4f46e5',
                      color: '#ffffff',
                      padding: '12px 28px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-block',
                    }}
                  >
                    Book a Quick Call &rarr;
                  </a>
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === 'stats') {
          return (
            <section key={idx} className="cms-section cms-stats-section" style={{ padding: '50px 0', background: '#0b1120' }}>
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                {sec.heading && (
                  <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '24px', textAlign: 'center' }}>
                    {sec.heading}
                  </h3>
                )}
                {sec.body && (
                  <div
                    style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: 1.7 }}
                    dangerouslySetInnerHTML={{ __html: sec.body }}
                  />
                )}
              </div>
            </section>
          );
        }

        if (sec.type === 'features' || sec.type === 'cards') {
          return (
            <section key={idx} className="cms-section cms-features-section" style={{ padding: '70px 0' }}>
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                {sec.heading && (
                  <h3 style={{ fontSize: '30px', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
                    {sec.heading}
                  </h3>
                )}
                {sec.subheading && (
                  <p style={{ fontSize: '16px', color: '#94a3b8', marginBottom: '30px' }}>{sec.subheading}</p>
                )}
                {sec.body && (
                  <div
                    style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: 1.7 }}
                    dangerouslySetInnerHTML={{ __html: sec.body }}
                  />
                )}
              </div>
            </section>
          );
        }

        return (
          <section key={idx} className="cms-section cms-standard-section" style={{ padding: '60px 0' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
              {sec.heading && (
                <h3 style={{ fontSize: '28px', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                  {sec.heading}
                </h3>
              )}
              {sec.subheading && (
                <p style={{ fontSize: '16px', color: '#a855f7', marginBottom: '20px', fontWeight: 500 }}>
                  {sec.subheading}
                </p>
              )}
              {sec.body && (
                <div
                  style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.8 }}
                  dangerouslySetInnerHTML={{ __html: sec.body }}
                />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
