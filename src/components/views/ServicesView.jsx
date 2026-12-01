'use client';

import TechnologiesSection from '../layout/TechnologiesSection';
import CmsFullPage from '../layout/CmsFullPage';

export default function ServicesView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


    {/* Main Page Content */}
    <main>
      <section className="hero-section ">
        <div className="container">
          <div className="content-wrap">
            <div className="dis-flex justify-sb">
              <div className="left-box">
                <div className="breadcrumbs"><a href="/">Home</a> <a
                    href="/services">Services</a> {typeof pageData !== 'undefined' && pageData.breadcrumbs ? pageData.breadcrumbs : 'Custom Software Development'}</div>
                <h1><span style={{ color: 'var(--techgrova-violet-bright, #a855f7)' }}>{typeof pageData !== 'undefined' && pageData.heading ? pageData.heading : 'Custom Software Development Services'}</span></h1>
                <p><strong>{typeof pageData !== 'undefined' && pageData.tagline ? pageData.tagline : 'Software Built Around How Your Business Works'}</strong></p>
                <p>{typeof pageData !== 'undefined' && pageData.description ? pageData.description : 'Custom software helps your team work faster, cut down on manual tasks, and keep daily work organized. We build reliable web, mobile, and cloud apps designed to grow with your business.'}</p>
                <ul>
                  {Array.isArray(pageData?.highlights) && pageData.highlights.length > 0 ? (
                    pageData.highlights.map((item, idx) => <li key={idx}>{item}</li>)
                  ) : (
                    <>
                      <li>Fast AI tools checked by senior engineers</li>
                      <li>Clear plans and steady weekly progress</li>
                      <li>Software built for your exact daily workflow</li>
                      <li>Easy connections with your current tools</li>
                    </>
                  )}
                </ul>
                <div className="btn-sec margin-t-50 ">
                  <a href="/contact" className="btn rounded">
                    <span className="text-white">{typeof pageData !== 'undefined' && pageData.ctaText ? pageData.ctaText : 'Get Your Project Plan'}</span>
                  </a>
                </div>
              </div>

              <div className="right-box">
                <div className="card-box">
                  <div className="card-top">
                    <picture><img src="/assets/v6.0/images/author-01.webp" width="129" height="129" alt="Techgrova Global" />
                    </picture>
                    <p>They go above and beyond to ensure quality and satisfaction. A true partner in every sense.</p>
                    <p style={{ fontWeight: 'bold' }}>- Rebecca</p>
                  </div>
                  <div className="ratings">
                    <div className="rating">
                      <img src="/assets/v6.0/images/5-star.svg" alt="Clutch icon" />
                      <span>Rated 4.8/5 stars on <strong>G2</strong></span>
                    </div>
                    <div className="rating">
                      <img src="/assets/v6.0/images/5-star.svg" alt="Clutch icon" /><span>Rated 4.9/5 stars on
                        <strong>Clutch</strong></span>
                    </div>
                  </div>
                </div>
                <div className="se-logo-box dis-flex">
                  <div className="logo-box logo1"></div>
                  <div className="logo-box logo2"></div>
                  <div className="logo-box logo3"></div>
                  <div className="logo-box logo4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CMS Dynamic Full-Page Sections & Modular Components */}
      <CmsFullPage pageData={pageData} cmsSections={cmsSections} />

      <section className="da-section padding-t-120 padding-b-120">
        <div className="container">
          <div className="da-grid">

            {/* â•â• LEFT â•â• */}
            <div className="da-left">
              <span>{typeof pageData !== 'undefined' && pageData.overviewSubheading ? pageData.overviewSubheading : 'The Delivery Approach'}</span>
              <h2
                dangerouslySetInnerHTML={{
                  __html: pageData?.overviewHeading
                    ? pageData.overviewHeading
                    : 'Strong Software Depends on Delivery, Not Just Development',
                }}
              />
              <div className="da-failure-box">
                {pageData?.bodyContent && pageData.bodyContent.trim() ? (
                  <div
                    style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--text-color, #cbd5e1)' }}
                    dangerouslySetInnerHTML={{ __html: pageData.bodyContent }}
                  />
                ) : (
                  <>
                    <span>The Delivery Failure Pattern</span>
                    <p>Most software projects do not fail because of coding speed. Problems begin when the scope keeps
                      changing, ownership becomes unclear, integrations are slow, and releases create more maintenance than
                      progress.</p>
                  </>
                )}
              </div>

              <div className="da-accordion" role="list">
                <div className="da-acc-item" role="listitem">
                  <a href="javascript:void(0)" className="da-trigger" aria-expanded="false" aria-controls="da-b0"
                    onClick={(e) => window.daToggle?.(e.currentTarget)}>
                    <span className="da-ico">
                      <svg viewBox="0 0 16 16">
                        <circle cx="5" cy="8" r="4"></circle>
                        <line x1="9" y1="8" x2="16" y2="8"></line>
                        <line x1="14" y1="8" x2="14" y2="11"></line>
                        <line x1="16" y1="8" x2="16" y2="10.5"></line>
                      </svg>
                    </span>
                    <h3>Clear Ownership Across the Full Software Lifecycle</h3>
                    <span className="da-chev"><svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg></span>
                  </a>
                  <div className="da-body" id="da-b0">
                    <div className="da-body-inner">
                      <p>Planning, architecture, development, testing, deployment, and long-term support need to be
                        defined as responsibilities. This keeps delivery predictable and reduces production issues after
                        launch.</p>
                    </div>
                  </div>
                </div>
                <div className="da-acc-item" role="listitem">
                  <a href="javascript:void(0)" className="da-trigger" aria-expanded="false" aria-controls="da-b1"
                    onClick={(e) => window.daToggle?.(e.currentTarget)}>
                    <span className="da-ico">
                      <svg viewBox="0 0 16 16">
                        <line x1="1" y1="15" x2="15" y2="15"></line>
                        <rect x="2" y="11" width="2.5" height="4"></rect>
                        <rect x="6" y="7" width="2.5" height="8"></rect>
                        <rect x="10" y="4" width="2.5" height="11"></rect>
                        <polyline points="9,2 11,4.5 15,0.5"></polyline>
                      </svg>
                    </span>
                    <h3>Working Software Matters More Than Sprint Reports</h3>
                    <span className="da-chev"><svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg></span>
                  </a>
                  <div className="da-body" id="da-b1">
                    <div className="da-body-inner">
                      <p>Real progress comes from stable releases, usable workflows, and software that performs reliably
                        in real business environments, not just successful demos.</p>
                    </div>
                  </div>
                </div>
                <div className="da-acc-item" role="listitem">
                  <a href="javascript:void(0)" className="da-trigger" aria-expanded="false" aria-controls="da-b2"
                    onClick={(e) => window.daToggle?.(e.currentTarget)}>
                    <span className="da-ico">
                      <svg viewBox="0 0 16 16">
                        <path d="M1 8 C4 3, 12 3, 15 8 C12 13, 4 13, 1 8 Z"></path>
                        <circle cx="8" cy="8" r="2.5"></circle>
                        <line x1="2" y1="2" x2="14" y2="14"></line>
                      </svg>
                    </span>
                    <h3>Controlled Change Prevents Long-Term Rework</h3>
                    <span className="da-chev"><svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg></span>
                  </a>
                  <div className="da-body" id="da-b2">
                    <div className="da-body-inner">
                      <p>Feature updates, API integrations, cloud changes, and system architecture decisions should be
                        reviewed early so platforms stay scalable and easier to maintain.</p>
                    </div>
                  </div>
                </div>
                <div className="da-acc-item" role="listitem">
                  <a href="javascript:void(0)" className="da-trigger" aria-expanded="false" aria-controls="da-b3"
                    onClick={(e) => window.daToggle?.(e.currentTarget)}>
                    <span className="da-ico">
                      <svg viewBox="0 0 16 16">
                        <circle cx="8" cy="4" r="2.5"></circle>
                        <line x1="8" y1="6.5" x2="8" y2="11"></line>
                        <line x1="4" y1="15" x2="8" y2="11"></line>
                        <line x1="12" y1="15" x2="8" y2="11"></line>
                        <line x1="5" y1="8.5" x2="11" y2="8.5"></line>
                        <circle cx="3" cy="8.5" r="1.5"></circle>
                        <circle cx="13" cy="8.5" r="1.5"></circle>
                      </svg>
                    </span>
                    <h3>AI-Augmented. Human-Governed.</h3>
                    <span className="da-chev"><svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg></span>
                  </a>
                  <div className="da-body" id="da-b3">
                    <div className="da-body-inner">
                      <p>AI helps improve development speed and testing efficiency, while engineering decisions, release
                        quality, and delivery ownership remain with experienced teams.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* â•â• RIGHT â•â• */}
            <div className="da-right da-d1">

              <div className="da-stats-grid">
                <div className="da-stat">
                  <h3>94%</h3>
                  <h4>Production-ready delivery</h4>
                  <p> </p>
                </div>
                <div className="da-stat">
                  <h3>2.4Ã—</h3>
                  <h4>Faster release cycles</h4>
                  <p> </p>
                </div>
                <div className="da-stat">
                  <h3>48h</h3>
                  <h4>Mobile engineer matching</h4>
                  <p> </p>
                </div>
                <div className="da-stat">
                  <h3>10bd</h3>
                  <h4>Replacement SLA</h4>
                  <p>Per project Â· Q1 2026</p>
                </div>
              </div>
              <div className="da-chart-box">
                <h3>Where software projects actually fail</h3>
                <div className="da-bar-row">
                  <p>Product &amp; release execution breakdown (workflows, backend integration, testing, launch delays)
                  </p>
                  <div className="da-btrack">
                    <div className="da-bfill da-bfill-a" style={{ width: '68%' }}></div>
                  </div>
                  <span>68%</span>
                </div>
                <div className="da-bar-row">
                  <p>Requirement &amp; scope issues (unclear product direction, changing priorities)</p>
                  <div className="da-btrack">
                    <div className="da-bfill da-bfill-b" style={{ width: '21%' }}></div>
                  </div>
                  <span>21%</span>
                </div>
                <div className="da-bar-row">
                  <p>Wrong platform/architecture decisions (native vs cross-platform, scaling limitations)</p>
                  <div className="da-btrack">
                    <div className="da-bfill da-bfill-c" style={{ width: '11%' }}></div>
                  </div>
                  <span>11%</span>
                </div>
                <p>Source: Standish CHAOS Report. Our delivery system addresses the 89% that isn't "bad ideas."</p>
              </div>
              <div className="da-quote-box">
                <p>"A successful mobile app is not built by code alone. It is built through clear ownership, stable
                  releases, and disciplined delivery."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wwd-section padding-t-120 padding-b-120">
        <div className="container">
          {/* Header */}
          <div className="hdr reveal">
            <span>{typeof pageData !== 'undefined' && pageData.featuresSubheading ? pageData.featuresSubheading : 'What we deliver'}</span>
            <h2>{typeof pageData !== 'undefined' && pageData.featuresHeading ? pageData.featuresHeading : 'Specific Outcomes. Not Just Software Development.'}</h2>
            <p>{typeof pageData !== 'undefined' && pageData.description ? pageData.description : 'Our custom software development services help businesses improve operations and support long-term growth.'}</p>
          </div>

          {/* 3 Ã— 2 Card Grid */}
          <div className="card-grid" role="list">
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/services/technology-consulting" target="_blank" rel="noopener">Software Consulting</a>
                </h3>
                <p>Plan the right software strategy before development begins.</p>
                <ul>
                  <li>Business requirement analysis</li>
                  <li>Technology roadmap planning</li>
                  <li>Better ROI through smarter decisions</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/services/technology-consulting">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3>SaaS Development</h3>
                <p>Build scalable SaaS platforms designed for growth and user retention.</p>
                <ul>
                  <li>Subscription-based platforms</li>
                  <li>Multi-tenant SaaS architecture</li>
                  <li>Faster product launch cycles</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>

            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/mobile-application-development" target="_blank" rel="noopener">Mobile App Development</a>
                </h3>
                <p>Develop secure mobile applications built for real business needs.</p>
                <ul>
                  <li><a href="/cross-platform-app-development-services" target="_blank" rel="noopener">Cross-platform
                      app</a> delivery</li>
                  <li>Industry-specific mobile solutions</li>
                  <li>Performance and security focus</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/mobile-application-development">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3>Desktop App Development</h3>
                <p>Create high-performance desktop applications across major platforms.</p>
                <ul>
                  <li>Windows, Mac, and Linux support</li>
                  <li>Smooth system integration</li>
                  <li>Reliable cross-platform usage</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>

            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/web-application-development" target="_blank" rel="noopener">Web App Development</a></h3>
                <p>Build secure and scalable web applications for business operations.</p>
                <ul>
                  <li>Custom business platforms</li>
                  <li>User-friendly application design</li>
                  <li>Scalable backend architecture</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/web-application-development">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/cloud-services" target="_blank" rel="noopener">Cloud App Development</a></h3>
                <p>Use cloud platforms to improve flexibility, speed, and cost control.</p>
                <ul>
                  <li>Cloud-native application delivery</li>
                  <li>Optimized infrastructure usage</li>
                  <li>Scalable and cost-efficient systems</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/cloud-services">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/application-modernization" target="_blank" rel="noopener">Software Modernization</a></h3>
                <p>Upgrade outdated systems without disrupting operations.</p>
                <ul>
                  <li>Legacy platform modernization</li>
                  <li>Code refactoring and rebuilding</li>
                  <li>Better scalability and maintainability</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/application-modernization">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
            <div className="card reveal reveal-delay-1" role="listitem">
              <div className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2" y="3" width="16" height="13" rx="2"></rect>
                  <path d="M6 7h8M6 10h5"></path>
                </svg>
              </div>
              <div className="card-content">
                <span>Product Engineering</span>
                <h3><a href="/api-development-services" target="_blank" rel="noopener">API &amp; Software
                    Integration</a></h3>
                <p>Connect systems to improve workflows and reduce manual work.</p>
                <ul>
                  <li>Third-party API integrations</li>
                  <li>Internal system connectivity</li>
                  <li>Better process automation</li>
                </ul>

              </div>
              <div className="card__div"></div>
              <ul className="tag-list">
                <li>Full-stack</li>
                <li> SaaS</li>
                <li> Web apps</li>
                <li> APIs</li>
              </ul>
              <a href="/api-development-services">Explore service
                <svg className="arrow-icon" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
            </div>
          </div>{/* /card-grid */}

          {/* Stat Strip */}
        </div>{/* /container */}
      </section>


      <TechnologiesSection />


      <section className="lets-discuss-cta bg-blue-linear  padding-t-70 padding-b-70 ">
        <div className="container">
          <div className="dis-flex justify-sb">
            <div className="left-sec">
              <div className="head-txt">
                <h2>Move Beyond Generic Software</h2>
                <p>More than 2500 businesses trust our expertise to create custom software that meets their needs.</p>
              </div>
              <div className="btn-sec margin-t-50 "><a href="/contact" className="btn rounded"><span className="text-white">Book
                    Your Free Consultation</span></a>
              </div>
            </div>
            <div className="right-sec">
              <picture className="icon-box">
                <source type="image/webp"
                  srcSet="/assets/v4.0/images/cta-image.png" />
                <source type="image/png"
                  srcSet="/assets/v4.0/images/cta-image.png" />
                <img src="/assets/images/cta-image.png" alt="Techgrova Global" width="345" height="206" />
              </picture>
            </div>
          </div>
        </div>
      </section>

      <section id="cp-industry-v10" className="industries-section padding-t-120 padding-b-120">
        <div className="container">
          <div className="section-header">
            <div className="header-text">
              <h2>Industries We Cater to</h2>
              <p>Get what you are looking for to fulfill your software development and outsourcing needs at Techgrova Global,
                with our expertise on all in-demand technologies &amp; platforms.
              </p>
            </div>
            <div className="glider-nav">
              <button className="glider-prev" aria-label="Previous"><img src="/assets/v6.0/icons/arrow-right.svg"
                  alt="" /></button>
              <button className="glider-next" aria-label="Next"><img src="/assets/v6.0/icons/arrow-right.svg"
                  alt="" /></button>
            </div>
          </div>
          <div className="glider-contain">
            <div className="glider">
              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/healthcare.webp" alt="Healthcare" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/healthcare">Healthcare</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Smarter Care, Better Outcomes</h4>
                        <p>Innovative software solutions to improve patient care.</p>
                      </div>
                      <a href="/industries/healthcare" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/media.webp" alt="Media &amp; Entertainment" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/media-entertainment">Media &amp; Entertainment</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Improve Engagement</h4>
                        <p>Engagement-focused software to enhance content delivery.</p>
                      </div>
                      <a href="/industries/media-entertainment" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/ecom.webp" alt="Retail &amp; eCommerce" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/retail-ecommerce">Retail &amp; eCommerce</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Scalable Tech for Seamless Sales</h4>
                        <p>Scalable B2B &amp; B2C solutions for your business.</p>
                      </div>
                      <a href="/industries/retail-ecommerce" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/fintech.webp" alt="FinTech" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/fintech">FinTech</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Innovating Finance, Empowering Growth</h4>
                        <p>Next-gen software to revolutionize financial services.</p>
                      </div>
                      <a href="/industries/fintech" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v6.0/education.webp" alt="Education &amp; eLearning" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/edtech">Education &amp; eLearning</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Smart Learning</h4>
                        <p>Custom eLearning solutions to meet changing industry needs.</p>
                      </div>
                      <a href="/industries/edtech" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Missing // added */}
              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/hospitality.webp" alt="Education &amp; eLearning" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/travel">Travel &amp; Hospitality</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Seamless Travel Experiences</h4>
                        <p>Booking and personalization platforms that drive loyalty.</p>
                      </div>
                      <a href="/industries/travel" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/logistic.webp" alt="Education &amp; eLearning" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/logistics">Logistics &amp; Supply Chain</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Smarter Supply Chain Operations</h4>
                        <p>Real-time tracking and automation for efficient logistics.</p>
                      </div>
                      <a href="/industries/logistics" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/insurance.webp" alt="Education &amp; eLearning" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="/industries/insurance">Insurance</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Digital Insurance, Simplified</h4>
                        <p>Scalable systems for modern insurance operations.</p>
                      </div>
                      <a href="/industries/insurance" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="industry-item">
                <div className="industry-card">
                  <div className="card-image">
                    <img src="/assets/dev-img/industries-v10/automobile.webp" alt="Education &amp; eLearning" />
                  </div>
                  <div className="card-body">
                    <div className="title-wrap">
                      <h3><a href="javascript:void(0);">Automotive</a></h3>
                    </div>
                    <div className="hover-content">
                      <div className="inner-top">
                        <h4>Connected Mobility Solutions</h4>
                        <p>Build smart, connected, and scalable automotive systems.</p>
                      </div>
                      <a href="javascript:void(0);" className="expand-btn">Expand</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="three-column-section dev-model serv-v5 bg-light padding-t-100 padding-b-120" id="hire-model">
        <div className="container">
          <div className="top-section b-100">
            <h2>Choose From Our Engagement Models</h2>
            <p>With us, you can choose from multiple engagement models that best suit your needs</p>
          </div>
          <div className="card-row">
            <div className="card">
              <img src="/assets/dev-img/dd-01.webp" alt="Team Augmentation" width="44" height="44"
                style={{ marginTop: '-10px' }} />
              <h3>Staff Augmentation/Team Extension</h3>
              <p>Expand your team. Maintain control</p>
              <p>Add engineering capacity without changing how you deliver.</p>
              <strong>What it is:</strong>
              <ul>
                <li>Individual engineers or groups (1â€“3)</li>
                <li>Integrate into your existing team</li>
                <li>You manage priorities, we handle employment</li>
              </ul>
              <p><strong>Billing:</strong> Time &amp; Material, Retainer</p>
              <p><strong>Best for:</strong> Specific skill gaps, capacity crunches</p>
              <strong>How it works:</strong>
              <p>You interview &amp; select. Scale up/down with 30 days notice.</p>
              <a href="/contact" className="v6-btn-primary">Request Profiles</a>
            </div>

            <div className="card">
              <img src="/assets/dev-img/dd-02.webp" alt="Dedicated Team" width="44" height="44" />
              <h3>Dedicated Teams/Delivery Pods</h3>
              <p>Cross-Functional Teams That Own Delivery</p>
              <p>Dedicated teams accountable for predictable sprint outcomes.</p>
              <strong>What it is:</strong>
              <ul>
                <li>Dedicated squad (4â€“10 people)</li>
                <li>Tech Lead + Engineers + QA</li>
                <li>Shared accountability for predictable sprint delivery</li>
              </ul>
              <p><strong>Billing:</strong> Milestone-based, T&amp;M with commitments, or Fixed-Cost</p>
              <strong>Best for:</strong>
              <p>Products needing speed, cross-team coordination</p>
              <strong>How it works:</strong>
              <p>We own sprint delivery metrics. Weekly demos.</p>
              <a href="/contact" className="v6-btn-primary">Get a Pod Proposal</a>
            </div>

            <div className="card">
              <img src="/assets/dev-img/dd-03.webp" alt="Full-Cycle Outsourcing" width="44" height="44" />
              <h3>Development Centers</h3>
              <p>Your Dedicated Engineering Hub</p>
              <p>Build your secure, scalable engineering hub, operated by us, owned by you.</p>
              <strong>What it is:</strong>
              <ul>
                <li>Long-term, scaled teams (10â€“100+)</li>
                <li>Your branding, culture, processes</li>
                <li>Full infrastructure, HR, security &amp; compliance</li>
              </ul>
              <p><strong>Billing:</strong> Long-term retainer, BOT (Buildâ€“Operateâ€“Transfer)</p>
              <strong>Best for:</strong>
              <p>Enterprises needing sustained large-scale capacity, cost optimization</p>
              <strong>How it works:</strong>
              <p>Multi-year partnerships. BOT (Buildâ€“Operateâ€“Transfer) options.</p>
              <a href="javascript:void(0);" onClick={() => window.consultCTA_cb?.()} className="v6-btn-primary">Book a Consultation</a>
            </div>
          </div>
        </div>
      </section>

      <section className="lets-discuss-cta bg-blue-linear padding-t-70 padding-b-70 hide-cta ">
        <div className="container">
          <div className="dis-flex justify-sb">
            <div className="left-sec">
              <div className="head-txt">
                <h2>Custom Software Designed for Growth</h2>
                <p>We go beyond off-the-shelf to build a software tailored to your exact needs.</p>
              </div>
              <div className="btn-sec margin-t-50 "><a href="/contact" className="btn rounded"><span className="text-white">Get
                    Started</span></a>
              </div>
            </div>
            <div className="right-sec">
              <picture className="icon-box">
                <source type="image/webp"
                  srcSet="/assets/v4.0/images/cta-image.png" />
                <source type="image/png"
                  srcSet="/assets/v4.0/images/cta-image.png" />
                <img src="/assets/images/cta-image.png" alt="Techgrova Global" width="345" height="206" />
              </picture>
            </div>
          </div>
        </div>
      </section>

      <section className="client-img-section padding-t-120 padding-b-120" id="cmn-profile">
        <div className="container">
          <div className="dis-flex justify-sb items-center">
            <div className="flex-2 left-box">
              <div className="head-txt">
                <h2>Why Partner with Techgrova Global for Custom Software Development?</h2>
                <p>at Techgrova Global, we build software around your business outcomes. Our custom software development
                  services help businesses improve operational control and reduce challenges.</p>
                <p>We focus on structured execution and reliable delivery so your software continues to perform well
                  after launch.</p>
                <ul>
                  <li>Production-ready software systems</li>
                  <li>Scalable architecture for business growth</li>
                  <li>Long-term support and modernization expertise</li>
                  <li>Faster releases with structured execution</li>
                </ul>
              </div>
            </div>

            <div className="flex-2 right-box">
              <div className="client-section">
                <div className="client-row">
                  <div className="client-stack award-animate-slide-to-left hover:pause">
                    <ul>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-01.png" alt="Techgrova Global" width="76" height="29" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-02.png" alt="Techgrova Global" width="113" height="17" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-03.png" alt="Techgrova Global" width="85" height="28" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-04.png" alt="Techgrova Global" width="68" height="46" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-05.png" alt="Techgrova Global" width="91" height="40" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-06.png" alt="Techgrova Global" width="98" height="49" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-07.png" alt="Techgrova Global" width="80" height="33" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-08.png" alt="Techgrova Global" width="110" height="50" />
                        </picture>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="client-row">
                  <div className="client-stack award-animate-slide-to-right hover:pause">
                    <ul>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-09.png" alt="Techgrova Global" width="83" height="82" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-10.png" alt="Techgrova Global" width="63" height="29" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-11.png" alt="Techgrova Global" width="102" height="32" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-12.png" alt="Techgrova Global" width="92" height="53" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-13.png" alt="Techgrova Global" width="61" height="26" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-14.png" alt="Techgrova Global" width="87" height="44" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-15.png" alt="Techgrova Global" width="94" height="38" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-16.png" alt="Techgrova Global" width="93" height="50" />
                        </picture>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="client-row">
                  <div className="client-stack award-animate-slide-to-left hover:pause">
                    <ul>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-17.png" alt="Techgrova Global" width="104" height="30" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-18.png" alt="Techgrova Global" width="96" height="30" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-19.png" alt="Techgrova Global" width="50" height="50" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-20.png" alt="Techgrova Global" width="82" height="49" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-21.png" alt="Techgrova Global" width="109" height="27" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-22.png" alt="Techgrova Global" width="103" height="54" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-23.png" alt="Techgrova Global" width="94" height="50" />
                        </picture>
                      </li>
                      <li>
                        <picture>
                          <img src="/assets/v4.0/images/whyI-24.png" alt="Techgrova Global" width="100" height="33" />
                        </picture>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="award-sc">
                  <h5>Awards &amp; Certifications -</h5>
                  <div className="award-row">
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-01.svg" alt="Techgrova Global" width="111" height="70" />
                        </picture>
                      </span>
                    </div>
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-02.svg" alt="Techgrova Global" width="88" height="73" />
                        </picture>
                      </span>
                    </div>
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-03.svg" alt="Techgrova Global" width="69" height="69" />
                        </picture>
                      </span>
                    </div>
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-04.svg" alt="Techgrova Global" width="76" height="64" />
                        </picture>
                      </span>
                    </div>
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-05.svg" alt="Techgrova Global" width="116" height="48" />
                        </picture>
                      </span>
                    </div>
                    <div className="award-col">
                      <span className="aw-icon">
                        <picture>
                          <img src="/assets/v6.0/images/award-06.svg" alt="Techgrova Global" width="69" height="69" />
                        </picture>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="our-process" className="development-phase padding-t-120 padding-b-120">
        <div className="container">
          <div className="head-txt text-center">
            <h2>Software Development Process</h2>
            <p>Here is a streamlined overview of our custom software development process:</p>

          </div>
          <div className="dis-flex col-box-outer margin-t-100">
            <div className="flex-6">
              <div className="box">
                <h4>Planning</h4>
                <p>We define the websiteâ€™s purpose, target audience, and desired user experience.</p>
              </div>
            </div>
            <div className="flex-6">
              <div className="box">
                <h4>Design</h4>
                <p>Our team creates a visual structure and interactive prototype for user feedback.</p>
              </div>
            </div>
            <div className="flex-6">
              <div className="box">
                <h4>Development</h4>
                <p>Our experts build UI and server-side functionality to bring your idea to life.</p>
              </div>
            </div>
            <div className="flex-6">
              <div className="box">
                <h4>Testing</h4>
                <p>Our testing team ensures the website functions flawlessly across all devices.</p>
              </div>
            </div>
            <div className="flex-6">
              <div className="box">
                <h4>Launch</h4>
                <p>Our professionals ensure the website is launched on-time without any glitches.</p>
              </div>
            </div>
            <div className="flex-6">
              <div className="box">
                <h4>Maintenance</h4>
                <p>Lastly, our support team ensures continuous support &amp; maintenance for future improvements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="counter-column-section bg-blue-linear padding-t-70 padding-b-70" id="unlock-growth-cta">
        <div className="container">
          <div className="dis-flex justify-sb">
            <div className="left-sec">
              <div className="head-txt">
                <h2>Build Custom Software That Scales With You</h2>
                <p>We go beyond off-the-shelf to build software solutions tailored to your needs. Connect with our
                  experts to get started.</p>
              </div>
              <div className="btn-sec margin-t-50">
                <a href="/contact" className="btn rounded">
                  <span className="text-white">Book 30-min Fit Call</span>
                </a>
              </div>
            </div>
            <div className="right-sec">
              <div className="cir-sec">
                <div className="cir-box">
                  <div className="text-wrap">
                    <span className="display">675+</span>
                    <span className="paragraph">Full-time Staff</span>
                    <svg viewBox="0 0 100 100" className="animate-spin-slow wheel-sc">
                      <path id=":R8pm9la:" fill="none" d="M0,50a50,50 0 1,1 100,0a50,50 0 1,1 -100,0"></path>
                      <text className="origin-center">
                        <textPath className="fill-text" textLength="292" href="#:R8pm9la:">projects executed successfully
                        </textPath>
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="cir-box">
                  <div className="text-wrap">
                    <span className="display">20+</span>
                    <span className="paragraph">Years Experience</span>
                    <svg viewBox="0 0 100 100" className="animate-spin-slow wheel-sc">
                      <path id=":R8pm9lb:" fill="none" d="M0,50a50,50 0 1,1 100,0a50,50 0 1,1 -100,0"></path>
                      <text className="origin-center">
                        <textPath className="fill-text" textLength="292" href="#:R8pm9lb:">Years Of Experience in this field
                        </textPath>
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="cir-box">
                  <div className="text-wrap">
                    <span className="display">4500+</span>
                    <span className="paragraph">Satisfied <br />Customers</span>
                    <svg viewBox="0 0 100 100" className="animate-spin-slow wheel-sc">
                      <path id=":R8pm9lc:" fill="none" d="M0,50a50,50 0 1,1 100,0a50,50 0 1,1 -100,0"></path>
                      <text className="origin-center">
                        <textPath className="fill-text" textLength="292" href="#:R8pm9lc:">Total No. of Satisfied Customers
                        </textPath>
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="software-costing padding-t-120 padding-b-120" id="dev-cost">
        <div className="container">
          <div className="head-txt text-center">
            <h2>Cost of Custom Software Development Services</h2>
            <p>at Techgrova Global, we offer transparent pricing tailored to your software development projectsâ€™ scope,
              complexity, and requirements. Below is an approximate range of investment for various types of software
              solutions.</p>
          </div>
          <div className="dis-flex costing-outer margin-t-80">
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="normal-content">
                  <picture className="soft-img">

                    <source type="image/webp"
                      srcSet="/assets/uploads/2024/11/sd-01.png.webp" />
                    <img src="/assets/uploads/2024/11/sd-01.png.webp" alt="sd-01" width="68" height="67" />
                  </picture>
                  <h3>$30,000 - $70,000</h3>
                  <p>To develop a moderately complex mobile app with standard user features and APIs.</p>
                </div>
              </div>
            </div>
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="normal-content">
                  <picture className="soft-img">

                    <source type="image/webp"
                      srcSet="/assets/uploads/2024/11/sd-02.png.webp" />
                    <img src="/assets/uploads/2024/11/sd-02.png.webp" alt="sd-02" width="68" height="68" />
                  </picture>
                  <h3>$40,000 - $90,000</h3>
                  <p>To build a telehealth or mobile banking app with security, compliance, and chat.</p>
                </div>
              </div>
            </div>
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="normal-content">
                  <picture className="soft-img">

                    <source type="image/webp"
                      srcSet="/assets/uploads/2024/11/sd-03.png.webp" />
                    <img src="/assets/uploads/2024/11/sd-03.png.webp" alt="sd-03" width="68" height="68" />
                  </picture>
                  <h3>$60,000 - $100,000</h3>
                  <p>To build a client-facing web platform with dashboards, integrations, and analytics.</p>
                </div>
              </div>
            </div>
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="normal-content">
                  <picture className="soft-img">

                    <source type="image/webp"
                      srcSet="/assets/uploads/2024/11/sd-04.png.webp" />
                    <img src="/assets/uploads/2024/11/sd-04.png.webp" alt="sd-04" width="68" height="67" />
                  </picture>
                  <h3>$80,000 - $100,000</h3>
                  <p>To build automation solutions of medium complexity for internal ops and workflows.</p>
                </div>
              </div>
            </div>
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="normal-content">
                  <picture className="soft-img">

                    <source type="image/webp"
                      srcSet="/assets/uploads/2024/11/sd-05.png.webp" />
                    <img src="/assets/uploads/2024/11/sd-05.png.webp" alt="sd-05" width="68" height="67" />
                  </picture>
                  <h3>$100,000 - $150,000</h3>
                  <p>Large-scale automation systems with AI/ML &amp; big data for complex enterprise operations.</p>
                </div>
              </div>
            </div>
            <div className="flex-3 col-box">
              <div className="cost-card">
                <div className="hover-content bg-royal-linear" style={{ display: 'flex' }}>
                  <h3>Calculate software development cost</h3>
                  <p>Share project requirements &amp; get a cost estimation to plan project better.</p>

                  <div className="btn-sec">
                    <a href="/cost-calculators/software-development" className="btn rounded"><span
                        className="text-white">Calculate Now</span></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vc-cs padding-t-120 padding-b-120">
        <div className="container">

          {/* HEADER */}
          <div className="vc-cs__hdr">
            <div className="vc-cs__eyebrow">
              <p>Compliance &amp; Security</p>
            </div>
            <h2>Your Software, Data, and IP Stay Protected</h2>
            <p>Security is built into our custom software development services from the beginning, not added after
              development starts.</p>

          </div>

          {/* TWO-COL GRID */}
          <div className="vc-cs__grid">

            {/* â”€â”€ LEFT: ACCORDION â”€â”€ */}
            <div className="vc-cs__reveal--d1">
              <div className="vc-cs__accordion" role="list">

                {/* Item 1: IP Ownership */}
                <div className="vc-cs__acc-item" role="listitem">
                  <div className="vc-cs__acc-trigger">
                    <span className="vc-cs__acc-icon">
                      <svg viewBox="0 0 18 18">
                        <rect x="3" y="6" width="12" height="12" rx="2"></rect>
                        <path d="M6 9h6M6 12h6M6 15h4"></path>
                        <circle cx="12.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"></circle>
                      </svg>
                    </span>
                    <div className="vc-cs__acc-text">
                      <h3>100% IP Ownership; Contractual</h3>
                    </div>
                    <span className="vc-cs__acc-chevron" aria-hidden="true">
                      <svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </div>
                  <div className="vc-cs__acc-body" id="vc-cs-body-0" role="region">
                    <div className="vc-cs__acc-body-inner">
                      <div className="vc-cs__acc-content">
                        <p>Everything built belongs to you from the first commit. NDA is signed before work begins, and
                          ownership terms are clearly defined in every contract.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="vc-cs__acc-item" role="listitem">
                  <div className="vc-cs__acc-trigger">
                    <span className="vc-cs__acc-icon">
                      <svg viewBox="0 0 18 18">
                        <rect x="4" y="7" width="10" height="11" rx="2"></rect>
                        <path d="M9 7v4M7 9h4M6 15h6"></path>
                        <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none"></circle>
                      </svg>
                    </span>
                    <div className="vc-cs__acc-text">
                      <h3>Secure Development Practices</h3>
                    </div>
                    <span className="vc-cs__acc-chevron" aria-hidden="true">
                      <svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </div>
                  <div className="vc-cs__acc-body" id="vc-cs-body-1" role="region">
                    <div className="vc-cs__acc-body-inner">
                      <div className="vc-cs__acc-content">
                        <p>Repositories, cloud environments, credentials, and deployment access are managed through
                          controlled permissions and clear access ownership.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="vc-cs__acc-item" role="listitem">
                  <div className="vc-cs__acc-trigger">
                    <span className="vc-cs__acc-icon">
                      <svg viewBox="0 0 18 18">
                        <rect x="3" y="9" width="12" height="8" rx="2"></rect>
                        <path d="M6 9V7a3 3 0 016 0v2M7 13h4"></path>
                        <circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none"></circle>
                      </svg>
                    </span>
                    <div className="vc-cs__acc-text">
                      <h3>Protection Beyond Documentation</h3>
                    </div>
                    <span className="vc-cs__acc-chevron" aria-hidden="true">
                      <svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </div>
                  <div className="vc-cs__acc-body" id="vc-cs-body-2" role="region">
                    <div className="vc-cs__acc-body-inner">
                      <div className="vc-cs__acc-content">
                        <p>Security includes workflows, approvals, backups, monitoring, and structured release control,
                          not only signed documents.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="vc-cs__acc-item" role="listitem">
                  <div className="vc-cs__acc-trigger">
                    <span className="vc-cs__acc-icon">
                      <svg viewBox="0 0 18 18">
                        <rect x="4" y="7" width="10" height="11" rx="2"></rect>
                        <path d="M6 12l2 2 4-4M9 7v2"></path>
                        <circle cx="9" cy="15" r="1.2" fill="currentColor" stroke="none"></circle>
                      </svg>
                    </span>
                    <div className="vc-cs__acc-text">
                      <h3>Enterprise Compliance Readiness</h3>
                    </div>
                    <span className="vc-cs__acc-chevron" aria-hidden="true">
                      <svg viewBox="0 0 14 14">
                        <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </div>
                  <div className="vc-cs__acc-body" id="vc-cs-body-3" role="region">
                    <div className="vc-cs__acc-body-inner">
                      <div className="vc-cs__acc-content">
                        <p>For enterprise platforms and business-critical systems, delivery aligns with audit
                          expectations, security reviews, and operational compliance.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>{/* /accordion */}
              {/* Info strip */}
              <div className="vc-cs__strip">
                <p className="vc-cs__info-strip">Security scoped in the SOW Â· NDA signed before Day 1 Â· IP clause in every
                  contract Â· ZDR available</p>
              </div>
            </div>{/* /left */}

            {/* â”€â”€ RIGHT: BADGE GRID â”€â”€ */}
            <div className=" vc-cs__reveal--d2">
              <div className="vc-cs__badge-grid" role="list">
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M6 11l2 2 4-4"></path>
                    </svg>
                  </div>
                  <h4>SOC 2</h4>
                  <p>Type II readiness support</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M5 10h8M5 13h8"></path>
                    </svg>
                  </div>
                  <h4>ISO 27001</h4>
                  <p>Security-aligned delivery practices</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M5 11h8"></path>
                    </svg>
                  </div>
                  <h4>PCI-DSS</h4>
                  <p>Secure payment systems</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M9 8v6M6 11h6"></path>
                    </svg>
                  </div>
                  <h4>HIPAA</h4>
                  <p>Healthcare data compliance</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M7 11V9a2 2 0 014 0v2"></path>
                    </svg>
                  </div>
                  <h4>GDPR</h4>
                  <p>Data protection readiness</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M6 11h6"></path>
                    </svg>
                  </div>
                  <h4>FERPA</h4>
                  <p>Education compliance</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M6 10h5"></path>
                    </svg>
                  </div>
                  <h4>CMMI Level 3</h4>
                  <p>Process maturity support</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M5 13h6"></path>
                    </svg>
                  </div>
                  <h4>WCAG 2.1 </h4>
                  <p>Accessibility standards</p>
                </div>
                <div className="vc-cs__badge-card" role="listitem">
                  <div className="vc-cs__badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C3 17.5 0 14 0 10V5l7-3z" fill="none" stroke="currentColor">
                      </path>
                      <path d="M9 10h.01"></path>
                    </svg>
                  </div>
                  <h4>RBAC</h4>
                  <p>Secure access control</p>
                </div>
              </div>
            </div>{/* /right */}
          </div>{/* /grid */}
        </div>{/* /wrap */}
      </section>

      <section id="case-studies-v3" className="full-width-two-column padding-b-150"></section>

      <section id="has-ug" className="tab-scroll-section padding-t-120 padding-b-120">
        <div className="container">
          <div className="head-txt text-center">
            <h2>An Insight Into Understanding Custom Software Development</h2>
            <p>Whether youâ€™re a CTO, Product Owner, or Modernization Leader, the guide offers practical frameworks to
              help you reduce complexity, streamline decision-making, and build future-ready software systems.</p>
          </div>
          <div id="scroll-box" className="dis-flex margin-t-100 tab-contents">
            <div className="left-tabs" id="left-scroll">
              <div className="sticky-tab">
                <span className="tab-head clr-white">Guide Topics</span>
                <div className="tab-nav">
                  <a href="#ug1" className="tab-link">What Is Custom Software Development?</a><a href="#ug2"
                    className="tab-link">How to Plan a Custom Software Project?</a><a href="#ug3" className="tab-link">Reasons
                    to Choose Custom Software Development</a><a href="#ug4" className="tab-link">Build vs Buy?</a><a
                    href="#ug5" className="tab-link">Key Factors for a Successful Custom Software Development</a><a
                    href="#ug6" className="tab-link">Software for Different Business Needs</a><a href="#ug7"
                    className="tab-link">Software for Different Management Levels</a><a href="#ug8" className="tab-link">Role
                    and Benefits of AI in Software Development</a><a href="#ug9" className="tab-link">Choosing Custom
                    Software Development Solution Companies</a>
                </div>
              </div>
            </div>
            <div className="right-tabs" id="right-scroll">
              <div className="tab-content" id="ug1">
                <h3>What Is Custom Software Development?</h3>
                <p>Custom software development means building software designed specifically for your business needs.
                  Instead of using ready-made tools, businesses get software that matches their workflows, improves
                  daily operations, supports system integrations, and grows with the company over time.</p>
              </div>
              <div className="tab-content" id="ug2">
                <h3>How to Plan a Custom Software Project: Cost, Timeline &amp; Architecture Essentials</h3>
                <p><img decoding="async" className="aligncenter wp-image-18033"
                    src="/assets/uploads/2024/05/Screenshot-2024-05-17-120719.png.webp"
                    alt="Custom Software Development Services " width="925" height="505"
                    srcSet="/assets/uploads/2024/05/Screenshot-2024-05-17-120719.png.webp 809w, /assets/uploads/2024/05/Screenshot-2024-05-17-120719.png-300x164.webp 300w, /assets/uploads/2024/05/Screenshot-2024-05-17-120719.png-768x420.webp 768w"
                    sizes="(max-width: 925px) 100vw, 925px" /></p>
                <p>&nbsp;</p>
                <p>Launching a custom software project requires a clear strategy. Without a structured approach, teams
                  often experience delays, cost overruns, and technical issues. Hereâ€™s how to plan it the right way.</p>
                <p><strong>1. Define the Problem Before the Features</strong></p>
                <ul>
                  <li>Identify business goals, pain points &amp; success metrics</li>
                  <li>Avoid feature overload by focusing on outcomes, not ideas</li>
                  <li>Prioritize user journeys for <strong><a href="/mvp-app-development-company" target="_blank"
                        rel="noopener">MVP</a></strong></li>
                </ul>
                <p><strong>2. Estimate Cost &amp; Timeline Realistically</strong></p>
                <ul>
                  <li>Cost depends on complexity, integration needs, and scalability</li>
                  <li>Break work into sprints to keep budgets predictable</li>
                  <li>Expect 8-12 weeks for MVP and 3-6 months for full releases</li>
                </ul>
                <p><strong>3. Choose the Right Architecture Early</strong></p>
                <ul>
                  <li>Pick cloud-native, microservices, or monolithic based on growth plans</li>
                  <li>Consider compliance needs (SOC2, HIPAA, PCI)</li>
                  <li>Account for <strong><a href="/cloud-services/devops-consulting" target="_blank"
                        rel="noopener">DevOps</a></strong>, <strong><a href="/services/cicd-integration" target="_blank"
                        rel="noopener">CI/CD</a></strong>, automation, monitoring</li>
                </ul>
                <p><strong>4. Validate With Prototypes</strong></p>
                <ul>
                  <li>Use wireframes or clickable prototypes to avoid rework</li>
                  <li>Test with users before development begins</li>
                </ul>
                <p><strong>5. Create a Risk &amp; Dependency Plan</strong></p>
                <ul>
                  <li>Highlight integrations, legacy components, data migration challenges</li>
                  <li>Assign owners for each risk</li>
                </ul>
                <p><strong>Conclusion:</strong></p>
                <p>A well-planned software project reduces rework, improves velocity, and ensures the product meets
                  business goalsâ€”without blowing the budget.</p>
              </div>
              <div className="tab-content" id="ug3">
                <h3>Reasons to Choose Custom Software Development</h3>
                <p><img decoding="async" className="aligncenter" src="/assets/uploads/2023/10/high-angle-view-diverse-software-development-team-using-computers-writing-code-while-collaborating-project-modern-office-copy-space-3-1-1-min-7.png.webp" alt="Custom Software Development Advantages" width="858" height="414" /></p>
                <p>Custom software development offers several benefits that can positively impact businesses. Here are
                  some key advantages:</p>
                <ul>
                  <li><strong>Functionality Tailored to Your Requirements:</strong> Custom software is designed
                    specifically to meet your unique business needs, ensuring every feature and function aligns
                    perfectly with your operations.</li>
                  <li><strong>Flexibility for Evolution:</strong> Our custom solutions are adaptable, allowing you to
                    evolve the software seamlessly as your business requirements change.</li>
                  <li><strong>Short Learning Curve:</strong> With a <a href="/product-ui-ux-design" target="_blank"
                      rel="noopener"><strong>user experience (UX) and user interface (UI) designed</strong></a>
                    specifically for your team, custom software ensures a quick and easy learning process.</li>
                  <li><strong>Robust Data Security:</strong> Custom software offers advanced security measures to
                    protect your data and digital assets, ensuring they are protected against threats.</li>
                  <li><strong>Compliance with Legal Standards:</strong> We ensure that your custom software complies
                    with all relevant legal and regulatory requirements, reducing the risk of non-compliance.</li>
                  <li><strong>Seamless System Integration:</strong> Our custom solutions are designed to integrate
                    smoothly with your existing systems, enhancing functionality without disrupting your operations.
                  </li>
                  <li><strong>Full Hardware Compatibility:</strong> Custom software is developed to work perfectly with
                    your specific hardware, ensuring optimal performance and reliability.</li>
                  <li><strong>Incorporation of Advanced Technologies:</strong> We utilize cutting-edge technologies,
                    such as <strong><a href="/ai" target="_blank" rel="noopener">AI</a></strong>/<strong><a
                        href="/ai/machine-learning-development" target="_blank" rel="noopener">ML</a></strong>,
                    <strong><a href="/blockchain-development-company" target="_blank"
                        rel="noopener">blockchain</a></strong>, <strong><a href="/hire-developers/iot" target="_blank"
                        rel="noopener">IoT</a></strong>, and more, to enhance the capabilities of your custom software.
                  </li>
                  <li><strong>Lower Total Cost of Ownership (TCO):</strong> Over time, custom software proves to be more
                    cost-effective than off-the-shelf solutions, reducing total ownership costs and maximizing your
                    investment.</li>
                </ul>
                <p>Overall, a custom software development company offers tailored solutions, making it a valuable choice
                  for businesses with unique requirements.</p>
              </div>
              <div className="tab-content" id="ug4">
                <h3>Build vs Buy â€“ When Custom Software Creates Bigger Business Value</h3>
                <p><img decoding="async" className="size-medium wp-image-20124 aligncenter"
                    src="/assets/uploads/2025/04/Custom-vs.-Off-the-shelf-Software-Development-300x145.webp"
                    alt="Custom vs. Off-the-shelf Software Development" width="858" height="414"
                    srcSet="/assets/uploads/2025/04/Custom-vs.-Off-the-shelf-Software-Development-300x145.webp 300w, /assets/uploads/2025/04/Custom-vs.-Off-the-shelf-Software-Development-768x371.webp 768w, /assets/uploads/2025/04/Custom-vs.-Off-the-shelf-Software-Development.webp 858w"
                    sizes="(max-width: 858px) 100vw, 858px" /></p>
                <p>Companies often struggle to decide between buying an existing platform or building a custom solution.
                  The right choice depends on flexibility needs, cost structure, scalability, and long-term value.</p>
                <p><strong>1. When Buying Software Makes Sense</strong></p>
                <ul>
                  <li>You need a quick, low-cost solution</li>
                  <li>Requirements are standard (CRM, HRMS, ticketing)</li>
                  <li>Customization is minimal</li>
                  <li>Vendor lock-in is acceptable</li>
                </ul>
                <p><strong>2. When Custom Software Is the Better Investment</strong></p>
                <ul>
                  <li>Your workflows are unique to your business</li>
                  <li>You require integrations not supported by off-the-shelf products</li>
                  <li>You want full control over roadmap, features &amp; scalability</li>
                  <li>Licensing costs increase as you grow</li>
                  <li>Compliance demands custom architecture</li>
                </ul>
                <p><strong>3. Hidden Costs of Off-the-Shelf Tools</strong></p>
                <ul>
                  <li>Paid add-ons &amp; API charges</li>
                  <li>Per-user licensing</li>
                  <li>Limited customization</li>
                  <li>Vendor lock-in &amp; slow feature updates</li>
                </ul>
                <p><strong>4. Long-Term ROI From Custom Software</strong></p>
                <ul>
                  <li>Full ownership with no recurring license costs</li>
                  <li>Scales elastically with business needs</li>
                  <li>Tailored UX improves productivity</li>
                  <li>Supports expansion, multi-location operations &amp; automation</li>
                </ul>
                <p><strong>Conclusion:</strong></p>
                <p>Custom software becomes the smarter choice when growth, flexibility, integrations, or competitive
                  advantage matter.</p>
              </div>
              <div className="tab-content" id="ug5">
                <h3>Key Factors for a Successful Custom Software Development</h3>
                <p><img decoding="async" className="alignnone size-medium wp-image-20125 aligncenter"
                    src="/assets/uploads/2025/04/Successful-Custom-Software-Development-300x145.webp"
                    alt="Successful Custom Software Development" width="858" height="414"
                    srcSet="/assets/uploads/2025/04/Successful-Custom-Software-Development-300x145.webp 300w, /assets/uploads/2025/04/Successful-Custom-Software-Development-768x371.webp 768w, /assets/uploads/2025/04/Successful-Custom-Software-Development.webp 858w"
                    sizes="(max-width: 858px) 100vw, 858px" /></p>
                <p>Custom software development can be complex, and success depends on various factors. Here are key
                  factors that contribute to successful and affordable custom software development projects:</p>
                <ul>
                  <li><strong>Clear requirements gathering</strong>: A comprehensive requirements analysis ensures that
                    the software solution addresses the organizationâ€™s specific needs and minimizes the risk of
                    misunderstandings or scope creep during development.</li>
                  <li><strong>Effective communication and collaboration</strong>: Clear and open lines of communication
                    ensure everyone is on the same page, facilitate timely feedback and decision-making, and help
                    resolve any issues or concerns that may arise during the development process.</li>
                  <li><strong>Experienced development team</strong>: The expertise and experience of the development
                    team play a crucial role in the success of custom software projects. A skilled team with the
                    required technologies, programming languages, and development methodologies can deliver a
                    high-quality and reliable software solution.</li>
                  <li><strong>Iterative development approach</strong>: Adopting an iterative and incremental development
                    approach, such as agile methodologies, can greatly contribute to success. Breaking the project into
                    smaller, manageable iterations allows for regular feedback, continuous improvement, and early
                    detection of issues or gaps in the software solution.</li>
                  <li><strong>Effective project management</strong>: A strong project management framework is crucial
                    for success in agile custom software development. This includes proper planning, resource
                    allocation, scheduling, risk management, and quality assurance. Hire an experienced software
                    application development company &nbsp;to ensure the efficiency of the project.</li>
                  <li><strong>Rigorous testing and quality assurance</strong>: Thorough <a
                      href="/software-quality-assurance-testing-services" target="_blank" rel="noopener"><strong>testing
                        and quality assurance</strong></a> processes ensure the custom software solution functions as
                    intended and meets the defined requirements. Comprehensive testing should cover various aspects,
                    including functionality, performance, security, and usability. Regular testing throughout the
                    development lifecycle helps identify and resolve issues early.</li>
                  <li><strong>User training and adoption</strong>: Successful custom software development projects
                    involve adequate user training and support. End-users should be familiarized with the new software,
                    features, and functionalities. Training sessions and documentation can help users understand how to
                    optimize workflows and achieve desired outcomes.</li>
                  <li><strong>Ongoing support and maintenance</strong>: Providing ongoing <a
                      href="/services/application-management-services" target="_blank" rel="noopener"><strong>support
                        and maintenance</strong></a> after the software deployment is crucial for success. Regular
                    updates, bug fixes, and enhancements should be promptly addressed to ensure the software remains
                    reliable, secure, and aligned with evolving business needs. Timely support and a dedicated support
                    team contribute to user satisfaction and the long-term success of the custom software.</li>
                </ul>
                <p>By considering these key factors and taking a systematic and collaborative approach to custom
                  software development, organizations can increase the likelihood of successful project outcomes and
                  achieve their desired business objectives.</p>
                <p>Engaging with the best software development company ensures access to expertise and resources
                  essential for delivering high-quality, tailored solutions that meet each organizationâ€™s unique needs.
                </p>
              </div>
              <div className="tab-content" id="ug6">
                <h3>Software for Different Business Needs</h3>
                <p><img decoding="async" className="alignnone size-medium wp-image-20126 aligncenter"
                    src="/assets/uploads/2025/04/Software-for-Different-Business-300x145.webp"
                    alt="Software for Different Business" width="858" height="414"
                    srcSet="/assets/uploads/2025/04/Software-for-Different-Business-300x145.webp 300w, /assets/uploads/2025/04/Software-for-Different-Business-768x371.webp 768w, /assets/uploads/2025/04/Software-for-Different-Business.webp 858w"
                    sizes="(max-width: 858px) 100vw, 858px" /></p>
                <p>Custom software solutions are designed to address a variety of business needs, ensuring efficiency
                  and effectiveness across different operational areas.</p>
                <ul>
                  <li><strong>Enterprise Resource &amp; Process Management:</strong> Centralized management solutions
                    for day-to-day business activities are provided through a single, integrated software system,
                    enhancing efficiency and coordination across the enterprise.</li>
                  <li><strong>Customer-Centered Software:</strong> Software solutions cater to both business users and
                    individual consumers, with user experience design tailored to the specific needs of the audience,
                    ensuring optimal engagement and satisfaction.</li>
                  <li><strong>Supply Chain Management:</strong> <a href="/supply-chain-management" target="_blank"
                      rel="noopener"><strong>Supply chain</strong></a> software automates and coordinates all activities
                    related to product movement, from sourcing and manufacturing to distribution, streamlining supply
                    chain processes.</li>
                  <li><strong>Financial Management &amp; Accounting:</strong> Universal tools help manage financial data
                    effectively, integrating it into the high-level decision-making process for improved financial
                    oversight and strategic planning.</li>
                  <li><strong>Knowledge &amp; Productivity:</strong> A digital environment that enhances employee
                    productivity is created, offering tools for performance monitoring and fostering a culture of
                    continuous improvement within the organization.</li>
                  <li><strong>Business Analytics:</strong> Software enables varying levels of analytics tailored to
                    business needs, providing insights that drive informed decision-making and strategic growth.</li>
                  <li><strong>Internet-Connected Processes: </strong>Software ecosystems empower physical objects to
                    transfer information about their state or environment to a centralized data center, facilitating
                    real-time monitoring and control.</li>
                  <li><strong>Emergency &amp; Security:</strong> Solutions ensure ongoing security of the IT environment
                    and business continuity during emergency events, safeguarding operations against potential threats
                    and disruptions.</li>
                </ul>
              </div>
              <div className="tab-content" id="ug7">
                <h3>Software for Different Management Levels</h3>
                <p><img decoding="async" className="alignnone size-medium wp-image-20127 aligncenter"
                    src="/assets/uploads/2025/04/Software-for-Different-Management-Levels-300x145.webp"
                    alt="Software for Different Management Levels" width="858" height="414"
                    srcSet="/assets/uploads/2025/04/Software-for-Different-Management-Levels-300x145.webp 300w, /assets/uploads/2025/04/Software-for-Different-Management-Levels-768x371.webp 768w, /assets/uploads/2025/04/Software-for-Different-Management-Levels.webp 858w"
                    sizes="(max-width: 858px) 100vw, 858px" /></p>
                <p>Custom software solutions cater to different management levels, providing tailored applications that
                  enhance performance and streamline processes at every organizational tier.</p>
                <ul>
                  <li><strong>Enterprise-Wide Software:</strong> Large, integrated solutions serve as centralized
                    storage for corporate data and a source of insights, enabling a seamless flow of processes and data
                    between departments, such as ERP and SCM systems.</li>
                  <li><strong>Departmental Software:</strong> Applications cover the specific needs of individual
                    departments, including product information management (PIM), inventory management, <a
                      href="/industries/hr" target="_blank" rel="noopener"><strong>human resources</strong></a> and
                    talent management, <strong><a href="/crm" target="_blank" rel="noopener">customer relationship
                        management (CRM)</a></strong>, and more.</li>
                  <li><strong>Business Process Management Software:</strong> Support for business-unique and
                    industry-specific workflows and data structures with custom applications, such as price management
                    software and clinical decision support apps, tailored to meet precise operational needs.</li>
                </ul>
              </div>
              <div className="tab-content" id="ug8">
                <h3>Role and Benefits of AI in Software Development</h3>
                <p><img decoding="async" className="size-full wp-image-17952 aligncenter"
                    src="/assets/uploads/2024/05/84889.jpg.webp" alt="Role and Benefits of AI in Software Development"
                    width="999" height="500"
                    srcSet="/assets/uploads/2024/05/84889.jpg.webp 999w, /assets/uploads/2024/05/84889.jpg-300x150.webp 300w, /assets/uploads/2024/05/84889.jpg-768x384.webp 768w"
                    sizes="(max-width: 999px) 100vw, 999px" /></p>
                <p>Artificial Intelligence (AI) is increasingly being utilized in various aspects of software
                  development, offering several benefits. Hereâ€™s how AI can help with software development:</p>
                <ul>
                  <li><strong>Automated code generation</strong>: <strong><a href="/ai" target="_blank"
                        rel="noopener">AI</a></strong> can assist in automating code generation tasks, helping
                    developers accelerate the software development process. Through techniques like machine learning and
                    natural language processing, AI can analyze code snippets, understand programming patterns, and
                    generate code templates or even complete functions.</li>
                  <li><strong>Bug detection and code review</strong>: AI-powered tools can help identify bugs,
                    vulnerabilities, and potential coding errors. AI algorithms can detect common programming mistakes,
                    performance bottlenecks, and security vulnerabilities by analyzing code patterns, helping developers
                    catch issues early in the development cycle.</li>
                  <li><strong>Automated testing</strong>: AI can automate testing processes, making them more efficient
                    and effective. AI-driven testing tools can generate test cases, simulate user interactions, perform
                    regression testing, and identify areas of potential failure. Automated testing with AI can
                    significantly speed up the testing process, reduce human errors, and increase the overall quality of
                    the software.</li>
                  <li><strong>Predictive analytics and insights</strong>: AI techniques like machine learning and data
                    mining can analyze vast amounts of data generated during the software development lifecycle. By
                    analyzing historical project data, AI algorithms can provide valuable insights and predictions
                    related to project timelines, resource allocation, risk assessment, and software quality. This helps
                    make informed decisions, improve project planning, and mitigate risks.</li>
                  <li><strong>Natural language processing and chatbots</strong>: AI-powered Natural Language Processing
                    (NLP) enables developers to interact with software development tools and platforms using
                    conversational interfaces. NLP-based chatbots can understand developer queries, provide code
                    suggestions, offer documentation references, and assist with troubleshooting.</li>
                  <li><strong>Intelligent code completion and suggestions</strong>: AI-powered code editors and
                    integrated development environments (IDEs) can offer intelligent code completion and suggestions
                    based on context and historical patterns. These tools can analyze existing codebases, libraries, and
                    online resources to provide developers with relevant code snippets, API recommendations, and best
                    practices.</li>
                  <li><strong>Software maintenance and optimization</strong>: AI techniques can monitor and optimize
                    software performance. AI algorithms can analyze system logs, user feedback, and real-time data to
                    identify performance bottlenecks, memory leaks, or areas that require optimization. By continuously
                    monitoring and analyzing software behavior, AI can provide performance improvements, resource
                    allocation, and system-tuning recommendations.</li>
                </ul>
                <p>AI-powered tools and techniques reduce manual efforts, automate repetitive tasks, and provide
                  valuable insights to developers, enabling them to build robust and high-quality software solutions
                  more effectively and efficiently.</p>
                <p>By leveraging AI technology, any agile software development company can enhance its capabilities and
                  deliver innovative solutions that meet clientsâ€™ evolving needs across various industries.</p>
              </div>
              <div className="tab-content" id="ug9">
                <h3>Choosing a Custom Software Development Solution Company</h3>
                <p><img decoding="async" className="aligncenter wp-image-18036"
                    src="/assets/uploads/2024/05/Screenshot-2024-05-17-121933.png.webp"
                    alt="Key Factors for a Successful Custom Software Development" width="925" height="530"
                    srcSet="/assets/uploads/2024/05/Screenshot-2024-05-17-121933.png.webp 912w, /assets/uploads/2024/05/Screenshot-2024-05-17-121933.png-300x172.webp 300w, /assets/uploads/2024/05/Screenshot-2024-05-17-121933.png-768x440.webp 768w"
                    sizes="(max-width: 925px) 100vw, 925px" /></p>
                <p>Here are the reasons to choose a custom software development company in India for the <span
                    data-sheets-value="{&quot;1&quot;:2,&quot;2&quot;:&quot;best custom software development companies&quot;}"
                    data-sheets-userformat="{&quot;2&quot;:15229,&quot;3&quot;:{&quot;1&quot;:0},&quot;5&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;6&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;7&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;8&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;9&quot;:0,&quot;11&quot;:0,&quot;12&quot;:0,&quot;14&quot;:{&quot;1&quot;:2,&quot;2&quot;:0},&quot;15&quot;:&quot;Roboto&quot;,&quot;16&quot;:10}">best
                    development services</span>:</p>
                <ul>
                  <li><strong>A large pool of talent: </strong>Get access to a large group of skilled, young, and
                    talented resources qualified for next-gen technologies like <a href="/cloud-services"
                      target="_blank" rel="noopener"><strong>cloud</strong></a>, analytics, Artificial Intelligence
                    (AI), Internet of Things (IoT), Robotics, and mobility.</li>
                  <li><strong>Fluency in the English language: </strong>Another reason to consider custom software
                    development in India is the&nbsp;large population of English speakers. English is the second
                    language, and the number of English speakers is increasing.</li>
                  <li><strong>Cost advantage:</strong>&nbsp;Compared to the US and Europe, Indian resources have low
                    operational and labor costs. Indian <span
                      data-sheets-value="{&quot;1&quot;:2,&quot;2&quot;:&quot;top enterprise software companies&quot;}"
                      data-sheets-userformat="{&quot;2&quot;:12542,&quot;4&quot;:{&quot;1&quot;:2,&quot;2&quot;:16777215},&quot;5&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;6&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;7&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;8&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;9&quot;:0,&quot;10&quot;:2,&quot;15&quot;:&quot;Roboto&quot;,&quot;16&quot;:10}">top
                      enterprise software companies </span>can offer optimized development approaches and cost-effective
                    delivery models.</li>
                  <li><strong>Next-gen technologies:</strong> Blockchain, IoT, AI, Machine Learning, and innovations in
                    social, mobile, and analytics â€“&nbsp;India has skilled experts in all these technologies, which
                    form&nbsp;part of the best <span
                      data-sheets-value="{&quot;1&quot;:2,&quot;2&quot;:&quot;best it services company&quot;}"
                      data-sheets-userformat="{&quot;2&quot;:15231,&quot;3&quot;:{&quot;1&quot;:0},&quot;4&quot;:{&quot;1&quot;:2,&quot;2&quot;:16777215},&quot;5&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;6&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;7&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;8&quot;:{&quot;1&quot;:[{&quot;1&quot;:2,&quot;2&quot;:0,&quot;5&quot;:{&quot;1&quot;:2,&quot;2&quot;:15389148}},{&quot;1&quot;:0,&quot;2&quot;:0,&quot;3&quot;:3},{&quot;1&quot;:1,&quot;2&quot;:0,&quot;4&quot;:1}]},&quot;9&quot;:0,&quot;11&quot;:0,&quot;12&quot;:0,&quot;14&quot;:{&quot;1&quot;:2,&quot;2&quot;:0},&quot;15&quot;:&quot;Roboto&quot;,&quot;16&quot;:10}">IT
                      services company</span>.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="vc-faqs" className="faq-section padding-t-120 padding-b-120 bg-dark-theme" data-nosnippet="">
        <div className="container">
          <div className="top-section b-100">
            <h2>Frequently Asked Questions</h2>
            <p>Here are the most common questions businesses ask before starting a custom software project â€“ answered
              clearly to help you move forward with confidence.</p>
          </div>
          <div className="faq-outer">
            <div className="faq-accordion-item-outer active">
              <h3 className="faq-accordion-toggle">Q. What makes Techgrova Global the best choice for custom software
                development?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans. </strong>Techgrova Global is an industry leader in custom software development in India due to its vast
                  expertise in the industry, quality-driven approach, and cost-effectiveness. Our team of experienced
                  developers utilizes advanced technology to deliver top-notch software solutions to clients.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer active">
              <h3 className="faq-accordion-toggle">Q. How can I get cost-effective custom software solutions developed for
                my business? </h3>
              <div className="faq-accordion-content">
                <p><strong>Ans.</strong> To get custom software developed for your business by Techgrova Global,
                  simply<strong> <a href="/contact" target="_blank" rel="noopener">contact our team</a></strong>,
                  discuss your requirements, and weâ€™ll guide you through the development process to create tailored
                  software solutions.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer active">
              <h3 className="faq-accordion-toggle">Q. What are the types of software you can build?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans. </strong>Our software application development company can build various types of
                  software, including <strong><a href="/web-application-development" target="_blank" rel="noopener">web
                      applications</a></strong>, <a href="/mobile-application-development" target="_blank"
                    rel="noopener"><strong>mobile applications</strong></a>, <strong><a
                      href="/enterprise-software-development-services" target="_blank" rel="noopener">enterprise
                      software</a></strong>, cloud-based software, and custom software solutions tailored to meet
                  clientsâ€™ specific requirements.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. How long does custom software take to build?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans.&nbsp;</strong>Depending on complexity, anywhere from 4-12 weeks for <strong><a
                      href="/mvp-app-development-company" target="_blank" rel="noopener">MVP</a></strong> and ongoing
                  evolution after launch.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. Do you guarantee the security and confidentiality of our intellectual
                property?</h3>
              <div className="faq-accordion-content">
                <p><span style={{ fontWeight: '400' }}><strong>Ans.</strong> Yes, we guarantee the security and
                    confidentiality of clientsâ€™ intellectual property. We follow industry-standard security practices
                    and sign a non-disclosure agreement (NDA) to ensure the privacy and protection of clientsâ€™ sensitive
                    information.<br />
                  </span></p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. What kind of support can I expect after the custom software
                development?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans</strong>. After custom software development, you can expect support for bug fixes,
                  updates, technical assistance, maintenance, and documentation. The level and duration of support may
                  vary based on your agreement with the development team.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. How can I ensure the quality of work delivered by the software
                development company? </h3>
              <div className="faq-accordion-content">
                <p><strong>Ans</strong>. Our custom software company offers software application development services
                  and ongoing support for bug fixes, updates, technical assistance, maintenance, and documentation.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. What training and documentation can I expect after software
                development?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans</strong>. Our software application development company provides comprehensive training
                  materials, including user manuals, technical documentation, video tutorials, training sessions, and a
                  knowledge base to support users in effectively utilizing the software.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. How do you handle project changes or unexpected requirements?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans.</strong> Project changes and unexpected requirements are managed through a structured
                  change management process. This involves evaluating the impact of the changes on the project scope,
                  timeline, and budget. Adjustments are made accordingly, and clear communication is maintained with
                  clients to ensure transparency and alignment throughout the project.</p>
              </div>
            </div>
            <div className="faq-accordion-item-outer ">
              <h3 className="faq-accordion-toggle">Q. Can I see a non-disclosure agreement (NDA) before sharing sensitive
                details about my project?</h3>
              <div className="faq-accordion-content">
                <p><strong>Ans.</strong>Yes, a non-disclosure agreement (NDA) can be provided before sharing any
                  sensitive details about your project. This ensures that all confidential information is protected and
                  handled with utmost care and security. Techgrova Global prioritizes client privacy and data security in all
                  interactions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonial-section-v10" className="testimonial-section-v9 testimonial-section">
        <div className="container">
          <div className="top-part">
            <span>Client Feedback</span>
            <h2>What Our Clients Have to Say About Us</h2>
          </div>
          <div className="glider-contain">
            <div className="testimonial-cards glider">
              <div className="testimonial-card">
                <div className="card-image">
                  <img src="/assets/dev-img/testimonails-v10/05.webp" alt="James Kelly" />
                </div>
                <div className="card-content">
                  <div className="rating">
                    <ul>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                    </ul>
                  </div>

                  <p>Techgrova Global played a key role in helping our startup grow rapidly. Their development team
                    delivered high-quality work, communicated exceptionally well, and onboarded to new projects quickly
                    and smoothly. Their contributions made a meaningful impact on our growth. I would highly recommend
                    them!</p>

                  <div className="author-info">
                    <div className="details">
                      <span>Caleb</span>
                      <p>CEO/Co-founder of Day Moon Development</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="card-image">
                  <img src="/assets/dev-img/testimonails-v10/03.webp" alt="Judith Mueller" />
                </div>
                <div className="card-content">
                  <div className="rating">
                    <ul>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                    </ul>
                  </div>

                  <p>The team at Techgrova Global has provided us with exceptional services in creating this one-of-a-kind
                    portal, and it has been a fantastic experience. I was particularly impressed by how efficiently and
                    quickly the team always came up with creative solutions to provide us with all the functionalities
                    within the portal we had requested.</p>

                  <div className="author-info">
                    <div className="details">
                      <span>Judith Mueller</span>
                      <p>Executive Director, Mueller Health Foundation</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="card-image">
                  <img src="/assets/dev-img/testimonails-v10/04.webp" alt="James Kelly" />
                </div>
                <div className="card-content">
                  <div className="rating">
                    <ul>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                    </ul>
                  </div>
                  <p>The Project managers took a lot of time to understand our project before coming up with a contract
                    or what they thought we needed. I had the reassurance from the start that the project managers knew
                    what type of project I wanted and what my needs were. That is reassuring, and that's why we chose
                    Techgrova Global.</p>
                  <div className="author-info">
                    <div className="details">
                      <span>James Kelly</span>
                      <p>Co-founder, Miracle Choice</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="card-image">
                  <img src="/assets/dev-img/testimonails-v10/02.webp" alt="James Kelly" />
                </div>
                <div className="card-content">
                  <div className="rating">
                    <ul>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                    </ul>
                  </div>

                  <p>Techgrova Global had great technical expertise, both in front-end and back-end development. Their
                    project management was well organized. Account management was friendly and always available. I would
                    give Techgrova Global ten out of ten!</p>

                  <div className="author-info">
                    <div className="details">
                      <span>Kris Bruynson</span>
                      <p>Director, Storloft</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="card-image">
                  <img src="/assets/dev-img/testimonails-v10/01.webp" alt="James Kelly" />
                </div>
                <div className="card-content">
                  <div className="rating">
                    <ul>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                      <li><img src="/assets/v6.0/icons/rating-star.svg" alt="" /></li>
                    </ul>
                  </div>

                  <p>Huge thank you to Techgrova Global they have been a massive help in enabling us to start developing our
                    project within a few weeks, so it's been great! There have been two small bumps in the road, but
                    overall, It's been a fantastic service. I have already recommended it to one of my friends.</p>

                  <div className="author-info">
                    <div className="details">
                      <span>Mohammed Mirza</span>
                      <p>Director, LOCALMASTERCHEFS LTD</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
            <div id="dots" className="glider-dots"></div>
            <div className="popup-section">
              <div id="yt-player-pop" className="popup-wrapper" style={{ display: 'none' }}>
                <div className="popWrap">
                  <div className="popup-content">
                    <span className="closeicon" onClick={() => window.closeYT_video?.()}>
                      <img src="/assets/v4.0/images/cross-image.svg" alt="Techgrova Global" width="11" height="11" /></span>
                    <iframe className="yt-player" id="cmn-ytplayer" style={{ display: 'none' }}></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-us-section padding-t-120 padding-b-120" id="form">
        <div className="container">
          <div className="dis-flex justify-sb">
            <div className="left-box">
              <div className="soc-box dis-flex items-center">
                <a href="javascript:void(0);" onClick={() => window.consultCTA_cb?.()}><i><img
                      src="/assets/v6.0/images/home-images/connect-01.svg" alt="Techgrova Global" width="20"
                      height="20" /></i><span>Book A Call</span></a>
                <a href="mailto:connect@techgrovaglobal.com" target="_blank"><i><img
                      src="/assets/v6.0/images/home-images/connect-03.svg" alt="Techgrova Global" width="20"
                      height="20" /></i><span>Email us</span></a>
              </div>
              <div className="award-box">
                <p>Trusted by Startups and Fortune 500 companies</p>
                <div className="row-box">
                  <div className="col-box dis-flex">
                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-01.svg" alt="pixel" width="40"
                        height="40" /></div>
                    <div className="desp">
                      <h4>20+ years of experience</h4>
                      <p>We can handle projects </p>
                    </div>
                  </div>
                  <div className="col-box dis-flex">
                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-02.svg" alt="pixel" width="40"
                        height="40" /></div>
                    <div className="desp">
                      <h4>4500 satisfied customers</h4>
                      <p>Startups to Fortune 500.</p>
                    </div>
                  </div>
                  <div className="col-box dis-flex">
                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-03.svg" alt="pixel" width="40"
                        height="40" /></div>
                    <div className="desp">
                      <h4>675+ in-house team</h4>
                      <p>Ensure your digital success.</p>
                    </div>
                  </div>
                </div>
                <div className="client-stack">
                  <ul>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-1.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-2.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-3.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-4.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-5.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-6.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-7.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                    <li>
                      <picture><img src="/assets/dev-img/crt-icons/ico-8.svg" alt="Techgrova Global" width="107" height="50" />
                      </picture>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="right-box">
              <form id="contact-form-section" action="/api/consultation"
                className="contact-form-section" encType="multipart/form-data" method="POST"
                onSubmit={(e) => { e.preventDefault(); window.vcCmnFormValidation?.(false); }}>
                <div className="top-section">
                  <h2>Book Free Consultation</h2>
                  <p>Guaranteed response within 8 business hours.</p>
                </div>
                <div className="form-inner dis-flex">
                  <div className="form-text-cont">
                    <div className="user-input">
                      <label>Full Name *</label>
                      <input type="text" autoComplete="off" id="cont_name" placeholder="Full Name" className="input-field"
                        defaultValue="" name="user-name" />
                      <small>Error Message</small>
                    </div>
                  </div>
                  <div className="form-text-cont">
                    <div className="user-input">
                      <label>Email*</label>
                      <input type="text" autoComplete="off" id="cont_email" placeholder="Email Address"
                        className="input-field" defaultValue="" name="user-email" />
                      <small>Error Message</small>
                    </div>
                  </div>
                  <div className="form-text-cont">
                    <div className="user-input">
                      <label>Phone No.</label>
                      <input type="hidden" id="phone_code" name="pcode" defaultValue="0" />
                      <input type="text" autoComplete="off" className="input-field" id="cont_phpne"
                        placeholder="Phone Number (Optional)" defaultValue="" name="user-phone" />
                      <small>Error Message</small>
                    </div>
                  </div>
                  <div className="form-text-cont cont_country_section">
                    <div className="user-input">
                      <label>Select Country*</label>
                      <input className="input-field input-skype" autoComplete="off" id="cont_country" type="text"
                        placeholder="Country" defaultValue="" name="user-country" />
                      <small>Error Message</small>
                    </div>
                  </div>
                  <div className="form-text-cont width-full step-one-select box-selserv">
                    <div className="user-input">
                      <label htmlFor="select-wehelp">Select Your Service*</label>

                      <select className="wide selectize" name="we-help" id="select-wehelp" style={{ display: 'none' }} defaultValue="">
                        <option value="" disabled>Select one</option>
                        <optgroup label="Engineering Capacity">
                          <option value="team_extension">Add Engineers to My Team (Team Extension)</option>
                          <option value="dedicated_teams">Set Up a Dedicated Team (Techgrova-Managed Pod)</option>
                          <option value="gcc_captive">Build My Own GCC / Captive Center</option>
                        </optgroup>
                        <optgroup label="Build or Modernize">
                          <option value="mvp_product_build">Build a New Product / MVP</option>
                          <option value="legacy_modernization">Modernize or Rebuild Existing Systems</option>
                        </optgroup>
                        <optgroup label="Specialized Services">
                          <option value="ai_engineering">AI &amp; Automation</option>
                          <option value="data_cloud">Data &amp; Cloud</option>
                          <option value="enterprise_erp">Enterprise Platforms</option>
                          <option value="qa_testing">QA &amp; Testing</option>
                          <option value="cybersecurity">Cybersecurity &amp; Compliance</option>
                        </optgroup>
                        {/* Deliberately ungrouped and last: a safety valve, not a category. */}
                        <option value="catch_all">Not sure yet â€“ I need guidance</option>

                        {/* <option value="Add Engineers to My Team (Staff Augmentation)" data-icp="Staff Augmentation" data-node="dt" data-reqtype="STAFF_AUGMENTATION">Add Engineers to My Team (Staff Augmentation)</option>
          <option value="Set Up a Dedicated Team / ODC" data-icp="Dedicated Team" data-node="dt" data-reqtype="DEDICATED_TEAM_ODC">Set Up a Dedicated Team / ODC</option>
          <option value="Build a New Product / MVP" data-icp="MVP" data-node="se-core" data-reqtype="PRODUCT_DEVELOPMENT_MVP">Build a New Product / MVP</option>
          <option value="Modernize or Rebuild Existing Systems" data-icp="Enterprise / Modernization" data-node="se-core" data-reqtype="MODERNIZATION_REBUILD">Modernize or Rebuild Existing Systems</option>
          <option value="AI, Data & Automation Projects" data-icp="Enterprise / Modernization" data-node="se-core-ai" data-reqtype="AI_DATA_AUTOMATION">AI, Data & Automation Projects</option>
          <option value="Cloud, DevOps & Enterprise Platforms" title="" data-icp="MVP Builder" data-node="se-core" data-reqtype="CLOUD_ENTERPRISE_PLATFORMS">Cloud, DevOps & Enterprise Platforms</option>
          <option value="QA & Testing (Quality Engineering)" title="" data-icp="Quality Engineering" data-node="se-core" data-reqtype="QUALITY_ENGINEERING">QA & Testing (Quality Engineering)</option>
          <option value="Cybersecurity & Compliance" title="" data-icp="Cybersecurity" data-node="se-core" data-reqtype="CYBERSECURITY_COMPLIANCE">Cybersecurity & Compliance</option>
          <option value="Not Sure Yet â€“ I Need Guidance" title="" data-icp="Not Sure / Triage" data-node="na" data-reqtype="ADVISORY_DISCOVERY">Not Sure Yet â€“ I Need Guidance</option> */}

                      </select>
                      <small>Error Message</small>
                    </div>
                  </div>
                  <div className="form-text-cont width-full">
                    <div className="user-input">
                      <label>Your Requirements*</label>
                      <textarea className="input-field comment-input" autoComplete="off" id="user-req"
                        placeholder="Project Brief" name="user-req"></textarea>
                      <small>Error Message</small>
                      <div className="drop-input attachment_brw" id="uploadcontact">
                        <div id="dropcontact"></div>
                      </div>
                      <div id="drop-area">
                        <input type="file" name="files[]" id="fileElem" multiple
                          accept="image/*,application/pdf,.psd,.zip,.docx,.xlsx,.xls,.txt"
                          onChange={(e) => window.handleFiles?.(e.currentTarget.files)} />
                        <button className="button" id="browse-btn" type="button"
                          onClick={() => document.getElementById('fileElem')?.click()}>BROWSE | DROP FILES HERE</button>
                        <input type="hidden" name="up-counter" id="uplcounter" defaultValue="0" />
                      </div>
                    </div>
                  </div>
                </div>
                <div id="gloader" className="gal-loader">
                  <div className="loader"></div>
                  <div id="gallery"></div>
                </div>
                <p id="file-type-error"></p>
                <div className="form-group qz-captcha">
                  <div className="qz-wrap">
                    {/* <div className="quizQ">
              <span id="j-quiz"></span>
              <a href="javascript:void(0);" className="refreshbtn" onClick={() => window.generateWsQuiz?.()}></a>
            </div>
            <span className="equal">=</span>
            <div className="quizAns">
              <input type="number" name="captcha" placeholder="??" id="j-quiz-ans" 
                onkeypress="cap_limit(event, this);" />
              <span className="error" id="captchaerror"></span>
            </div> */}
                  </div>

                  <div className="btn-container">
                    <div className="user-input cta-btn checkout">
                      <input type="hidden" name="Uploadedfilename" id="Uploadedfilename" defaultValue="" />
                      <input type="hidden" id="g-recaptcha-response-footer" name="g-recaptcha-response" />
                      <input type="hidden" name="frmqueryString" defaultValue="" />
                      <input type="hidden" id="icp-map" name="icp-map" defaultValue="" />
                      <input type="hidden" id="icp-node" name="icp-node" defaultValue="" />
                      <input type="hidden" id="foo-reqtype" name="tw-reqtype" defaultValue="" />
                      <input type="hidden" name="page_url"
                        defaultValue="/custom-software-development-services-company" />

                      <div className="btn-primary-two grey-right">
                        <input type="submit" id="submitButton" className="prime-submit" value="Enquire Now" />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        
      </section>

      <section className="related-tags-section padding-t-50 padding-b-50 bg-light">
        <div className="container">
          <h3>Related Services :</h3>
          <div className="tags-outer"><a href="/outsource-software-product-development-services">Software Product
              Development</a><a href="/software-development-services-company">Software Development Services</a><a
              href="/enterprise-software-development-services">Enterprise Software Development</a><a
              href="/software-outsourcing-services-company">Software Outsourcing Services</a><a
              href="/it-strategy-consulting-firms">IT Consulting Services</a><a
              href="/digital-transformation-services">Digital Transformation</a></div>
        </div>
      </section>


    </main>

    {/* Global Footer */}
    

    </>
  );
}
