export default function Header({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>
<header className="nav nav-v9" id="nav">
  <nav className="nav__bar" aria-label="Primary">
    {/* LOGO PLACEHOLDER → replace .logo contents with production brand asset. See README §3. */}
    <a className="logo" href="/" data-placeholder="logo" aria-label="Techgrova Global — Home">
      <img src="/assets/dev-img/techgrova-logo.png" alt="Techgrova Global Logo" width="240" height="72"
        className="site-logo-dark" style={{ height: '56px', width: 'auto', maxWidth: '260px', objectFit: 'contain' }} />
      <img src="/assets/dev-img/techgrova-logo-light.png" alt="Techgrova Global Logo" width="240" height="72"
        className="site-logo-light" style={{ height: '56px', width: 'auto', maxWidth: '260px', objectFit: 'contain' }} />
    </a>

    <div className="nav__links">
      <a className={`nav-direct-link trigger ${typeof currentPath !== 'undefined' && currentPath.startsWith('/services') ? 'is-active' : ''}`} data-panel="p-services" href="/services" aria-expanded="false" aria-controls="p-services">Services <svg
          className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            strokeLinejoin="round"></path>
        </svg></a>
      <a className={`nav-direct-link trigger ${typeof currentPath !== 'undefined' && (currentPath.startsWith('/solutions') || currentPath.startsWith('/ai')) ? 'is-active' : ''}`} data-panel="p-solutions" href="/solutions" aria-expanded="false" aria-controls="p-solutions">Solutions <svg
          className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            strokeLinejoin="round"></path>
        </svg></a>
      <a className={`nav-direct-link trigger ${typeof currentPath !== 'undefined' && currentPath.startsWith('/hire') ? 'is-active' : ''}`} data-panel="p-hire" href="/hire" aria-expanded="false" aria-controls="p-hire">Hire &amp; Teams <svg
          className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            strokeLinejoin="round"></path>
        </svg></a>
      <a className={`nav-direct-link standalone ${typeof currentPath !== 'undefined' && currentPath.startsWith('/case-studies') ? 'is-active' : ''}`} href="/case-studies">Case Studies</a>
      <a className={`nav-direct-link trigger ${typeof currentPath !== 'undefined' && currentPath.startsWith('/about') ? 'is-active' : ''}`} data-panel="p-company" href="/about" aria-expanded="false" aria-controls="p-company">Company <svg
          className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            strokeLinejoin="round"></path>
        </svg></a>
    </div>

    <div className="nav__spacer"></div>

    <div className="search" id="search-trigger" role="button" tabIndex="0" aria-label="Search">
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6"></circle>
        <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"></path>
      </svg>
      <span className="search__txt">Search or describe…</span>
      <span className="kbd">⌘K</span>
    </div>
    <div className="get-connect">
      <a href="/contact" className="btn-circle" aria-label="Contact Us">
        <span className="text" data-text="Contact Us"></span>
        <span className="circle"><img src="/assets/v6.0/images/index-v10/move-right.svg" alt="" /></span>
      </a>
    </div>
    <button className="mobile-search-btn" id="mobile-search-trigger" type="button" aria-label="Search">
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.7"></circle>
        <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"></path>
      </svg>
    </button>
    <button className="hamb" id="hamb" type="button" aria-label="Open menu"
      aria-expanded="false"><span></span><span></span><span></span></button>
  </nav>

  {/* ═══ PANEL: SERVICES ═══ */}
  <div className="panel" id="p-services" role="region" aria-label="Services">
    <div className="panel__inner">
      <div className="band rv">
        <div className="band__top">
          <div className="band__eyebrow">Services</div>
        </div>

      </div>
      <div className="cols">
        <div className="col rv">
          <span className="col__head">AI &amp; Automation</span>
          <ul>
            <li><a className="lnk" href="/ai/consulting-services-company"><span className="dot"></span>AI Consulting</a></li>
            <li><a className="lnk" href="/ai/ai-augmented-software-development"><span className="dot"></span>AI-Augmented
                Development</a></li>
            <li><a className="lnk" href="/ai/generative-ai-services"><span className="dot"></span>Generative AI &amp; LLMs</a>
            </li>
            <li><a className="lnk" href="/ai/custom-ai-agent-development"><span className="dot"></span>AI Agents &amp;
                Automation</a></li>
            <li><a className="lnk" href="/ai/production-assurance"><span className="dot"></span>Production Assurance</a></li>
          </ul>
          <a className="viewall-col" href="/ai">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Product Engineering</span>
          <ul>
            <li><a className="lnk" href="/custom-software-development-services-company"><span className="dot"></span>Custom
                Software Development</a></li>
            <li><a className="lnk" href="/web-application-development"><span className="dot"></span>Web App Development</a></li>
            <li><a className="lnk" href="/mobile-application-development"><span className="dot"></span>Mobile App
                Development</a></li>
            <li><a className="lnk" href="/mvp-app-development-company"><span className="dot"></span>MVP Development</a></li>
            <li><a className="lnk" href="/outsource-software-product-development-services"><span className="dot"></span>SaaS
                Development</a></li>
            <li><a className="lnk" href="/product-ui-ux-design"><span className="dot"></span>UI/UX &amp; Product Design</a></li>
          </ul>
          <a className="viewall-col" href="/services/product-engineering">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Data &amp; Cloud</span>
          <ul>
            <li><a className="lnk" href="/data-engineering"><span className="dot"></span>Data Engineering</a></li>
            <li><a className="lnk" href="/data/analytics"><span className="dot"></span>Analytics &amp; BI</a></li>
            <li><a className="lnk" href="/data/warehouse"><span className="dot"></span>Data Warehouse</a></li>
            <li><a className="lnk" href="/cloud-services/cloud-migration"><span className="dot"></span>Cloud Migration</a></li>
            <li><a className="lnk" href="/cloud-services/devops-automation"><span className="dot"></span>DevOps &amp;
                DevSecOps</a></li>
          </ul>
          <a className="viewall-col" href="/cloud-services">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Enterprise &amp; ERP</span>
          <ul>
            <li><a className="lnk" href="/salesforce"><span className="dot"></span>Salesforce</a></li>
            <li><a className="lnk" href="/hire/sap-developers"><span className="dot"></span>SAP</a></li>
            <li><a className="lnk" href="/services/servicenow-development"><span className="dot"></span>ServiceNow</a></li>
            <li><a className="lnk" href="/services/microsoft/dynamics"><span className="dot"></span>Microsoft Dynamics</a></li>
            <li><a className="lnk" href="/services/system-integration"><span className="dot"></span>System Integration</a></li>
          </ul>
          <a className="viewall-col" href="/enterprise-software-development-services">View all <span
              className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Modernise &amp; Advisory</span>
          <ul>
            <li><a className="lnk" href="/application-modernization"><span className="dot"></span>Legacy Modernisation</a></li>
            <li><a className="lnk" href="/digital-transformation-services"><span className="dot"></span>Digital
                Transformation</a></li>
            <li><a className="lnk" href="/it-strategy-consulting-firms"><span className="dot"></span>Technology Consulting</a>
            </li>
            <li><a className="lnk" href="/services/cybersecurity"><span className="dot"></span>Cybersecurity &amp; Pen
                Testing</a></li>
            <li><a className="lnk" href="/services/quality-engineering"><span className="dot"></span>Quality Engineering</a>
            </li>
          </ul>
          <a className="viewall-col" href="/modernization-services">View all <span className="arr">→</span></a>
        </div>
      </div>

      {/* Second Row: IT Sales & Business Development */}
      <div className="band rv" style={{ marginTop: '24px', paddingTop: '14px', borderTop: '1px solid var(--bd)' }}>
        <div className="band__top">
          <div className="band__eyebrow">IT Sales &amp; Business Development</div>
        </div>
      </div>
      <div className="cols">
        <div className="col rv">
          <span className="col__head">Upwork &amp; Bidding</span>
          <ul>
            <li><a className="lnk" href="/services/upwork-agency-profile"><span className="dot"></span>Upwork Agency &amp; Profile</a></li>
            <li><a className="lnk" href="/services/custom-proposal-writing"><span className="dot"></span>Custom Proposal Writing</a></li>
            <li><a className="lnk" href="/services/rfp-bid-management"><span className="dot"></span>RFP &amp; Bid Management</a></li>
            <li><a className="lnk" href="/services/freelance-portal-growth"><span className="dot"></span>Freelance Portal Growth</a></li>
            <li><a className="lnk" href="/services/jss-review-retention"><span className="dot"></span>JSS &amp; Review Retention</a></li>
          </ul>
          <a className="viewall-col" href="/services/upwork-bidding">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">LinkedIn &amp; Social</span>
          <ul>
            <li><a className="lnk" href="/services/linkedin-lead-gen"><span className="dot"></span>LinkedIn Lead Gen</a></li>
            <li><a className="lnk" href="/services/b2b-prospecting-icp"><span className="dot"></span>B2B Prospecting &amp; ICP</a></li>
            <li><a className="lnk" href="/services/sales-navigator-outreach"><span className="dot"></span>Sales Navigator Outreach</a></li>
            <li><a className="lnk" href="/services/executive-thought-leadership"><span className="dot"></span>Executive Thought Leadership</a></li>
            <li><a className="lnk" href="/services/warm-inmail-sequences"><span className="dot"></span>Warm InMail Sequences</a></li>
          </ul>
          <a className="viewall-col" href="/services/linkedin-sales">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Cold Outreach &amp; Email</span>
          <ul>
            <li><a className="lnk" href="/services/targeted-b2b-list-building"><span className="dot"></span>Targeted B2B List Building</a></li>
            <li><a className="lnk" href="/services/cold-email-strategy"><span className="dot"></span>Cold Email Strategy</a></li>
            <li><a className="lnk" href="/services/email-deliverability-warmup"><span className="dot"></span>Deliverability &amp; Warmup</a></li>
            <li><a className="lnk" href="/services/multichannel-follow-ups"><span className="dot"></span>Multi-Channel Follow-ups</a></li>
            <li><a className="lnk" href="/services/discovery-call-booking"><span className="dot"></span>Discovery Call Booking</a></li>
          </ul>
          <a className="viewall-col" href="/services/cold-outreach">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">IT Presales &amp; Deals</span>
          <ul>
            <li><a className="lnk" href="/services/technical-discovery-calls"><span className="dot"></span>Technical Discovery Calls</a></li>
            <li><a className="lnk" href="/services/rfp-sow-preparation"><span className="dot"></span>RFP &amp; SOW Preparation</a></li>
            <li><a className="lnk" href="/services/architecture-pitch-decks"><span className="dot"></span>Architecture Pitch Decks</a></li>
            <li><a className="lnk" href="/services/value-pricing-estimates"><span className="dot"></span>Value Pricing &amp; Estimates</a></li>
            <li><a className="lnk" href="/services/deal-closing-negotiation"><span className="dot"></span>Deal Closing &amp; Negotiation</a></li>
          </ul>
          <a className="viewall-col" href="/services/it-presales">View all <span className="arr">→</span></a>
        </div>
        <div className="col rv">
          <span className="col__head">Platforms &amp; Channels</span>
          <ul>
            <li><a className="lnk" href="/services/clutch-goodfirms-growth"><span className="dot"></span>Clutch &amp; GoodFirms Growth</a></li>
            <li><a className="lnk" href="/services/tech-partner-ecosystems"><span className="dot"></span>Tech Partner Ecosystems</a></li>
            <li><a className="lnk" href="/services/hubspot-crm-funnels"><span className="dot"></span>HubSpot &amp; CRM Funnels</a></li>
            <li><a className="lnk" href="/services/account-based-marketing"><span className="dot"></span>Account-Based Marketing</a></li>
            <li><a className="lnk" href="/services/dedicated-sdr-bdr-teams"><span className="dot"></span>Dedicated SDR / BDR Teams</a></li>
          </ul>
          <a className="viewall-col" href="/services/channel-sales">View all <span className="arr">→</span></a>
        </div>
      </div>
    </div>
    <div className="panel__foot">
      <span className="lead"><b>Not sure where to start?</b> Project Scoping is a quick 2–4 week plan that
        maps out your build before you commit.</span>
      <span className="push"></span>
      <a className="btn2" href="/contact">Plan Your Project <span className="arr">→</span></a>
    </div>
  </div>

  {/* ═══ PANEL: SOLUTIONS ═══ */}
  <div className="panel" id="p-solutions" role="region" aria-label="Solutions">
    <div className="panel__inner">
      <div className="band rv">
        <div className="band__top">
          <div className="band__eyebrow">Solutions</div>
        </div>
        <div className="band__lead">
          <span className="band__h">Start where you are.</span>
          <span className="band__p">A clear path for every stage — from first MVP to full-scale software.</span>
        </div>
      </div>
      <div className="sol-wrap">
        <div className="sols rv">
          <a className="sol" href="/solutions/ship-your-roadmap"><span className="sol__icon" aria-hidden="true"><svg width="18"
                height="18" viewBox="0 0 20 20" fill="none">
                <path d="M3 15l5-8 4 5 5-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                  strokeLinejoin="round"></path>
              </svg></span><span><span className="sol__eyebrow">Software Product</span>
              <h3>Ship Your Roadmap</h3>
              <p>Behind a deadline — ship faster with senior engineers.</p>
            </span></a>
          <a className="sol" href="/solutions/build-your-product"><span className="sol__icon" aria-hidden="true"><svg width="18"
                height="18" viewBox="0 0 20 20" fill="none">
                <path d="M14 3l3 3-9.5 9.5L4 17l1.5-3.5L15 4z" stroke="currentColor" strokeWidth="1.7"
                  strokeLinejoin="round"></path>
              </svg></span><span><span className="sol__eyebrow">Founder, Funded</span>
              <h3>Build Your Product</h3>
              <p>A clear vision and capital, but no team yet.</p>
            </span></a>
          <a className="sol" href="/application-modernization"><span className="sol__icon" aria-hidden="true"><svg width="18"
                height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 2l7 3v5c0 4.5-3 7.5-7 8.5C6 17.5 3 14.5 3 10V5l7-3z" stroke="currentColor"
                  strokeWidth="1.7" strokeLinejoin="round"></path>
              </svg></span><span><span className="sol__eyebrow">Established Business</span>
              <h3>Modernise Legacy Systems</h3>
              <p>Evolve a revenue-critical system without downtime.</p>
            </span></a>
          <a className="sol" href="/offshore-software-development-center-india"><span className="sol__icon"
              aria-hidden="true"><svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M3 17V8l7-5 7 5v9M8 17v-5h4v5" stroke="currentColor" strokeWidth="1.7"
                  strokeLinejoin="round"></path>
              </svg></span><span><span className="sol__eyebrow">GCC / Captive</span>
              <h3>Scale Your India Centre</h3>
              <p>Grow your captive arm, governed to HQ standards.</p>
            </span></a>
          <a className="sol" href="/solutions/build-your-mvp"><span className="sol__icon" aria-hidden="true"><svg width="18"
                height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 3a5 5 0 015 5c0 2-1.2 3.4-2.4 4.4l-.6 2.6H8l-.6-2.6C6.2 11.4 5 10 5 8a5 5 0 015-5zM8 17h4"
                  stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"></path>
              </svg></span><span><span className="sol__eyebrow">Early Stage</span>
              <h3>Build Your MVP</h3>
              <p>Concept to a working first version, validated fast.</p>
            </span></a>
          <a className="sol sol--accent" href="/solutions/ai-built-rescue"><span className="sol__icon" aria-hidden="true"><svg
                width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.6"></circle>
                <path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3" stroke="currentColor" strokeWidth="1.6"
                  strokeLinecap="round"></path>
              </svg></span><span><span className="sol__eyebrow">AI-Built</span>
              <h3>AI-Built Rescue</h3>
              <p>Built with AI tools and hitting scaling or audit walls.</p>
            </span></a>
        </div>
        <div className="siderail rv">
          <div className="siderail__head">Not sure where to start</div>
          <ul>
            <li><a className="lnk" href="/solutions/project-scoping"><span className="dot"></span>Project Scoping</a></li>
          </ul>
          <div className="siderail__head">By industry</div>
          <div className="chips">
            <a className="chip" href="/industries/fintech/bfsi">FinTech &amp; BFSI</a><a className="chip"
              href="/industries/healthcare">Healthcare</a><a className="chip" href="/industries/insurance">Insurance</a><a
              className="chip" href="/industries/retail-ecommerce">eCommerce</a><a className="chip"
              href="/industries/edtech">EdTech</a><a className="chip" href="/industries/logistics">Logistics</a>
          </div>
        </div>
      </div>
    </div>
    <div className="panel__foot">
      <span className="lead"><b>Unsure which fits?</b> Project Scoping is the universal first step.</span>
      <span className="push"></span>
      <a className="btn2" href="/solutions/project-scoping">Start Project Scoping <span className="arr">→</span></a>
    </div>
  </div>

  {/* ═══ PANEL: HIRE & TEAMS ═══ */}
  <div className="panel" id="p-hire" role="region" aria-label="Hire and Teams">
    <div className="panel__inner">
      <div className="band rv">
        <div className="band__top">
          <div className="band__eyebrow">Hire &amp; Teams</div>
          <a className="band__viewall" href="/hire-developers">Browse all 60+ roles <span className="arr">→</span></a>
        </div>
        <div className="band__lead">
          <span className="band__h">Pre-tested developers, ready from day one.</span>
          <span className="band__p">Senior developers shortlisted for your team in 48 hours.</span>
        </div>
      </div>
      <div className="cols">
        <div className="col rv"><span className="col__head">Frontend &amp; Mobile</span>
          <ul>
            <li><a className="lnk" href="/hire-developers/hire-reactjs-developers"><span className="dot"></span>React
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-react-native-developers"><span className="dot"></span>React
                Native Developers</a></li>
            <li><a className="lnk" href="/hire-developers/angular"><span className="dot"></span>Angular Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-vuejs-developers"><span className="dot"></span>Vue.js
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-android-developers"><span className="dot"></span>Android
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-flutter-developers"><span className="dot"></span>Flutter
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-ios-developers"><span className="dot"></span>iOS Developers</a>
            </li>
          </ul>
        </div>
        <div className="col rv"><span className="col__head">Backend &amp; Full-Stack</span>
          <ul>
            <li><a className="lnk" href="/hire-developers/hire-php-developers"><span className="dot"></span>PHP Developers</a>
            </li>
            <li><a className="lnk" href="/hire-developers/hire-python-developers"><span className="dot"></span>Python
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-java-developers"><span className="dot"></span>Java Developers</a>
            </li>
            <li><a className="lnk" href="/hire-developers/hire-dotnet-developers"><span className="dot"></span>.NET
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-full-stack-developers"><span className="dot"></span>Full-Stack
                Developers</a></li>
            <li><a className="lnk" href="/hire-developers/golang-web"><span className="dot"></span>Go Developers</a></li>
            <li><a className="lnk" href="/hire-developers/hire-nodejs-developers"><span className="dot"></span>Node.js
                Developers</a></li>
          </ul>
        </div>
        <div className="col rv">
          <span className="col__head">AI, Cloud &amp; QA</span>
          <ul>
            <li><a className="lnk" href="/hire-developers/hire-ai-engineers"><span className="dot"></span>AI Engineers</a></li>
            <li><a className="lnk" href="/hire-developers/azure"><span className="dot"></span>Azure Engineers</a></li>
            <li><a className="lnk" href="/hire-developers/salesforce"><span className="dot"></span>Salesforce Developers</a>
            </li>
            <li><a className="lnk" href="/hire/sap-developers"><span className="dot"></span>SAP Consultants</a></li>
            <li><a className="lnk" href="/hire-developers/hire-aws-developers"><span className="dot"></span>AWS Engineers</a>
            </li>
            <li><a className="lnk" href="/hire/data-engineers"><span className="dot"></span>Data Engineers</a></li>
            <li><a className="lnk" href="/hire-developers/devops"><span className="dot"></span>DevOps Engineers</a></li>
            <li><a className="lnk" href="/hire-developers/software-qa-testers-india"><span className="dot"></span>QA
                Engineers</a></li>
          </ul>
        </div>
        <div className="col rv">
          <span className="col__head">Engagement Models</span>
          <ul>
            <li><a className="lnk" href="/it-staff-augmentation-services"><span className="dot"></span>Team Extension</a></li>
            <li><a className="lnk" href="/dedicated-development-teams/product-pods"><span className="dot"></span>Delivery
                Pods</a></li>
            <li><a className="lnk" href="/offshore-software-development-center-india"><span className="dot"></span>Development
                Centres</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="panel__foot">
      <span className="lead"><b>Know the stack you need?</b> Get matched to pre-vetted engineers in days.</span>
      <span className="push"></span>
      <a className="btn2" href="/contact">Get Matched <span className="arr">→</span></a>
    </div>
  </div>

  {/* ═══ PANEL: COMPANY ═══ */}
  <div className="panel" id="p-company" role="region" aria-label="Company">
    <div className="panel__inner">
      <div className="band rv">
        <div className="band__top">
          <div className="band__eyebrow">Company</div>
          <a className="band__viewall" href="/about">About Techgrova Global <span className="arr">→</span></a>
        </div>
        <div className="band__lead">
          <span className="band__h">Over 20 years of software that ships on time.</span>
          <span className="band__p">ISO 27001 · CMMi Level 3 certified engineering teams.</span>
        </div>
      </div>
      <div className="cols">
        <div className="col rv"><span className="col__head">About Techgrova Global</span>
          <ul>
            <li><a className="lnk" href="/company/how-we-work"><span className="dot"></span>How We Work</a></li>
            <li><a className="lnk" href="/gdpr-compliance"><span className="dot"></span>Security &amp; Compliance</a></li>
            <li><a className="lnk" href="/in-media"><span className="dot"></span>Credentials &amp; Awards</a></li>
            <li><a className="lnk" href="/about"><span className="dot"></span>Life at Techgrova Global</a></li>
            <li><a className="lnk" href="/company/careers"><span className="dot"></span>Careers</a></li>
          </ul>
        </div>
        <div className="col rv"><span className="col__head">Case Studies &amp; Proof</span>
          <ul>
            <li><a className="lnk" href="/case-studies"><span className="dot"></span>Case Studies</a></li>
            <li><a className="lnk" href="/company/clients"><span className="dot"></span>Client Reviews</a></li>
          </ul>
        </div>
        <div className="col rv"><span className="col__head">Guides &amp; Insights</span>
          <ul>
            <li><a className="lnk" href="/blog"><span className="dot"></span>Blog</a></li>
            <li><a className="lnk" href="/partnership-program"><span className="dot"></span>Partner Programme</a></li>
            <li><a className="lnk" href="/contact"><span className="dot"></span>Contact Us</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="panel__foot">
      <span className="trust-foot"><span><b><i>4.8</i> on Clutch</b> across <i>19k+</i> reviews</span><span
          className="sep"></span><span>ISO 27001</span><span className="sep"></span><span>CMMi Level 3</span><span
          className="sep"></span><span>NASSCOM member</span></span>
      <span className="push"></span>
      <a className="btn2" href="/contact">Talk to Us <span className="arr">→</span></a>
    </div>
  </div>
</header>
<div className="cmdk" id="cmdk" role="dialog" aria-modal="true" aria-label="Search">
  <div className="cmdk__scrim" data-cmdk-close=""></div>
  <div className="cmdk__box" role="combobox" aria-expanded="true" aria-haspopup="listbox" aria-controls="cmdk-results">
    <div className="cmdk__head">
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6"></circle>
        <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"></path>
      </svg>
      <input className="cmdk__input" id="cmdk-input" type="text" placeholder="Search services, solutions, roles, pages…"
        autoComplete="off" spellCheck="false" aria-label="Search" aria-autocomplete="list" aria-controls="cmdk-results" />
      <span className="cmdk__esc">Esc</span>
    </div>
    <div className="cmdk__results" id="cmdk-results" role="listbox" aria-label="Search results"></div>
    <div className="cmdk__empty" id="cmdk-empty" style={{ display: 'none' }}>No results for "<span id="cmdk-empty-q"></span>"</div>
    <div className="cmdk__foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd>
        open</span><span><kbd>esc</kbd> close</span></div>
  </div>
</div>
<div className="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
  <div className="drawer__hd">
    <a className="logo" href="/" aria-label="Techgrova Global — Home">
      <img src="/assets/dev-img/techgrova-logo-light.png" alt="Techgrova Global Logo" width="220" height="66"
        className="site-logo-light" style={{ height: '48px', width: 'auto', maxWidth: '230px', objectFit: 'contain' }} />
    </a>
    <button className="drawer__close" id="drawer-close" aria-label="Close menu"><svg width="20" height="20"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M18 6L6 18M6 6l12 12"></path>
      </svg></button>
  </div>
  <div className="drawer__scroll">
    <div className="drawer__search-wrap">
      <button type="button" className="drawer__search" id="drawer-search-trigger" aria-label="Search">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6"></circle>
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"></path>
        </svg>
        <span>Search services, solutions, roles…</span>
      </button>
    </div>
    <button className="acc" data-acc="m-services" aria-expanded="false">Services <svg viewBox="0 0 16 16" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 6l4 4 4-4"></path>
      </svg></button>
    <div className="acc-body" id="m-services">
      <div className="acc-sub">AI &amp; Automation <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/ai/consulting-services-company">AI Consulting</a>
        <a href="/ai/ai-augmented-software-development">AI-Augmented Development</a>
        <a href="/ai/generative-ai-services">Generative AI &amp; LLMs</a>
        <a href="/ai/custom-ai-agent-development">AI Agents &amp; Automation</a>
        <a href="/ai/production-assurance">Production Assurance</a>
      </div>
      <div className="acc-sub">Product Engineering <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/custom-software-development-services-company">Custom Software Development</a>
        <a href="/web-application-development">Web App Development</a>
        <a href="/mobile-application-development">Mobile App Development</a>
        <a href="/mvp-app-development-company">MVP Development</a>
        <a href="/outsource-software-product-development-services">SaaS Development</a>
        <a href="/product-ui-ux-design">UI/UX &amp; Product Design</a>
      </div>
      <div className="acc-sub">Data &amp; Cloud <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/data-engineering">Data Engineering</a>
        <a href="/data/analytics">Analytics &amp; BI</a>
        <a href="/data/warehouse">Data Warehouse</a>
        <a href="/cloud-services/cloud-migration">Cloud Migration</a>
        <a href="/cloud-services/devops-automation">DevOps &amp; DevSecOps</a>
      </div>
      <div className="acc-sub">Enterprise &amp; ERP <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/salesforce">Salesforce</a>
        <a href="/hire/sap-developers">SAP</a>
        <a href="/services/servicenow-development">ServiceNow</a>
        <a href="/services/microsoft/dynamics">Microsoft Dynamics</a>
        <a href="/services/system-integration">System Integration</a>
      </div>
      <div className="acc-sub">Modernise &amp; Advisory <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/modernization-services">Legacy Modernisation</a>
        <a href="/digital-transformation-services">Digital Transformation</a>
        <a href="/it-strategy-consulting-firms">Technology Consulting</a>
        <a href="/services/cybersecurity">Cybersecurity &amp; Pen Testing</a>
        <a href="/services/quality-engineering">Quality Engineering</a>
      </div>
      <div className="acc-sub">Upwork &amp; Bidding <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/services/upwork-agency-profile">Upwork Agency &amp; Profile</a>
        <a href="/services/custom-proposal-writing">Custom Proposal Writing</a>
        <a href="/services/rfp-bid-management">RFP &amp; Bid Management</a>
        <a href="/services/freelance-portal-growth">Freelance Portal Growth</a>
        <a href="/services/jss-review-retention">JSS &amp; Review Retention</a>
        <a className="acc-all" href="/services/upwork-bidding">View Upwork Hub →</a>
      </div>
      <div className="acc-sub">LinkedIn &amp; Social <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/services/linkedin-lead-gen">LinkedIn Lead Gen</a>
        <a href="/services/b2b-prospecting-icp">B2B Prospecting &amp; ICP</a>
        <a href="/services/sales-navigator-outreach">Sales Navigator Outreach</a>
        <a href="/services/executive-thought-leadership">Executive Thought Leadership</a>
        <a href="/services/warm-inmail-sequences">Warm InMail Sequences</a>
        <a className="acc-all" href="/services/linkedin-sales">View LinkedIn Hub →</a>
      </div>
      <div className="acc-sub">Cold Outreach &amp; Email <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/services/targeted-b2b-list-building">Targeted B2B List Building</a>
        <a href="/services/cold-email-strategy">Cold Email Strategy</a>
        <a href="/services/email-deliverability-warmup">Deliverability &amp; Warmup</a>
        <a href="/services/multichannel-follow-ups">Multi-Channel Follow-ups</a>
        <a href="/services/discovery-call-booking">Discovery Call Booking</a>
        <a className="acc-all" href="/services/cold-outreach">View Cold Outreach Hub →</a>
      </div>
      <div className="acc-sub">IT Presales &amp; Deals <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/services/technical-discovery-calls">Technical Discovery Calls</a>
        <a href="/services/rfp-sow-preparation">RFP &amp; SOW Preparation</a>
        <a href="/services/architecture-pitch-decks">Architecture Pitch Decks</a>
        <a href="/services/value-pricing-estimates">Value Pricing &amp; Estimates</a>
        <a href="/services/deal-closing-negotiation">Deal Closing &amp; Negotiation</a>
        <a className="acc-all" href="/services/it-presales">View Presales Hub →</a>
      </div>
      <div className="acc-sub">Platforms &amp; Channels <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/services/clutch-goodfirms-growth">Clutch &amp; GoodFirms Growth</a>
        <a href="/services/tech-partner-ecosystems">Tech Partner Ecosystems</a>
        <a href="/services/hubspot-crm-funnels">HubSpot &amp; CRM Funnels</a>
        <a href="/services/account-based-marketing">Account-Based Marketing</a>
        <a href="/services/dedicated-sdr-bdr-teams">Dedicated SDR / BDR Teams</a>
        <a className="acc-all" href="/services/channel-sales">View Channels Hub →</a>
      </div>
    </div>
    <button className="acc" data-acc="m-solutions" aria-expanded="false">Solutions <svg viewBox="0 0 16 16" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 6l4 4 4-4"></path>
      </svg></button>
    <div className="acc-body" id="m-solutions">
      <div className="acc-sub">Start with your goal <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/solutions/ship-your-roadmap">Ship Your Roadmap</a>
        <a href="/solutions/build-your-product">Build Your Product</a>
        <a href="/application-modernization">Modernise Legacy Systems</a>
        <a href="/offshore-software-development-center-india">Scale Your India Centre</a>
        <a href="/solutions/build-your-mvp">Build Your MVP</a>
        <a href="/solutions/ai-built-rescue">AI-Built Rescue</a>
      </div>
      <div className="acc-sub">Not sure where to start <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/solutions/project-scoping">Project Scoping</a>
      </div>

      <a href="/contact">Transparent Pricing &amp; Engagements</a>
      <div className="acc-sub">By industry <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/industries/fintech/bfsi">FinTech &amp; BFSI</a>
        <a href="/industries/healthcare">Healthcare</a>
        <a href="/industries/insurance">Insurance</a>
        <a href="/industries/retail-ecommerce">eCommerce</a>
        <a href="/industries/edtech">EdTech</a>
        <a href="/industries/logistics">Logistics</a>
      </div>
    </div>
    <button className="acc" data-acc="m-hire" aria-expanded="false">Hire &amp; Teams <svg viewBox="0 0 16 16" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 6l4 4 4-4"></path>
      </svg></button>
    <div className="acc-body" id="m-hire">
      <div className="acc-sub">Frontend &amp; Mobile <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/hire-developers/hire-reactjs-developers">React Developers</a>
        <a href="/hire-developers/hire-react-native-developers">React Native Developers</a>
        <a href="/hire-developers/angular">Angular Developers</a>
        <a href="/hire-developers/hire-vuejs-developers">Vue.js Developers</a>
        <a href="/hire-developers/hire-android-developers">Android Developers</a>
        <a href="/hire-developers/hire-flutter-developers">Flutter Developers</a>
        <a href="/hire-developers/hire-ios-developers">iOS Developers</a>
      </div>
      <div className="acc-sub">Backend &amp; Full-Stack <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/hire-developers/hire-php-developers">PHP Developers</a>
        <a href="/hire-developers/hire-python-developers">Python Developers</a>
        <a href="/hire-developers/hire-java-developers">Java Developers</a>
        <a href="/hire-developers/hire-dotnet-developers">.NET Developers</a>
        <a href="/hire-developers/hire-full-stack-developers">Full-Stack Developers</a>
        <a href="/hire-developers/golang-web">Go Developers</a>
        <a href="/hire-developers/hire-nodejs-developers">Node.js Developers</a>
      </div>
      <div className="acc-sub">AI, Cloud &amp; QA <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/hire-developers/hire-ai-engineers">AI Engineers</a>
        <a href="/hire-developers/azure">Azure Engineers</a>
        <a href="/hire-developers/salesforce">Salesforce Developers</a>
        <a href="/hire/sap-developers">SAP Consultants</a>
        <a href="/hire-developers/hire-aws-developers">AWS Engineers</a>
        <a href="/hire/data-engineers">Data Engineers</a>
        <a href="/hire-developers/devops">DevOps Engineers</a>
        <a href="/hire-developers/software-qa-testers-india">QA Engineers</a>
      </div>
      <div className="acc-sub">Engagement Models <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/it-staff-augmentation-services">Team Extension</a>
        <a href="/dedicated-development-teams/product-pods">Delivery Pods</a>
        <a href="/offshore-software-development-center-india">Development Centres</a>
        <a href="/solutions/team-trial">Team Trial</a>
        <a className="acc-all" href="/hire-developers">Browse all 60+ roles →</a>
      </div>
    </div>
    <a className="acc-link" href="/case-studies" style={{ display: 'flex', alignItems: 'center', padding: '16px', fontSize: '15px', fontWeight: '600', color: 'var(--tx-strong)', borderBottom: '1px solid var(--bd)', textDecoration: 'none' }}>Case Studies &amp; Proof</a>
    <button className="acc" data-acc="m-company" aria-expanded="false">Company <svg viewBox="0 0 16 16" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 6l4 4 4-4"></path>
      </svg></button>
    <div className="acc-body" id="m-company">
      <div className="acc-sub">About Techgrova Global <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/company/how-we-work">How We Work</a>
        <a href="/gdpr-compliance">Security &amp; Compliance</a>
        <a href="/in-media">Credentials &amp; Awards</a>
        <a href="/about">Life at Techgrova Global</a>
        <a href="/company/careers">Careers</a>
      </div>
      <div className="acc-sub">Case Studies &amp; Proof <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/case-studies">Case Studies</a>
        <a href="/company/clients">Client Reviews</a>
      </div>
      <div className="acc-sub">Guides &amp; Insights <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6l4 4 4-4"></path>
        </svg></div>
      <div className="acc-inner">
        <a href="/blog">Blog</a>
        <a href="/partnership-program">Partner Programme</a>
        <a href="/contact">Contact Us</a>
      </div>

    </div>
  </div>
  <div className="drawer__ft">
    <a className="drawer__cta" href="/contact">Talk to Us <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
        aria-hidden="true">
        <path d="M3 8h9M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
          strokeLinejoin="round"></path>
      </svg></a>
  </div>
</div>
    </>
  );
}
