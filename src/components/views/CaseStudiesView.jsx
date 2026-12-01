'use client';

import CmsFullPage from '../layout/CmsFullPage';

export default function CaseStudiesView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


  {/* Main Page Content */}
  <main>
    <section className="hero-banner">
      <div className="container">
        <div className="top-badge">
          <span className="dot"></span>
          {typeof pageData !=='undefined' && pageData.badge ? pageData.badge : 'Proven Results'}
        </div>
        <h1
          className="main-title"
          dangerouslySetInnerHTML={{
            __html: pageData?.heading ? pageData.heading : 'We don\'t just write code. <br> We deliver <span class="highlight">real results.</span>',
          }}
        />

        <p className="sub-text">
          {typeof pageData !=='undefined' && pageData.description ? pageData.description
            : 'See how Techgrova Global helps growing startups and established companies build better software and launch faster without the stress.'}
        </p>

        <div className="button-group">
          <a href={typeof pageData !== 'undefined' && pageData.ctaLink ? pageData.ctaLink : '#post-list-wrap'}
            className="btn btn-primary">
            {typeof pageData !=='undefined' && pageData.ctaText ? pageData.ctaText : 'See Client Stories'}
          </a>
        </div>
      </div>
    </section>



    <section className="case-card-section">
      <div className="container">

        <div className="filter-card">
          <div className="filter-header">
            <h2 style={{ color: '#656565' }}>Success Stories</h2>
          </div>
          <hr className="divider" />
          <div id="pr-filter" className="filter-group">
            <button className="cat-btn active">All</button>
            <button className="cat-btn" onClick={(e) => window._handleCategoryFilter?.(8, true, e.currentTarget)}>Services</button>
            <button className="cat-btn" onClick={(e) => window._handleCategoryFilter?.(12, true, e.currentTarget)}>Industries</button>
            <button className="cat-btn" onClick={(e) => window._handleCategoryFilter?.(16, true, e.currentTarget)}>Technologies</button>
          </div>
          <div id="set-chdild-filter" className="industry-scroll"></div>
        </div>
        <div id="post-list-wrap" className="inner-part-main">

          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/VAL0822.png" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">Real-Time Salon Booking Marketplace</h4>
              <p className="description">Developed a mobile-first salon booking platform with real-time availability and
                intelligent scheduling, reducing cancellations by 30%.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Flutter, Node JS, React</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/real-time-salon-booking-marketplace/" className="read-link">Read Story
                <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/VAL0823.png" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">AI-Enabled Telehealth Documentation Platform</h4>
              <p className="description">A secure telehealth platform developed with AI-driven documentation and
                multi-region deployment, reducing clinical documentation time by 60%.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Angular, Deepgram, NODE.JS, Postgresql, WebRTC</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/ai-enabled-telehealth-documentation-platform/" className="read-link">Read Story
                <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/VAL0821-1.png" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">Next-Gen Esports Betting Platform</h4>
              <p className="description">Built a secure esports betting platform, increasing user retention by 45% through
                blockchain-backed trust and community engagement.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Blockchain, MONGODB, Node JS, React JS</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/next-gen-esports-betting-platform/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/tijoree-light.webp" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">Tijoree</h4>
              <p className="description">Tijoree is a mobile and web-based financial platform that combines investment,
                banking, and education in one ecosystem.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Firebase, Flutter, NODE.JS, React.js, REST &amp; GraphQL APIs</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/tijoree/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/trifundit-dark.webp" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">TriFundit</h4>
              <p className="description">TriFundit is a web app that links everyday endurance activities to charitable
                giving via per‑mile sponsorships charged monthly, turning workouts...</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">BullMQ, Fitbit, Garmin, GitHub Actions, Google Fit, MSW, Neon Postgres,
                    Next.js App Router, OAuth (Strava, OpenTelemetry, Oura), Peloton, Playwright, Prisma, React Server
                    Components, Sentry, Server Actions, Stripe, Typescript, Upstash Redis, Vercel Edge, Vitest</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/trifundit/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/nobelpage-dark.webp" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">NobelPage</h4>
              <p className="description">NobelPage is a professional networking platform designed to empower talent by
                emphasizing skills over bias.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Firebase, Flutter, NODE.JS, React.js, REST &amp; GraphQL APIs</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/nobelpage/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/church-light.webp" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">ChurchSocial.ai</h4>
              <p className="description">ChurchSocial.ai (formerly Discipls.io) is a SaaS platform that helps churches turn
                sermons into short‑form clips, generate branded graphics, schedule posts,...</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">AWS S3, BullMQ, Clerk, Cloudinary, GA4, GitHub Actions, MSW, Neon Postgres,
                    Next.js 15, Node Lambdas, OpenTelemetry, Playwright, PostHog, Prisma, React Server Components,
                    Sentry, Tailwind CSS, Typescript, Upstash Redis, Vercel Edge, Vitest</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/churchsocial-ai/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/Hersheys-thumbnail.png" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">Hershey’s</h4>
              <p className="description">Transformed Hershey's Digital Experience with AEM</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">AEM, Akamai CDN, Git, HTML/CSS/JS, JAVA, Jenkins, Sightly (HTL)</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/hersheys/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <img src="/assets/case-studies/Costco.png" alt="" />

            </div>
            <div className="card-body">
              <div className="underline"></div>
              {/* <div className="meta-row"><span className="company-name">Learnfast Edtech</span><span className="timeline">Ongoing</span></div> */}
              <h4 className="project-title">Costco</h4>
              <p className="description">How Costco boosted conversions with a modern PWA.</p>
              <div className="stats-grid">
                <div>
                  <span className="stat-val">Core tech</span>
                  <span className="stat-label">Gatsby.js, GraphQL, React.js, Redux</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar-group">
                {/* <div className="avatar"></div>
      <div className="avatar"></div>
      <div className="avatar">+8</div> */}
              </div>

              <a href="/case-studies/costco/" className="read-link">Read Story <span>→</span></a>
            </div>
          </div>
        </div>
      </div>

      <div className="load-more-section" id="load-more-wrap" data-page="1" data-total="216" data-per-page="9">
        <p id="load-more-text"></p>
        <div className="progress-bar">
          <div className="progress" id="load-more-progress"></div>
        </div>
        <button className="btn btn-secondary" id="load-more-btn">Load More Success Stories</button>
      </div>

    </section>

    {/* Dynamic CMS Full-Page Sections & Modular Components */}
    <CmsFullPage pageData={pageData} cmsSections={cmsSections} />
  </main>

  {/* Global Footer */}
  
    </>
  );
}
