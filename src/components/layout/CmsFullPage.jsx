import CmsSections from './CmsSections';

export default function CmsFullPage({ pageData, cmsSections = [] }) {
  return (
    <>
      {pageData && (
        <>
          {/* 1. OVERVIEW & BODY NARRATIVE SECTION */}
          {((pageData.overviewHeading && pageData.overviewHeading.trim()) ||
            (pageData.bodyContent && pageData.bodyContent.trim())) && (
            <section
              className="cms-page-section cms-overview-section padding-t-100 padding-b-100"
              style={{
                background: '#0f172a',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                <div style={{ maxWidth: '960px', margin: '0 auto' }}>
                  {pageData.overviewSubheading && (
                    <div
                      style={{
                        display: 'inline-block',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#a855f7',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '12px',
                      }}
                    >
                      {pageData.overviewSubheading}
                    </div>
                  )}
                  {pageData.overviewHeading && (
                    <h2
                      style={{
                        fontSize: '34px',
                        fontWeight: 800,
                        color: '#ffffff',
                        lineHeight: 1.3,
                        marginBottom: '24px',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {pageData.overviewHeading}
                    </h2>
                  )}
                  {pageData.bodyContent && (
                    <div
                      className="cms-rich-content"
                      style={{ fontSize: '16px', lineHeight: 1.8, color: '#94a3b8' }}
                      dangerouslySetInnerHTML={{ __html: pageData.bodyContent }}
                    />
                  )}
                </div>
              </div>
            </section>
          )}

          {/* 2. FEATURES & CAPABILITIES GRID */}
          {Array.isArray(pageData.features) && pageData.features.length > 0 && (
            <section className="cms-page-section cms-features-grid padding-t-100 padding-b-100" style={{ background: '#0b1120' }}>
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 50px' }}>
                  {pageData.featuresSubheading && (
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#38bdf8',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        display: 'inline-block',
                        marginBottom: '10px',
                      }}
                    >
                      {pageData.featuresSubheading}
                    </span>
                  )}
                  <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '16px' }}>
                    {pageData.featuresHeading || 'What We Deliver'}
                  </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                  {pageData.features.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'rgba(30, 41, 59, 0.7)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '12px',
                        padding: '28px',
                        transition: 'transform 0.2s ease, border-color 0.2s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        {item.badge && (
                          <span
                            style={{
                              display: 'inline-block',
                              background: 'rgba(79, 70, 229, 0.15)',
                              color: '#818cf8',
                              border: '1px solid rgba(79, 70, 229, 0.3)',
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '3px 10px',
                              borderRadius: '9999px',
                              textTransform: 'uppercase',
                              marginBottom: '14px',
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                        <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '12px', lineHeight: 1.35 }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.65, marginBottom: '16px' }}>
                          {item.description}
                        </p>
                      </div>
                      {item.linkText && item.linkUrl && (
                        <div style={{ marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
                          <a
                            href={item.linkUrl}
                            style={{
                              color: '#38bdf8',
                              fontSize: '13px',
                              fontWeight: 600,
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                            }}
                          >
                            <span>{item.linkText}</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 3. KEY METRICS & STATS STRIP */}
          {Array.isArray(pageData.stats) && pageData.stats.length > 0 && (
            <section
              className="cms-page-section cms-stats-strip padding-t-80 padding-b-80"
              style={{
                background: 'linear-gradient(180deg, #090d16 0%, #0f172a 100%)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                {pageData.statsHeading && (
                  <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff' }}>{pageData.statsHeading}</h2>
                  </div>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', textAlign: 'center' }}>
                  {pageData.stats.map((st, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '12px',
                        padding: '24px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '40px',
                          fontWeight: 800,
                          color: '#a855f7',
                          lineHeight: 1.1,
                          marginBottom: '8px',
                          fontFamily: 'monospace, sans-serif',
                        }}
                      >
                        {st.value}
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#f1f5f9', marginBottom: '4px' }}>{st.label}</div>
                      {st.sublabel && <div style={{ fontSize: '12px', color: '#64748b' }}>{st.sublabel}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 4. DELIVERY PROCESS & ROADMAP */}
          {Array.isArray(pageData.processSteps) && pageData.processSteps.length > 0 && (
            <section className="cms-page-section cms-process-section padding-t-100 padding-b-100" style={{ background: '#080d1a' }}>
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 50px' }}>
                  {pageData.processSubheading && (
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#10b981',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        display: 'inline-block',
                        marginBottom: '10px',
                      }}
                    >
                      {pageData.processSubheading}
                    </span>
                  )}
                  <h2 style={{ fontSize: '34px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                    {pageData.processHeading || 'How We Work Together'}
                  </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                  {pageData.processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'rgba(30, 41, 59, 0.5)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '12px',
                        padding: '26px',
                        position: 'relative',
                      }}
                    >
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '8px',
                          background: 'rgba(16, 185, 129, 0.15)',
                          color: '#34d399',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          marginBottom: '16px',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                        }}
                      >
                        {step.stepNumber || '0' + (idx + 1)}
                      </div>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>{step.title}</h3>
                      <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 5. FAQS ACCORDION */}
          {Array.isArray(pageData.faqItems) && pageData.faqItems.length > 0 && (
            <section
              className="cms-page-section cms-faq-section padding-t-100 padding-b-100"
              style={{ background: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: '45px' }}>
                  <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff' }}>
                    {pageData.faqsHeading || 'Frequently Asked Questions'}
                  </h2>
                </div>

                <div className="cms-faq-list" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {pageData.faqItems.map((faq, qidx) => (
                    <details
                      key={qidx}
                      style={{
                        background: 'rgba(30, 41, 59, 0.7)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        padding: '18px 22px',
                      }}
                    >
                      <summary
                        style={{
                          fontSize: '17px',
                          fontWeight: 700,
                          color: '#ffffff',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          listStyle: 'none',
                        }}
                      >
                        <span>{faq.question}</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </summary>
                      <div
                        style={{
                          paddingTop: '14px',
                          fontSize: '15px',
                          color: '#94a3b8',
                          lineHeight: 1.7,
                          borderTop: '1px solid rgba(255,255,255,0.06)',
                          marginTop: '14px',
                        }}
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                      />
                    </details>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 6. BOTTOM CALL-TO-ACTION BANNER */}
          {(pageData.ctaHeading || pageData.ctaButtonText) && (
            <section
              className="cms-page-section cms-cta-banner padding-t-80 padding-b-80"
              style={{
                background: 'linear-gradient(135deg, rgba(79,70,229,0.2) 0%, rgba(168,85,247,0.15) 100%), #0b1120',
                borderTop: '1px solid rgba(168,85,247,0.2)',
                borderBottom: '1px solid rgba(168,85,247,0.2)',
              }}
            >
              <div
                className="container"
                style={{
                  maxWidth: '1200px',
                  margin: '0 auto',
                  padding: '0 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '30px',
                }}
              >
                <div style={{ maxWidth: '720px' }}>
                  <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '10px' }}>
                    {pageData.ctaHeading || 'Ready to Move Your Software Project Forward?'}
                  </h2>
                  {pageData.ctaSubheading && (
                    <p style={{ fontSize: '16px', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>{pageData.ctaSubheading}</p>
                  )}
                </div>
                <div>
                  <a
                    href={pageData.ctaButtonLink || '/contact'}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: '#4f46e5',
                      color: '#ffffff',
                      padding: '14px 32px',
                      borderRadius: '8px',
                      fontSize: '15px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(79,70,229,0.4)',
                      transition: 'background 0.2s ease',
                    }}
                  >
                    <span>{pageData.ctaButtonText || 'Book a Free Call'}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* 7. CUSTOM HTML / EMBEDDED CODE BLOCK */}
          {pageData.customHtml && pageData.customHtml.trim() && (
            <section className="cms-page-section cms-custom-html-wrapper" style={{ padding: '20px 0' }}>
              <div
                className="container"
                style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}
                dangerouslySetInnerHTML={{ __html: pageData.customHtml }}
              />
            </section>
          )}
        </>
      )}

      {/* 8. MODULAR CMS SECTIONS */}
      {Array.isArray(cmsSections) && cmsSections.length > 0 && <CmsSections cmsSections={cmsSections} />}
    </>
  );
}
