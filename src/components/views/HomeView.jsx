'use client';

import TechnologiesSection from '../layout/TechnologiesSection';
import CmsFullPage from '../layout/CmsFullPage';

export default function HomeView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


    <main>
        <section className="hero-section">
            <div className="container">
                <div className="dis-flex">
                    <div className="left-box">
                        <h1>{typeof pageData !== 'undefined' && pageData.heading ? pageData.heading : 'Dedicated Software Teams That Build Fast and Deliver On Time'}</h1>
                        <h3>{typeof pageData !== 'undefined' && (pageData.subheading || pageData.tagline) ? (pageData.subheading || pageData.tagline) : 'Smart AI Tools. Skilled Human Engineers.'}</h3>
                        <p>{typeof pageData !== 'undefined' && pageData.description ? pageData.description : 'We work with founders, product teams, and growing companies to plan, build, and scale reliable software. From first-version startup products to large cloud systems, we write clean code and ship on schedule.'}</p>
                        <div className="primary_btn mb-70">
                            <a href={typeof pageData !== 'undefined' && pageData.ctaLink ? pageData.ctaLink : '/contact'}>{typeof pageData !== 'undefined' && pageData.ctaText ? pageData.ctaText : 'Talk to Our Team'}</a>
                        </div>
                    </div>

                    <div className="for-client-logo-box dis-flex">
                        <div className="logo-box logo1"></div>
                        <div className="logo-box logo2"></div>
                        <div className="logo-box logo3"></div>
                        <div className="logo-box logo4"></div>
                    </div>
                </div>
            </div>
        </section>

        <section className="running-bar">
            <div className="awards-marquee-track" aria-hidden="true">
                <div className="awards-marquee-inner">
                    <div className="award-tile"><span>99.2% On-Time Delivery</span></div>
                    <div className="award-tile"><span>4,500+ Projects Delivered</span></div>
                    <div className="award-tile"><span>700+ Full-Time Developers</span></div>
                    <div className="award-tile"><span>20+ Years of Experience</span></div>
                    <div className="award-tile"><span>ISO 27001 &amp; SOC 2 Type II Certified</span></div>
                    <div className="award-tile"><span>Top-Rated Software Partner</span></div>
                    <div className="award-tile"><span>Free Developer Replacement Guarantee</span></div>
                    <div className="award-tile"><span>Matched With Teams in 48 Hours</span></div>
                    <div className="award-tile"><span>99.2% On-Time Delivery</span></div>
                    <div className="award-tile"><span>4,500+ Projects Delivered</span></div>
                    <div className="award-tile"><span>700+ Full-Time Developers</span></div>
                    <div className="award-tile"><span>20+ Years of Experience</span></div>
                </div>
            </div>
        </section>

        <div className="for-client-logos-section">
            <div className="container">
                <div className="client-logo-head">
                    <h4><span>Trusted by 2,500+ Growing Companies &amp; Global Brands</span></h4>
                </div>
                <div className="logos-track-wrapper">
                    <div className="marquee-track">
                        <div className="logos-group">
                            <div className="logos"><img src="/assets/v4.0/images/banner-client-logo.svg" alt="Client Partner" /></div>
                            <div className="logos"><img src="/assets/v4.0/images/banner-client-logo-2.png" alt="Enterprise Client" /></div>
                        </div>
                        <div className="logos-group" aria-hidden="true">
                            <div className="logos"><img src="/assets/v4.0/images/banner-client-logo.svg" alt="Client Partner" /></div>
                            <div className="logos"><img src="/assets/v4.0/images/banner-client-logo-2.png" alt="Enterprise Client" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <section className="delivery-section padding-t-120 padding-b-120">
            <div className="container">
                <div className="inner-part">
                    <div className="delivery-section__left">
                        <span>{typeof pageData !== 'undefined' && pageData.overviewSubheading ? pageData.overviewSubheading : 'How We Deliver'}</span>
                        <h2
                          dangerouslySetInnerHTML={{
                            __html: pageData?.overviewHeading
                              ? pageData.overviewHeading
                              : 'More Than Extra Hands.<br><em>We Take Full Ownership.</em>',
                          }}
                        />
                        {pageData?.bodyContent && pageData.bodyContent.trim() ? (
                          <div
                            style={{ color: 'var(--text-muted, #94a3b8)', fontSize: '16px', lineHeight: '1.8' }}
                            dangerouslySetInnerHTML={{ __html: pageData.bodyContent }}
                          />
                        ) : (
                          <>
                            <p>After 20+ years of building software, we know why many outsourcing agencies fall short: they focus on billing hours instead of shipping working features. That leaves projects delayed and hard to maintain.</p>
                            <p>At Techgrova, a senior Tech Lead guides every team. They check code quality, make sure tests pass, and keep releases on track. We do not just send you coders—we help you finish your product smoothly.</p>
                          </>
                        )}
                    </div>
                    <div className="delivery-section__right">
                      {Array.isArray(pageData?.stats) && pageData.stats.length > 0 ? (
                        pageData.stats.map((st, idx) => (
                          <div key={idx} className="stat-card">
                            <div className="stat-card__number">
                              <h3>{st.value}</h3>
                            </div>
                            <div className="stat-card__label">
                              <p>{st.label}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <>
                        <div className="stat-card">
                            <div className="stat-card__number">
                                <h3>700+</h3>
                            </div>
                            <div className="stat-card__label">
                                <p>Full-Time Senior Engineers</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-card__number">
                                <h3>4,500+</h3>
                            </div>
                            <div className="stat-card__label">
                                <p>Successful Releases</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-card__number">
                                <h3>20+</h3>
                            </div>
                            <div className="stat-card__label">
                                <p>Years Proven Track Record</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-card__platforms">
                                <span><img src="/assets/v6.0/images/index-v10/c-icon.png" alt="Clutch Reviews" /></span>
                                <span><img src="/assets/v6.0/images/index-v10/g-icon.png" alt="Google Reviews" /></span>
                                <span><img src="/assets/v6.0/images/index-v10/f-icon.png" alt="GoodFirms Reviews" /></span>
                            </div>
                            <div className="stat-card__number">
                                <h4>4.9/5<strong className="star">★</strong></h4>
                            </div>
                            <div className="stat-card__label">
                                <p>Verified Executive Ratings</p>
                            </div>
                        </div>
                        </>
                      )}
                    </div>
                </div>
            </div>
        </section>

        <section className="help-section padding-t-120 padding-b-120">
            <div className="container">
                <div className="section-head">
                    <h2>{typeof pageData !== 'undefined' && pageData.featuresHeading ? pageData.featuresHeading : 'Your Challenges. Simple Solutions.'}</h2>
                    <p>{typeof pageData !== 'undefined' && pageData.featuresSubheading ? pageData.featuresSubheading : 'We adapt how we work to fit your team size, timeline, and goals. See how we help businesses solve common software roadblocks.'}</p>
                </div>
                <div className="help-grid">

                    <div className="help-card" data-key="1" style={{ display: 'block' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/You-need-to-accelerate-your-software-roadmap-1.svg" className="normal" alt="Accelerate Roadmap" />
                            <img src="/assets/uploads/2026/07/You-need-to-accelerate-your-software-roadmap-2.svg" className="hover" alt="Accelerate Roadmap Active" />
                        </div>
                        <h3><a href="/solutions/ship-your-roadmap">Need to Ship Features Faster?</a></h3>
                        <p>Your task list is growing faster than your current team can build, delaying your launch.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li>Ready-to-work cross-functional teams</li>
                            <li>Joins your workflow in 14 days</li>
                            <li>Steady updates every two weeks</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/solutions/ship-your-roadmap" className="learn-more">Ship Faster</a>
                    </div>

                    <div className="help-card" data-key="2" style={{ display: 'block' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/You-need-to-modernise-legacy-systems.svg" className="normal" alt="Modernize Systems" />
                            <img src="/assets/uploads/2026/07/You-need-to-modernise-legacy-systems-1.svg" className="hover" alt="Modernize Systems Active" />
                        </div>
                        <h3><a href="/application-modernization">Stuck With Slow, Outdated Software?</a></h3>
                        <p>Old code and aging tools are slowing down new updates and raising your hosting costs.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li><a href="/application-modernization">Step-by-step software upgrades</a></li>
                            <li>Clean, modern cloud hosting</li>
                            <li>Safe database moves with zero downtime</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/application-modernization" className="learn-more">Upgrade Software</a>
                    </div>

                    <div className="help-card" data-key="3" style={{ display: 'block' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/Scale-Your-India-Engineering-Center.svg" className="normal" alt="Scale GCC Hub" />
                            <img src="/assets/uploads/2026/07/Scale-Your-India-Engineering-Center-1.svg" className="hover" alt="Scale GCC Hub Active" />
                        </div>
                        <h3><a href="/offshore-software-development-center-india">Setting Up a Dedicated Team in India?</a></h3>
                        <p>You want loyal full-time developers in India with strong security and clear communication.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li><a href="/hire">Your own dedicated software team</a></li>
                            <li>Top 1% pre-tested engineers</li>
                            <li>SOC 2 &amp; ISO 27001 secure offices</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/offshore-software-development-center-india" className="learn-more">Build Your Team Hub</a>
                    </div>

                    <div className="help-card" data-key="4" style={{ display: 'none' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/You-Need-to-Validate-Your-Idea-with-a-Real-Product.svg" className="normal" alt="Validate MVP" />
                            <img src="/assets/uploads/2026/07/You-Need-to-Validate-Your-Idea-with-a-Real-Product-1.svg" className="hover" alt="Validate MVP Active" />
                        </div>
                        <h3><a href="/mvp-app-development-company">Building an Investor-Ready First Product (MVP)?</a></h3>
                        <p>Turn your startup idea into a clean, working app ready for real users in about 8 weeks.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li><a href="/mvp-app-development-company">Fast MVP design &amp; build</a></li>
                            <li>Clean code ready to scale later</li>
                            <li>Built to impress early users &amp; investors</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/mvp-app-development-company" className="learn-more">Build Your MVP</a>
                    </div>

                    <div className="help-card" data-key="5" style={{ display: 'none' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/You-Need-to-Ship-AI-into-Production.svg" className="normal" alt="Ship AI Production" />
                            <img src="/assets/uploads/2026/07/You-Need-to-Ship-AI-into-Production-1.svg" className="hover" alt="Ship AI Production Active" />
                        </div>
                        <h3><a href="/ai">Adding Practical AI to Your Business?</a></h3>
                        <p>Move past basic AI tests and launch safe, reliable AI tools that actually work for customers.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li>Private AI chatbots &amp; document search</li>
                            <li>Smart workflow automation</li>
                            <li>Safe data controls so nothing leaks</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/ai" className="learn-more">Explore AI Solutions</a>
                    </div>

                    <div className="help-card" data-key="6" style={{ display: 'none' }}>
                        <div className="icon">
                            <img src="/assets/uploads/2026/07/Capa_1-1.svg" className="normal" alt="Consulting Scoping" />
                            <img src="/assets/uploads/2026/07/Capa_1-2.svg" className="hover" alt="Consulting Scoping Active" />
                        </div>
                        <h3><a href="/contact">Need a Clear Plan Before You Build?</a></h3>
                        <p>You know your business goal, but want senior tech advice and a clear budget before starting.</p>
                        <h4>How We Help:</h4>
                        <ul>
                            <li>2-week planning &amp; scoping sprint</li>
                            <li>Clear timeline &amp; feature roadmap</li>
                            <li>Honest, transparent pricing</li>
                        </ul>
                        <div className="border-line"></div>
                        <a href="/contact" className="learn-more">Book a Planning Call</a>
                    </div>

                </div>
                <div className="bottom-append-part">
                    <div className="btn-primary-two"><a onClick={(e) => window._viewElm?.('help-grid', 3, e.currentTarget)} href="javascript:void(0);">See All Solutions</a></div>
                </div>
            </div>
        </section>

        <section className="ai-production-loop">
            <div className="ai-left">
                <span className=""></span>
                <video preload="metadata" poster="/assets/v6.0/images/index-v10/ai-pro.webp" autoPlay muted loop playsInline>
                    <source src="/assets/v6.0/video/ai-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            <div className="ai-right">
                <div className="container">
                    <div className="ai-content">
                        <h2><em>Build Practical AI Tools</em> That Save Real Time &amp; Money</h2>
                        <p>We help businesses turn AI ideas into reliable everyday tools. From private company search to clean data pipelines, we keep your data safe while making work faster.</p>
                        <div className="ai-list">
                            <div className="ai-item active">
                                <div className="title">
                                    <h4>Generative AI &amp; Private Search</h4>
                                </div>
                                <div className="desc">
                                    <p>Build smart search tools, internal help bots, and customer support assistants powered safely by your own company files.</p>
                                </div>
                                <div className="progress"></div>
                            </div>
                            <div className="ai-item">
                                <div className="title">
                                    <h4>Smart Image &amp; Video Recognition</h4>
                                </div>
                                <div className="desc">
                                    <p>Spot product defects, check IDs, and scan visual data quickly with custom computer vision tools.</p>
                                </div>
                                <div className="progress"></div>
                            </div>
                            <div className="ai-item">
                                <div className="title">
                                    <h4>Clean Data &amp; AI Monitoring</h4>
                                </div>
                                <div className="desc">
                                    <p>Set up smooth data pipelines and ongoing AI checks so answers stay fast, accurate, and affordable.</p>
                                </div>
                                <div className="progress"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="delivery-models padding-t-120 padding-b-120">
            <div className="container">
                <div className="section-header">
                    <h2>Flexible Ways to Work With Us</h2>
                    <p>Pick the team setup that fits your budget, timeline, and internal tech team.</p>
                </div>
                <div className="models-grid">
                    <article className="model-card">
                        <div className="card-top">
                            <div className="icon-box"><img src="/assets/uploads/2026/07/Capa_1-4.svg" alt="Augmentation Model" /></div>
                            <span className="badge">ADD DEVELOPERS</span>
                        </div>
                        <h3><a href="/it-staff-augmentation-services">Team Extension</a></h3>
                        <p>Experienced developers join your daily calls, use your tools, and work alongside your staff.</p>
                        <ul>
                            <li>Pre-tested developers (1–4 specialists)</li>
                            <li>Joins your Jira, GitHub &amp; Slack right away</li>
                            <li>Managed directly by your own team leads</li>
                        </ul>
                        <div className="card-footer">
                            <p><strong>Best for:</strong> Filling skill gaps fast and meeting tight release dates.</p>
                        </div>
                    </article>
                    <article className="model-card highlighted">
                        <div className="card-top">
                            <div className="icon-box"><img src="/assets/uploads/2026/07/svg1197.svg" alt="Pod Model" /></div>
                            <span className="badge">FULL TEAM</span>
                        </div>
                        <h3>Dedicated Software Teams</h3>
                        <p>A complete agile team led by a Tech Lead that builds and delivers full features from start to finish.</p>
                        <ul>
                            <li>Full team (Tech Lead, Developers, QA, DevOps)</li>
                            <li>Clear weekly goals and quality checks</li>
                            <li>Regular demos and simple progress updates</li>
                        </ul>
                        <div className="card-footer">
                            <p><strong>Best for:</strong> Building new products, big features, or full system upgrades.</p>
                        </div>
                    </article>
                    <article className="model-card">
                        <div className="card-top">
                            <div className="icon-box"><img src="/assets/uploads/2026/07/Frame-9.svg" alt="GCC Model" /></div>
                            <span className="badge">LONG-TERM HUB</span>
                        </div>
                        <h3><a href="/offshore-software-development-center-india">India Tech Hubs (GCC)</a></h3>
                        <p>Your own dedicated long-term engineering hub in India built around your company culture.</p>
                        <ul>
                            <li>Large scalable teams (15 to 100+ engineers)</li>
                            <li>Private offices, secure networks &amp; full compliance</li>
                            <li>We handle hiring, payroll, and office setup</li>
                        </ul>
                        <div className="card-footer">
                            <p><strong>Best for:</strong> Growing companies building a permanent global tech center.</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section id="capabilities-section" className="padding-t-120 padding-b-120">
            <div className="container">
                <div className="cap-wrapper">
                    <div className="left-part">
                        <h2>What Our Teams <em>Build</em></h2>
                        <p>Techgrova engineers work across six core areas—all backed by automated testing, careful code reviews, and clean design.</p>
                        <div className="btn-primary-two white right"><a href="/services">View All Services</a></div>
                        <div className="engineering-design"></div>
                    </div>
                    <div className="right-part">
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/a9f4a373950695168b1d863ab9525b6fc44e9bc7-scaled.webp" alt="AI Engineering" /></figure>
                            <h3><a href="/ai">AI &amp; Data Tools</a></h3>
                            <p>Practical AI features and clean data pipelines built to work reliably in everyday business.</p>
                            <ul>
                                <li>Custom AI chatbots &amp; search tools</li>
                                <li><a href="/ai/custom-ai-agent-development">Automated AI task helpers</a></li>
                                <li>Fast search over company files</li>
                                <li><a href="/data-engineering">Clean, live data pipelines</a></li>
                            </ul>
                        </div>
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/40824368177416752156bacd0107ac9b7160e35e-1.webp" alt="Architecture Advisory" /></figure>
                            <h3><a href="/it-strategy-consulting-firms">Tech Planning &amp; Advice</a></h3>
                            <p>Clear technology plans that help you avoid costly mistakes and pick the right tools.</p>
                            <ul>
                                <li>System design &amp; planning</li>
                                <li>Cloud bill reviews &amp; savings</li>
                                <li><a href="/digital-transformation-services">Step-by-step upgrade plans</a></li>
                                <li>Security, SOC 2 &amp; GDPR checks</li>
                            </ul>
                        </div>
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/fdf90f27b021f40c09c6932129ea86fb733e8591-scaled.webp" alt="Custom Software" /></figure>
                            <h3><a href="/services">Custom Software</a></h3>
                            <p>Complete design and coding of secure SaaS apps, customer portals, and business tools.</p>
                            <ul>
                                <li>Subscription SaaS platforms</li>
                                <li>Clean, modular backend services</li>
                                <li>Automated daily workflows</li>
                                <li><a href="/mvp-app-development-company">Fast startup MVPs</a></li>
                            </ul>
                        </div>
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/c71d04fe276f5d7a59952d20b780575824107b7f.webp" alt="Application Development" /></figure>
                            <h3><a href="/web-application-development">Web &amp; Mobile Apps</a></h3>
                            <p>Fast, responsive web apps and smooth mobile apps built for everyday users.</p>
                            <ul>
                                <li><a href="/web-application-development">Next.js, React &amp; Vue.js web apps</a></li>
                                <li><a href="/mobile-application-development">iOS &amp; Android with Flutter &amp; React Native</a></li>
                                <li>Progressive Web Apps (PWA)</li>
                                <li>Smooth offline mobile syncing</li>
                            </ul>
                        </div>
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/563262a694d7e33680633adfa84e7109fc375a2f-scaled.webp" alt="Cloud DevOps" /></figure>
                            <h3><a href="/cloud-services">Cloud Hosting &amp; DevOps</a></h3>
                            <p>Reliable cloud setup, automated releases, and 24/7 monitoring on AWS, Azure, and Google Cloud.</p>
                            <ul>
                                <li>Automated cloud setup with Terraform</li>
                                <li>Docker &amp; Kubernetes hosting</li>
                                <li>Fast automated build &amp; deploy pipelines</li>
                                <li>Strong security &amp; live alerts</li>
                            </ul>
                        </div>
                        <div className="card">
                            <figure><img src="/assets/uploads/2026/04/885d01fdc88ba239694a2f1bed35d1f19590ee1b-scaled.webp" alt="Enterprise Integration" /></figure>
                            <h3><a href="/application-modernization">App Connections &amp; Upgrades</a></h3>
                            <p>Upgrade slow old software and connect your separate business tools so data flows cleanly.</p>
                            <ul>
                                <li>Clean REST &amp; GraphQL APIs</li>
                                <li>Live event syncing with Kafka</li>
                                <li>Upgrading old, hard-to-fix apps</li>
                                <li>ERP, CRM &amp; payment integrations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="stories-section padding-t-120 padding-b-120">
            <div className="container">
                <div className="inner-part">
                    <div className="stories-section__top">
                        <div className="stories-section__heading-wrap">
                            <h2>Recent Client Projects</h2>
                            <p>See how our software teams help businesses launch faster, work smarter, and grow reliably.</p>
                        </div>
                        <div className="btn-primary-two grey-right"><a href="/case-studies">See All Projects</a></div>
                    </div>
                    <div className="stories-section__grid">
                        <div className="story-card story-card--featured">
                            <div className="story-card__image-wrap">
                                <div className="image-part"><img src="/assets/uploads/2026/04/Frame-1707488684-6.webp" alt="High-Throughput Platform" /></div>
                            </div>
                            <div className="story-card__content">
                                <h3 className="story-card__name"><a href="/case-studies">Live Event &amp; Betting Platform</a></h3>
                                <p className="story-card__desc">Built a fast live platform handling 45,000 requests per second with 99.99% uptime, boosting repeat user activity by 48%.</p>
                                <a href="/case-studies" className="story-card__link">Read Case Study</a>
                            </div>
                        </div>
                        <div className="story-card story-card--small">
                            <div className="story-card__image-wrap">
                                <div className="image-part"><img src="/assets/uploads/2026/04/Frame-3.webp" alt="AI Clinical Platform" /></div>
                            </div>
                            <div className="story-card__content">
                                <h3 className="story-card__name"><a href="/case-studies">HIPAA-Safe AI Telehealth App</a></h3>
                                <p className="story-card__desc">Created an AI note-taking and health record tool that cut doctor paperwork time by 62%.</p>
                                <a href="/case-studies" className="story-card__link">Read Case Study</a>
                            </div>
                        </div>
                        <div className="story-card story-card--small">
                            <div className="story-card__image-wrap">
                                <div className="image-part"><img src="/assets/uploads/2026/04/Frame.webp" alt="Distributed Marketplace" /></div>
                            </div>
                            <div className="story-card__content">
                                <h3 className="story-card__name"><a href="/case-studies">Multi-Seller Booking Marketplace</a></h3>
                                <p className="story-card__desc">Built a mobile-first booking app with live location matching, safe payouts, and instant calendar updates.</p>
                                <a href="/case-studies" className="story-card__link">Read Case Study</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="cp-industry-v10" className="industries-section padding-t-120 padding-b-120">
            <div className="container">
                <div className="section-header">
                    <div className="header-text">
                        <h2>Industries We Serve</h2>
                        <p>Hands-on industry knowledge paired with clean coding to meet your compliance, speed, and growth needs.</p>
                    </div>
                    <div className="glider-nav">
                        <button className="glider-prev" aria-label="Previous Industry"><img src="/assets/v6.0/icons/arrow-right.svg" alt="" /></button>
                        <button className="glider-next" aria-label="Next Industry"><img src="/assets/v6.0/icons/arrow-right.svg" alt="" /></button>
                    </div>
                </div>
                <div className="glider-contain">
                    <div className="glider">
                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/healthcare.webp" alt="Healthcare Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">Healthcare &amp; Life Sciences</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>HIPAA &amp; FHIR Compliant Systems</h4>
                                            <p>Interoperable EHR integration, telehealth portals, and clinical decision support.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/fintech.webp" alt="FinTech Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">FinTech &amp; Digital Banking</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>PCI-DSS Compliant Finance</h4>
                                            <p>High-security payment gateways, fraud detection models, and core banking modules.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/ecom.webp" alt="Retail Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">Retail &amp; Modern Commerce</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>Headless Omnichannel Engines</h4>
                                            <p>Sub-second catalog browsing, dynamic personalization, and multi-warehouse sync.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/logistic.webp" alt="Logistics Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">Logistics &amp; Supply Chain</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>Intelligent Fleet &amp; Yard Systems</h4>
                                            <p>IoT sensor ingestion, route optimization algorithms, and automated freight tracking.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v6.0/education.webp" alt="EdTech Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">EdTech &amp; Knowledge Platforms</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>Adaptive Learning Architecture</h4>
                                            <p>LMS development, interactive live virtual classrooms, and gamified skill assessments.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/media.webp" alt="Media Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">Digital Media &amp; Streaming</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>High-Concurrency Video Platforms</h4>
                                            <p>Low-latency streaming, DRM rights management, and subscriber analytics engines.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/insurance.webp" alt="Insurance Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">InsurTech &amp; Risk Analytics</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>Automated Claims Processing</h4>
                                            <p>AI document classification, policy administration engines, and underwriting models.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="industry-item">
                            <div className="industry-card">
                                <div className="card-image"><img src="/assets/dev-img/industries-v10/hospitality.webp" alt="Travel Solutions" /></div>
                                <div className="card-body">
                                    <div className="title-wrap"><h3><a href="/services">Travel &amp; Hospitality Tech</a></h3></div>
                                    <div className="hover-content">
                                        <div className="inner-top">
                                            <h4>Unified Booking Orchestrations</h4>
                                            <p>GDS integrations, inventory engines, and contactless guest experience apps.</p>
                                        </div>
                                        <a href="/services" className="expand-btn">Learn More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <TechnologiesSection />

        <section className="insights padding-t-120 padding-b-120">
            <div className="container">
                <div className="insights__top-part">
                    <div>
                        <h2>Helpful Tech Guides &amp; Notes</h2>
                        <p>Practical tips on building scalable apps, adding AI safely, and keeping software reliable.</p>
                    </div>
                    <div className="btn-primary-two grey-right"><a href="/case-studies">Read All Guides</a></div>
                </div>
                <div id="var10-insights" className="insights__grid">

                    <div className="blog-card">
                        <div className="blog-card__image">
                            <a href="/solutions">
                                <picture><img src="/assets/blog/2026/09/Feature-Image.webp" alt="AI Assisted Engineering" /></picture>
                            </a>
                        </div>
                        <div className="blog-card__content">
                            <span>ARTIFICIAL INTELLIGENCE</span>
                            <h3><a href="/solutions">Beyond Simple Code: How AI Tools Save Real Time &amp; Money</a></h3>
                            <div className="blog-card__footer">
                                <div className="author">
                                    <img src="/assets/blog/2023/09/roy.jpg.webp" alt="Technical Fellow" />
                                    <div>
                                        <p>Marcus Vance</p>
                                        <span>Lead Architect</span>
                                    </div>
                                </div>
                                <a href="/solutions" className="read-more">Read More</a>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <div className="blog-card__image">
                            <a href="/solutions">
                                <picture><img src="/assets/blog/2026/09/feature-image-41-1.webp" alt="FinTech Compliance" /></picture>
                            </a>
                        </div>
                        <div className="blog-card__content">
                            <span>FINANCIAL SYSTEMS</span>
                            <h3><a href="/solutions">Safe Payment Apps: Simple Ways to Lock Down Security</a></h3>
                            <div className="blog-card__footer">
                                <div className="author">
                                    <img src="/assets/blog/2023/09/roy.jpg.webp" alt="Security Lead" />
                                    <div>
                                        <p>Elena Rostova</p>
                                        <span>Head of Cloud Security</span>
                                    </div>
                                </div>
                                <a href="/solutions" className="read-more">Read More</a>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <div className="blog-card__image">
                            <a href="/solutions">
                                <picture><img src="/assets/blog/2026/09/Feature-Image-43-1.webp" alt="Data Compliance" /></picture>
                            </a>
                        </div>
                        <div className="blog-card__content">
                            <span>HEALTHCARE TECH</span>
                            <h3><a href="/solutions">Upgrading Old Software Safely Without Stopping Business</a></h3>
                            <div className="blog-card__footer">
                                <div className="author">
                                    <img src="/assets/blog/2023/09/avatar_user_21_1694599309.jpg.webp" alt="Solutions Lead" />
                                    <div>
                                        <p>Arjun Mehta</p>
                                        <span>VP of Engineering</span>
                                    </div>
                                </div>
                                <a href="/solutions" className="read-more">Read More</a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <section id="testimonails-v11" className="client-feedback padding-t-120 padding-b-120">
            <div className="container">
                <div className="section-title">
                    <em>CLIENT FEEDBACK</em>
                    <h2>What Our Clients Say</h2>
                </div>

                <div className="feedback-slider swiper">
                    <div className="swiper-wrapper">

                        <div className="swiper-slide">
                            <div className="feedback-card">
                                <div className="client-image"><img src="/assets/dev-img/testimonails-v11/01.webp" alt="Client Review" /></div>
                                <div className="client-image before"><img src="/assets/dev-img/testimonails-v11/01.webp" alt="" /></div>
                                <div className="content">
                                    <p>Techgrova's autonomous engineering pod became the backbone of our release velocity. Their senior engineers joined our daily standups, challenged our architectural assumptions constructively, and shipped our core SaaS rewrite three weeks ahead of schedule. An indispensable engineering ally.</p>
                                    <div className="clint-bio">
                                        <h4>David Thorne</h4>
                                        <p>CTO, CloudMatrix Inc.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="feedback-card">
                                <div className="client-image"><img src="/assets/dev-img/testimonails-v11/02.webp" alt="Client Review" /></div>
                                <div className="client-image before"><img src="/assets/dev-img/testimonails-v11/02.webp" alt="" /></div>
                                <div className="content">
                                    <p>Building a secure, HIPAA-compliant patient communication portal requires extreme precision. The Techgrova team demonstrated deep familiarity with healthcare data governance, delivering a zero-vulnerability audit on the first penetration test.</p>
                                    <div className="clint-bio">
                                        <h4>Sarah Lindqvist</h4>
                                        <p>VP Product Engineering, BioHealth Systems</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="feedback-card">
                                <div className="client-image"><img src="/assets/dev-img/testimonails-v11/03.webp" alt="Client Review" /></div>
                                <div className="client-image before"><img src="/assets/dev-img/testimonails-v11/03.webp" alt="" /></div>
                                <div className="content">
                                    <p>What sets Techgrova apart is total transparency. Their delivery lead provided granular sprint burndown metrics, clear blockers, and proactive solutions. There were zero hidden costs or surprises from scoping to launch.</p>
                                    <div className="clint-bio">
                                        <h4>Alexander Wright</h4>
                                        <p>Founder &amp; CEO, PayFlow Global</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="feedback-card">
                                <div className="client-image"><img src="/assets/dev-img/testimonails-v11/04.webp" alt="Client Review" /></div>
                                <div className="client-image before"><img src="/assets/dev-img/testimonails-v11/04.webp" alt="" /></div>
                                <div className="content">
                                    <p>We needed to ramp up our distributed backend squad from 2 engineers to 8 within a single month. Techgrova presented matching senior profiles in 48 hours, and every developer passed our rigorous live-coding assessment on the first attempt.</p>
                                    <div className="clint-bio">
                                        <h4>Rachel Bennett</h4>
                                        <p>Director of Engineering, OmniRetail Corp</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="feedback-card">
                                <div className="client-image"><img src="/assets/dev-img/testimonails-v11/05.webp" alt="Client Review" /></div>
                                <div className="client-image before"><img src="/assets/dev-img/testimonails-v11/05.webp" alt="" /></div>
                                <div className="content">
                                    <p>Working with Techgrova felt like collaborating with our own in-house principal architects. Their code quality standards, thorough pull request documentation, and commitment to automated test coverage exceeded our domestic team benchmarks.</p>
                                    <div className="clint-bio">
                                        <h4>Tariq Al-Mansoor</h4>
                                        <p>Head of Digital Solutions, Apex Logistics</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="swiper-button-prev"></div>
                    <div className="swiper-button-next"></div>
                    <div className="swiper-pagination"></div>
                </div>
            </div>
        </section>

        <section className="faq-section-v10 padding-t-120 padding-b-120">
            <div className="container">
                <div className="inner-part">
                    <div className="faq-left">
                        <h2>Frequently Asked<br />
                            <em>Questions</em>
                        </h2>
                        <p>Clear answers about how we start projects, code ownership, security rules, and weekly updates.</p>
                    </div>
                    <div className="faq-right">
                        {faqs.map((faq, index) => (
                          <div key={index} className={`faq-item ${index === 0 ? 'active' : ''}`}>
                              <div className="faq-question">
                                  <h3>{faq.question}</h3><span className="icon"></span>
                              </div>
                              <div className="faq-answer" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                          </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <section className="contact-us-section padding-t-120 padding-b-120" id="form">
            <div className="container">
                <div className="dis-flex justify-sb">
                    <div className="left-box">
                        <div className="soc-box dis-flex items-center">
                            <a href="javascript:void(0);" onClick={() => window.consultCTA_cb?.()}>
                                <i><img src="/assets/v6.0/images/home-images/connect-01.svg" alt="Schedule" width="20" height="20" /></i>
                                <span>Book a Call</span>
                            </a>
                            <a href="mailto:connect@techgrovaglobal.com" target="_blank">
                                <i><img src="/assets/v6.0/images/home-images/connect-03.svg" alt="Email" width="20" height="20" /></i>
                                <span>Email Our Team</span>
                            </a>
                        </div>
                        <div className="award-box">
                            <p>Trusted by Growing Startups &amp; Established Companies</p>
                            <div className="row-box">
                                <div className="col-box dis-flex">
                                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-01.svg" alt="Experience" width="40" height="40" /></div>
                                    <div className="desp">
                                        <h4>20+ Years Experience</h4>
                                        <p>Reliable software delivery across 30+ industries.</p>
                                    </div>
                                </div>
                                <div className="col-box dis-flex">
                                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-02.svg" alt="Satisfaction" width="40" height="40" /></div>
                                    <div className="desp">
                                        <h4>4,500+ Projects</h4>
                                        <p>From early startup MVPs to large cloud apps.</p>
                                    </div>
                                </div>
                                <div className="col-box dis-flex">
                                    <div className="icon"><img src="/assets/v6.0/images/home-images/cont-03.svg" alt="Team" width="40" height="40" /></div>
                                    <div className="desp">
                                        <h4>700+ Developers</h4>
                                        <p>Pre-tested senior developers &amp; cloud engineers.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="client-stack">
                                <ul>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-1.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-2.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-3.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-4.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-5.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-6.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-7.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                    <li><picture><img src="/assets/dev-img/crt-icons/ico-8.svg" alt="Certified Partner" width="107" height="50" /></picture></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="right-box">
                        <form id="contact-form-section" action="/api/consultation" className="contact-form-section" encType="multipart/form-data" method="POST" onSubmit={(e) => { e.preventDefault(); window.vcCmnFormValidation?.(false); }}>
                            <div className="top-section">
                                <h2>Book a Free Project Chat</h2>
                                <p>NDA available before we talk. A senior engineer replies within 8 business hours.</p>
                            </div>
                            <div className="form-inner dis-flex">
                                <div className="form-text-cont">
                                    <div className="user-input">
                                        <label>Full Name *</label>
                                        <input type="text" autoComplete="off" id="cont_name" placeholder="Your Full Name" className="input-field" defaultValue="" name="user-name" />
                                        <small>Error Message</small>
                                    </div>
                                </div>
                                <div className="form-text-cont">
                                    <div className="user-input">
                                        <label>Corporate Email *</label>
                                        <input type="text" autoComplete="off" id="cont_email" placeholder="name@company.com" className="input-field" defaultValue="" name="user-email" />
                                        <small>Error Message</small>
                                    </div>
                                </div>
                                <div className="form-text-cont">
                                    <div className="user-input">
                                        <label>Direct Phone Number</label>
                                        <input type="hidden" id="phone_code" name="pcode" defaultValue="0" />
                                        <input type="text" autoComplete="off" className="input-field" id="cont_phpne" placeholder="+1 (555) 000-0000" defaultValue="" name="user-phone" />
                                        <small>Error Message</small>
                                    </div>
                                </div>
                                <div className="form-text-cont cont_country_section">
                                    <div className="user-input">
                                        <label>Country *</label>
                                        <input className="input-field input-skype" autoComplete="off" id="cont_country" type="text" placeholder="Select Country" defaultValue="" name="user-country" />
                                        <small>Error Message</small>
                                    </div>
                                </div>
                                <div className="form-text-cont width-full step-one-select box-selserv">
                                    <div className="user-input">
                                        <label htmlFor="select-wehelp">Primary Engineering Need *</label>
                                        <select className="wide selectize" name="we-help" id="select-wehelp" style={{ display: 'none' }} defaultValue="">
                                            <option value="" disabled>Select an engagement objective</option>
                                            <optgroup label="Dedicated Engineering Pods">
                                                <option value="dedicated_teams">Autonomous Engineering Squad (Tech Lead + Devs)</option>
                                                <option value="team_extension">Specialist Talent Augmentation (Embedded Engineers)</option>
                                                <option value="gcc_captive">Offshore Capability Center / Dedicated R&amp;D Hub</option>
                                            </optgroup>
                                            <optgroup label="Build &amp; Modernize">
                                                <option value="mvp_product_build">Greenfield Product &amp; Scalable MVP Build</option>
                                                <option value="legacy_modernization">Legacy Architecture Overhaul &amp; Cloud Migration</option>
                                            </optgroup>
                                            <optgroup label="Specialized Practices">
                                                <option value="ai_engineering">Production AI &amp; LLMOps Integration</option>
                                                <option value="data_cloud">Cloud Infrastructure &amp; DevOps Engineering</option>
                                                <option value="qa_testing">Automated Quality Engineering &amp; Security Audits</option>
                                            </optgroup>
                                            <option value="catch_all">Architectural Discovery &amp; Project Scoping</option>
                                        </select>
                                        <small>Error Message</small>
                                    </div>
                                </div>
                                <div className="form-text-cont width-full">
                                    <div className="user-input">
                                        <label>Project Brief &amp; Stack Requirements *</label>
                                        <textarea className="input-field comment-input" autoComplete="off" id="user-req" placeholder="Outline your technical goals, timeline, current stack, or team requirements..." name="user-req"></textarea>
                                        <small>Error Message</small>
                                        <div className="drop-input attachment_brw" id="uploadcontact">
                                            <div id="dropcontact"></div>
                                        </div>
                                        <div id="drop-area">
                                            <input type="file" name="files[]" id="fileElem" multiple accept="image/*,application/pdf,.psd,.zip,.docx,.xlsx,.xls,.txt" onChange={(e) => window.handleFiles?.(e.currentTarget.files)} />
                                            <button className="button" id="browse-btn" type="button" onClick={() => document.getElementById('fileElem')?.click()}>ATTACH ARCHITECTURE SPEC / RFP (OPTIONAL)</button>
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
                                <div className="qz-wrap"></div>
                                <div className="btn-container">
                                    <div className="user-input cta-btn checkout">
                                        <input type="hidden" name="Uploadedfilename" id="Uploadedfilename" defaultValue="" />
                                        <input type="hidden" id="g-recaptcha-response-footer" name="g-recaptcha-response" />
                                        <input type="hidden" name="frmqueryString" defaultValue="" />
                                        <input type="hidden" id="icp-map" name="icp-map" defaultValue="" />
                                        <input type="hidden" id="icp-node" name="icp-node" defaultValue="" />
                                        <input type="hidden" id="foo-reqtype" name="tw-reqtype" defaultValue="" />
                                        <input type="hidden" name="page_url" defaultValue="" />

                                        <div className="btn-primary-two grey-right">
                                            <input type="submit" id="submitButton" className="prime-submit" value="Submit Engineering Brief" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        {/* Dynamic CMS Full-Page Sections & Modular Components */}
        <CmsFullPage pageData={pageData} cmsSections={cmsSections} />

    </main>

    

    </>
  );
}
