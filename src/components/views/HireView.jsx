'use client';

import TechnologiesSection from '../layout/TechnologiesSection';
import CmsFullPage from '../layout/CmsFullPage';

export default function HireView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


  {/* Main Page Content */}
  <main>
<section className="second-level-section">
  <div className="container">
    <div className="breadcrumbs">
      <a href="/">Home</a> <a href="/hire">Hire Developers</a> {typeof pageData !== 'undefined' && pageData.breadcrumbs ? pageData.breadcrumbs : ''}
    </div>
        <div className="dis-flex justify-sb mh-dark">
      <div className="left-box flex-2">
        <div className="for-client-logo-box dis-flex">
          <div className="logo-box logo1 vlazy"></div>
          <div className="logo-box logo2 vlazy"></div>
          <div className="logo-box logo3 vlazy"></div>
          <div className="logo-box logo4 vlazy"></div>
        </div>
        <h1>{typeof pageData !== 'undefined' && pageData.heading ? pageData.heading : 'Hire Dedicated Developers in India'}</h1>
        <h2>{typeof pageData !== 'undefined' && (pageData.subheading || pageData.tagline) ? (pageData.subheading || pageData.tagline) : 'Grow Your Software Team Within 2 Weeks'}</h2>
        <p>{typeof pageData !== 'undefined' && pageData.description ? pageData.description : 'Hire skilled, pre-tested software developers who join your daily calls, follow your coding rules, and help you finish your product roadmap faster.'}</p>
        <ul>
          {Array.isArray(pageData?.highlights) && pageData.highlights.length > 0 ? (
            pageData.highlights.map((item, idx) => <li key={idx}>{item}</li>)
          ) : (
            <>
              <li>Clear daily timesheets and progress tracking</li>
              <li>Developers using modern AI tools with human review</li>
              <li>Full ownership of your code and strict NDA protection</li>
              <li>Simple, flexible contracts with clear pricing</li>
              <li>7-day risk-free trial with zero hiring hassle</li>
            </>
          )}
        </ul>
      </div>
      {/* â•â• MASTHEAD COMPONENT â€” keep everything below â•â• */}
<section className="mh" aria-label="Contact Techgrova Global">
  <div className="mh-card" id="mhCard">

    {/* Form state */}
    <div id="mhFormWrap">
      <div className="mh-card-head" id="mhCardHead">
        <p className="mh-card-title" id="mhCardTitle">Let's talk about what you're building.</p>
        <p className="mh-card-sub" id="mhCardSub">A real consultant reads every brief and replies within 8 hours.</p>
      </div>

      <form id="mhForm" method="POST" action="/api/consultation" noValidate="" autoComplete="on">
        {/* Honeypot */}
        <input className="hp" type="text" name="_hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        {/* Hidden tracking */}
        <input type="hidden" id="mhHIntent" name="intent" />
        <input type="hidden" id="mhHPageId" name="page_id" />
        <input type="hidden" id="mhHSrc" name="utm_source" />
        <input type="hidden" id="mhHMed" name="utm_medium" />
        <input type="hidden" id="mhHCmp" name="utm_campaign" />
        <input type="hidden" id="mhHLp" name="page_url" />
        <input type="hidden" id="mhHRef" name="referrer_url" />
        <input type="hidden" id="mhHSat" name="submitted_at" />
        <input type="hidden" id="mhHDial" name="pcode" />
        <input type="hidden" id="mhHCtry" name="user-country" />

        <input type="hidden" name="icp-map" defaultValue="Growth / Scale" />
        <input type="hidden" name="icp-node" defaultValue="dt" />
        <input type="hidden" name="tw-reqtype" defaultValue="dedicated_teams" />
        <input type="hidden" id="g-recaptcha-response" name="g-recaptcha-response" />
        <input type="hidden" name="cf-type" defaultValue="masterhead" />
        <div className="mh-fields">

          {/* Row 1: Name + Email */}
          <div className="mh-row">
            <div className="fg">
              <label className="flbl" htmlFor="mhName">Name <span className="req" aria-hidden="true">*</span></label>
              <div className="sw" id="mhNameWrap">
                <input className="fi" type="text" id="mhName" name="user-name" placeholder="Jane Smith" autoComplete="name" required aria-required="true" aria-describedby="mhNameErr" />
              </div>
              <div className="ferr" id="mhNameErr" role="alert">Enter your full name.</div>
            </div>
            <div className="fg">
              <label className="flbl" htmlFor="mhEmail">Email <span className="req" aria-hidden="true">*</span></label>
              <div className="sw" id="mhEmailWrap">
                <input className="fi" type="email" id="mhEmail" name="user-email" placeholder="you@example.com" autoComplete="email" required aria-required="true" aria-describedby="mhEmailErr" />
              </div>
              <div className="ferr" id="mhEmailErr" role="alert">Enter a valid email we can reply to.</div>
            </div>
          </div>

          {/* Phone (optional) */}
          <div className="fg">
            <label className="flbl" htmlFor="mhPhoneNum">Phone <span className="opt">(optional)</span></label>
            <div className="sw phone-sw" id="mhPhoneWrap">
              <div className="phone-wrap" id="mhPhoneWrapInner">
                <button type="button" className="dial-btn" id="mhDialBtn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select country dial code, currently United States +1">
                  <span className="dial-flag" id="mhDialFlag">ðŸ‡ºðŸ‡¸</span>
                  <span className="dial-code" id="mhDialCode">+1</span>
                  <svg className="dial-chev" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
                <input className="phone-num" type="tel" id="mhPhoneNum" name="user-phone" placeholder="555 000 0000" maxLength="20" autoComplete="tel" aria-describedby="mhPhoneErr" />
              </div>
            </div>
            <div className="ferr" id="mhPhoneErr" role="alert">Enter a complete phone number.</div>
          </div>

          {/* Brief */}
          <div className="fg">
            <label className="flbl" htmlFor="mhBrief">Requirements <span className="req" aria-hidden="true">*</span></label>
            <div className="sw ta-sw" id="mhBriefWrap">
              <textarea className="fta" id="mhBrief" name="user-req" rows="3" placeholder="Enter your requirements" maxLength="2000" required aria-required="true" aria-describedby="mhBriefErr mhBriefHint"></textarea>
            </div>
            {/* Progress bar â€” hidden until typing starts */}
            <div className="brief-bar" id="mhBriefBar" style={{ display: 'none' }}>
              <div className="brief-track" id="mhBriefTrack">
                <div className="brief-fill" id="mhBriefFill"></div>
              </div>
              <div className="brief-meta">
                <span className="brief-hint" id="mhBriefHint">
                  <span id="mhBriefHintTxt">15 characters to unlock</span>
                  <span className="brief-check" id="mhBriefCheck">âœ“</span>
                </span>
                <span className="brief-count" id="mhBriefCount"></span>
              </div>
            </div>
            <div className="ferr" id="mhBriefErr" role="alert">Briefly describe what you need built or fixed.</div>
          </div>

        </div>{/* /.mh-fields */}

        {/* Footer */}
        <div className="mh-foot">
          <div className="submit-err" id="mhSubmitErr" role="alert"></div>
          <button type="submit" className="mh-cta" id="mhCta" aria-live="polite">
            <span className="td">
              <span id="mhCtaLbl">Start talking</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
            <span className="tl"><span className="spin"></span> Sendingâ€¦</span>
            <span className="tk">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Sent
            </span>
          </button>
          <p className="mh-assurance">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            NDA on request Â· 8-hr response Â· No obligation
          </p>
          <p className="priv-note">
            By submitting you agree to our <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
            <span className="gdpr-inline" id="mhGdpr">GDPR compliant.</span>
          </p>
        </div>

      </form>
    </div>{/* /#mhFormWrap */}

    {/* Confirmation state â€” shown after submit */}
    <div className="mh-conf" id="mhConf" style={{ display: 'none' }} aria-live="polite">

      <div className="conf-icon">
        <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>

      <h3 className="conf-title" id="mhConfTitle" tabIndex="-1">Youâ€™re in.</h3>

      <div className="conf-when-wrap">
        <p className="conf-when-line">
          <span className="conf-dot" aria-hidden="true"></span>
          Reply expected <strong id="mhConfWhen">within 8 business hours</strong>
        </p>
        <p className="conf-tz-line" id="mhConfTz"></p>
      </div>

      <div className="mh-conf-email-row">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        <span id="mhConfEmail"></span>
      </div>

      <div className="conf-steps">
        <div className="conf-step">
          <span className="conf-step-num" aria-hidden="true">1</span>
          <span>A consultant reads your brief personally â€” you get a direct reply, not a template.</span>
        </div>
        <div className="conf-step">
          <span className="conf-step-num" aria-hidden="true">2</span>
          <span>If the fit looks right, we suggest next steps â€” shortlist, call, or a quick team intro.</span>
        </div>
      </div>

      <a className="conf-book-btn" id="mhConfBook" href="#" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        Prefer a call? Book 15 minutes
      </a>

      <p className="conf-trust">
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
        4.8â€¯/â€¯5 on Clutch Â· 200+ reviews
      </p>

    </div>

  </div>{/* /.mh-card */}
</section>
{/* â•â• END MASTHEAD COMPONENT â•â• */}
{/* Dial dropdown portal â€” on body, fixed positioned */}
<div id="mhDialDrop" role="listbox" aria-label="Select country dial code">
<input className="dial-search" type="text" id="mhDialSearch" placeholder="Search countryâ€¦" autoComplete="off" aria-label="Search countries" role="searchbox" />
<div className="dial-list" id="mhDialList"></div>
</div>
    </div>
  </div>
</section>

{/* CMS Dynamic Full-Page Sections & Modular Components */}
<CmsFullPage pageData={pageData} cmsSections={cmsSections} />

<div className="slide-logo  dis-flex items-center justify-sb">
  <div className="container">
    <div className="dis-flex">
      <div className="logo-heading">
        <h4><span>Trusted by startups and Fortune <strong>500</strong>    companies</span></h4>
      </div>
      <div className="logo-section">
        <div className="logoslide" id="home-tpl-logoslide">
          <div className="glide__track" data-glide-el="track">
            <div className="glide__slides">
              <div className="glide__slide">
                <picture>
                  <img src="/assets/v4.0/images/banner-client-logo.svg" alt="Techgrova Global" />
                </picture>
              </div>
              <div className="glide__slide">
                <picture>
                  <img src="/assets/v4.0/images/banner-client-logo-2.png" alt="Techgrova Global" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<section className="three-column-section padding-t-100 padding-b-120">
  <div className="container">
    <div className="top-section b-100">
      <h2>Hire Developers By Role</h2>
<p>Hire developers who have contributed to production applications, cloud-native systems, enterprise platforms, and data-intensive products across multiple industries and delivery environments.</p>
    </div>
    <div className="card-row">
      <div className="card"><h3><a href="/hire-developers/hire-ai-engineers" target="_blank" rel="noopener">AI/ML Experts</a></h3>
<ul>
<li>Predictive analytics models</li>
<li>Automation and recommendation systems</li>
<li>AI integration into applications</li>
</ul>
<a className="is-arrow" href="/hire-developers/hire-ai-engineers">Learn More</a></div><div className="card"><h3><a href="/hire-developers/hire-mobile-app-developers">Mobile App Developers</a></h3>
<ul>
<li>Cross-platform app delivery</li>
<li>Industry-specific mobile solutions</li>
<li>Performance and security focus</li>
</ul>
<a className="is-arrow" href="/hire-developers/hire-mobile-app-developers">Learn More</a></div><div className="card"><h3><a href="/hire-developers/web-app">Web App Developers</a></h3>
<ul>
<li>Frontend and backend web development</li>
<li>API integrations and system connectivity</li>
<li>Performance optimization and maintenance</li>
</ul>
<a className="is-arrow" href="/hire-developers/web-app">Learn More</a></div><div className="card"><h3>Data &amp; BI Experts</h3>
<ul>
<li>Business intelligence architecture</li>
<li>Custom reporting dashboards</li>
<li>Data analysis and visualization</li>
</ul>
</div><div className="card"><h3><a href="/hire/cloud-developers">Cloud Experts</a></h3>
<ul>
<li>Cloud architecture and migration</li>
<li>Infrastructure automation</li>
<li>Secure and scalable cloud environments</li>
</ul>
<a className="is-arrow" href="/hire/cloud-developers">Learn More</a></div><div className="card"><h3><a href="/services/application-management-services">Application Maintenance Engineers</a></h3>
<ul>
<li>Application monitoring and support</li>
<li>Bug fixes and system updates</li>
<li>Performance improvements</li>
</ul>
<a className="is-arrow" href="/services/application-management-services">Learn More</a></div><div className="card"><h3><a href="/hire/data-engineers">Data Engineers</a></h3>
<ul>
<li>Data pipeline development</li>
<li>Distributed data processing</li>
<li>Large-scale analytics systems</li>
</ul>
<a className="is-arrow" href="/hire/data-engineers">Learn More</a></div><div className="card"><h3><a href="/hire-developers/ar-vr">AR/VR Expert</a></h3>
<ul>
<li>AR and VR application development</li>
<li>Interactive 3D experiences</li>
<li>Industry-specific AR/VR solutions</li>
</ul>
<a className="is-arrow" href="/hire-developers/ar-vr">Learn More</a></div><div className="card"><h3><a href="/hire-developers/backend">API Developers</a></h3>
<ul>
<li>REST and GraphQL APIs</li>
<li>Secure system integrations</li>
<li>High-performance API architecture</li>
</ul>
<a className="is-arrow" href="/hire-developers/backend">Learn More</a></div>    </div>
  </div>
</section>


<TechnologiesSection />


<section className="what-they-build  padding-t-120 padding-b-120  ">
  <div className="container">
    {/* Header */}
    <div className="hdr ">
      <span>What Our Engineers Help You Build</span><h2>Use Cases, Systems, and the Teams that Hire Them</h2>
<p>Engineering needs vary from fast product launches to long-term platform scaling. These are the common delivery areas where companies hire developers in India to expand execution capacity and ship faster.</p>
          
    </div>

    {/* Card grid */}
    <div className="card-grid">
    <div className="card">
        <div className="head"><div className="icon" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="13" rx="2"></rect> <path d="M10 7l3 2v2c0 2-1.5 3-3 4-1.5-1-3-2-3-4V9l3-2z"></path></svg></div><div>
            <span>Product Type</span>
            <h3>Product Platforms &amp; Web Applications</h3>
          </div>
        </div>
        <p>Digital products built for customer acquisition, daily usage, and continuous feature releases.</p>
<ul>
<li>SaaS platforms and subscription products</li>
<li>Customer portals and self-service applications</li>
<li>Internal dashboards and admin systems</li>
<li>Ongoing feature delivery across web products</li>
</ul>
<div className="tags"><span>Client Types</span><ul><li>SaaS companies</li><li>Digital businesses</li><li>Product teams</li></ul></div></div><div className="card">
        <div className="head"><div className="icon" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="13" rx="2"></rect> <path d="M5 8h10M5 12h6"></path></svg></div><div>
            <span>Product Type</span>
            <h3>Mobile Apps &amp; User Experiences</h3>
          </div>
        </div>
        <p>Mobile products designed for engagement, transactions, and on-the-go access.</p>
<ul>
<li>iOS and Android applications</li>
<li>Cross-platform mobile products</li>
<li>Consumer-facing service apps</li>
<li>Backend-connected mobile experiences</li>
</ul>
<div className="tags"><span>Client Types</span><ul><li>Consumer brands</li><li>Mobile-first startups</li><li>Service platforms</li></ul></div></div><div className="card">
        <div className="head"><div className="icon" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="13" rx="2"></rect> <path d="M6 9l2 2-2 2M10 11h4"></path></svg></div><div>
            <span>Product Type</span>
            <h3>Cloud, APIs &amp; Backend Systems</h3>
          </div>
        </div>
        <p>Core systems built to support scale, integrations, and application performance.</p>
<ul>
<li>APIs and backend services</li>
<li>Cloud-native application platforms</li>
<li>Third-party system integrations</li>
<li>Performance-focused backend architecture</li>
</ul>
<div className="tags"><span>Client Types</span><ul><li>Tech platforms</li><li>Scaling teams</li><li>Enterprise IT teams</li></ul></div></div><div className="card">
        <div className="head"><div className="icon" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="13" rx="2"></rect> <path d="M7 11h6M11 8l3 3-3 3"></path></svg></div><div>
            <span>Product Type</span>
            <h3>Data, AI &amp; Analytics Solutions</h3>
          </div>
        </div>
        <p>Systems that turn data into insights, automation, and product capabilities.</p>
<ul>
<li>BI dashboards and reporting tools</li>
<li>Data pipelines and processing systems</li>
<li>AI-powered product features</li>
<li>Forecasting and recommendation engines</li>
</ul>
<div className="tags"><span>Client Types</span><ul><li>Data-driven companies</li><li>Analytics teams</li><li>AI adoption teams</li></ul></div></div>    </div>
  </div>
</section>

<section className="counter-column-section bg-blue-linear  bg-dark padding-t-70 padding-b-70">
  <div className="container">
    <div className="dis-flex justify-sb">
      <div className="left-sec">
        <div className="head-txt">
          <h2>Enterprise-Grade Teams, Zero Compromise</h2><p>Maintain quality and security standards with globally consistent engineering.
</p>        </div>
        <div className="btn-sec margin-t-50">
          <a href="/contact" className="btn rounded">
          <span className="text-white">Hire Enterprise Software Developers</span>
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
                  <textPath className="fill-text" textLength="292" href="#:R8pm9la:">projects executed successfully</textPath>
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
                  <textPath className="fill-text" textLength="292" href="#:R8pm9lb:">Years Of Experience in this field</textPath>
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
                  <textPath className="fill-text" textLength="292" href="#:R8pm9lc:">Total No. of Satisfied Customers</textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="three-column-section dev-model serv-v5 padding-t-100 padding-b-120" id="hire-model">
   <div className="container">
      <div className="top-section b-100">
      <h2>Our Hiring Models</h2>
         <p>Choose how you want work to move - added hands, owned delivery, or your dedicated engineering hub. Each model is designed to remove friction, speed up progress, and keep accountability clear.</p>         
      </div>
      <div className="card-row">
         <div className="card">
            <img src="/assets/dev-img/dd-01.webp" alt="Team Augmentation" width="44" height="44" style={{ marginTop: '-10px' }} />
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

<section className="how-to-evaluate   padding-t-120 padding-b-120  ">
  <div className="container">

    {/* HEADER */}
    <div className="hdr ">
    <span>How to evaluate</span><h2>What to Look for When Hiring Software Developers and How to Test for It</h2>
<p data-start="1277" data-end="1476">Most hiring mistakes happen when companies focus only on cost or resumes. What matters is whether software developers can work inside your team, understand requirements quickly, and contribute consistently from day one.</p>
<h3 data-section-id="1b3zi6q" data-start="1402" data-end="1439"></h3>
          
    </div>

    {/* TOP ROW */}
    <div className="top-row">
      <div className="card">
        <div className="num" aria-hidden="true"> <span>01</span></div>
        <h3>Evaluate the Profile, Not Just the Resume</h3>
<p>A resume lists tools and technologies. What you need is proof of shipped work, collaboration experience, and ownership of real deliverables.</p>
<ul>
<li>Experience working on live products, not only short projects</li>
<li>Ownership of modules, features, or releases</li>
<li>Familiarity with sprint workflows and remote collaboration</li>
<li>Relevant depth in the role you are hiring for</li>
</ul>

      </div><div className="card">
        <div className="num" aria-hidden="true"> <span>02</span></div>
        <h3>Technical Interview (What to Actually Test)</h3>
<p>Avoid generic coding tests. Match the evaluation to the work they will actually do.</p>
<ul>
<li>Give a task similar to real project work</li>
<li>Assess code clarity and maintainability</li>
<li>Observe how they ask questions before starting</li>
<li>Evaluate communication during technical discussion</li>
</ul>

      </div>    </div>

    {/* PRIMARY ROW */}
    <div className="primary-row">      
      <div className="card var-q">
        <div className="rule" aria-hidden="true"></div>
        <div className="num" aria-hidden="true"> <span>03</span></div>
        <div className="label"><span>Questions to ask</span></div>
        <h3>The Questions Worth Asking in Every Interview</h3>
        <p>These reveal how developers actually work, ask the same questions and compare the answers.</p>
        <div className="divider" aria-hidden="true"></div>
        <ul>
<li>What have you built recently, and what was your role?</li>
<li>How do you handle unclear or changing requirements?</li>
<li>How do you estimate and plan your work?</li>
<li>How do you work with distributed teams?</li>
</ul>

        <div className="card-bottom">
          <div className="foot-text">
            <p><strong>What good looks like</strong>Clear communication, ownership mindset, relevant technical depth, and dependable delivery inside existing team workflows.</p>
          </div></div>
      </div><div className="card var-q">
        <div className="rule" aria-hidden="true"></div>
        <div className="num" aria-hidden="true"> <span>04</span></div>
        <div className="label"><span>Vendor requirements</span></div>
        <h3>Vendor Evaluation (What to Demand in Writing)</h3>
        <p>When hiring through a partner, clear operating terms reduce delivery risk.</p>
        <div className="divider" aria-hidden="true"></div>
        <ul>
<li>Replacement timelines documented</li>
<li>IP ownership confirmed upfront</li>
<li>Time-zone overlap expectations agreed</li>
<li>Billing model and ramp-up timelines defined</li>
</ul>

        <div className="card-bottom">
          <div className="foot-text">
            <p><strong>Red flag</strong>These issues often lead to delays, rework, and difficult collaboration.</p>
          </div></div>
      </div>      
    </div>
  </div>
</section>

<section className="client-img-section dark-client-section padding-t-120 padding-b-120">
  <div className="container">
    <div className="dis-flex justify-sb items-center">
      <div className="flex-2 left-box">
        <div className="head-txt">
          <h2>Why Hire Developers From Techgrova Global?</h2>
<p>Our software developers work as extensions of your product and engineering teams, contributing to architecture, development, and delivery across your sprint cycles.</p>
<p>Many companies hire dedicated developers from Techgrova Global to scale engineering capacity without disrupting existing workflows.</p>
<ul>
<li>Zero hiring fee, quick onboarding</li>
<li>Language/time-zone compatible staff</li>
<li>Structured code reviews and QA gates</li>
<li>Dedicated project manager</li>
</ul>
        </div>
      </div>
      <div className="flex-2 right-box"><div className="client-section">
<div className="client-row">
  <div className="client-stack award-animate-slide-to-left hover:pause">
    <ul>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo.png" alt="Techgrova Global" width="76" height="29" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo2.png" alt="Techgrova Global" width="113" height="17" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo3.png" alt="Techgrova Global" width="85" height="28" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo4.png" alt="Techgrova Global" width="68" height="46" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo5.png" alt="Techgrova Global" width="91" height="40" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo6.png" alt="Techgrova Global" width="98" height="49" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo7.png" alt="Techgrova Global" width="80" height="33" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo8.png" alt="Techgrova Global" width="110" height="50" />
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
          <img src="/assets/v4.0/images/whcomp-logo9.png" alt="Techgrova Global" width="83" height="82" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo10.png" alt="Techgrova Global" width="63" height="29" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo11.png" alt="Techgrova Global" width="102" height="32" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo12.png" alt="Techgrova Global" width="92" height="53" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo13.png" alt="Techgrova Global" width="61" height="26" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo14.png" alt="Techgrova Global" width="87" height="44" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo15.png" alt="Techgrova Global" width="94" height="38" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo16.png" alt="Techgrova Global" width="93" height="50" />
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
          <img src="/assets/v4.0/images/whcomp-logo17.png" alt="Techgrova Global" width="104" height="30" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo18.png" alt="Techgrova Global" width="96" height="30" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo19.png" alt="Techgrova Global" width="50" height="50" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo20.png" alt="Techgrova Global" width="82" height="49" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo21.png" alt="Techgrova Global" width="109" height="27" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo22.png" alt="Techgrova Global" width="103" height="54" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo23.png" alt="Techgrova Global" width="94" height="50" />
        </picture>
      </li>
      <li>
        <picture>
          <img src="/assets/v4.0/images/whcomp-logo24.png" alt="Techgrova Global" width="100" height="33" />
        </picture>
      </li>
    </ul>
  </div>
</div>
<div className="award-sc margin-t-50">
  <h5>Awards &amp; Certifications -</h5>
  <div className="award-row">
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-01.svg" alt="Techgrova Global" width="58" height="38" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-02.svg" alt="Techgrova Global" width="53" height="40" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-03.svg" alt="Techgrova Global" width="96" height="33" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-04.svg" alt="Techgrova Global" width="96" height="15" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-05.svg" alt="Techgrova Global" width="36" height="36" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-06.svg" alt="Techgrova Global" width="81" height="34" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-07.svg" alt="Techgrova Global" width="53" height="45" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
    <div className="award-col">
      <span className="aw-icon">
        <picture>
          <img className="normal-mode" src="/assets/v4.0/images/whaw-08.svg" alt="Techgrova Global" width="29" height="50" />
        </picture>
      </span>
      <p>From startups to big enterprises, development </p>
    </div>
  </div>
</div>
</div></div>
    </div>
  </div>
</section>

<section id="vhire-tbl-elm" className="table-list-section bg-dark-theme padding-t-150 padding-b-150">
  <div className="container">
    <div className="head-txt text-center">
      <h2>Hire Software Developers: In-House, Freelancers Or From Techgrova Global</h2>
      <p>There are multiple ways to hire remote developers for building software solutions. You can hire freelancers, hire in-house developers, or you can hire a software development company like Techgrova Global. Here is a comparative analysis of all three to help you make the right decision to hire programmers in India.</p>
    </div>    
    <div className="dis-flex col-box-outer margin-t-100">
<div className="flex-4 table-list">
<ul>
    <li className="  title clr-white ">Factor</li>
    <li className="">Time to get right developers</li>
    <li className="">Time to start a project</li>
    <li className="">Recurring cost of training</li>
    <li className="">Time to scale size of the team</li>
    <li className="">Pricing (weekly average)</li>
    <li className="">
    Project failure risk          
    </li>
    <li className="">
    Developers backed by delivery team          
    </li>
    <li className="">
    Dedicated resources           
    </li>
    <li className="">
    Quality guarantee          
    </li>
    <li className="">
    Tools and professional environment          
    </li>
    <li className="">
    Agile development methodology           
    </li>
    <li className="">
    Impact due to turnover          
    </li>
    <li className="">
    Structured training programs            
    </li>
    <li className="">
    Communications          
    </li>
    <li className="">
    Termination costs          
    </li>
    <li className="">
    Assured work rigor          
    </li>
</ul>
</div>
<div className="flex-4 table-list bg-row-yellow">
<ul>
    <li className="   title">
    Techgrova Global          
    </li>
    <li className="">
    1 day - 2 weeks          
    </li>
    <li className="">
    1 day - 2 weeks          
    </li>
    <li className="">
    0          
    </li>
    <li className="">
    48 hours - 1 week          
    </li>
    <li className="">
    1.5X          
    </li>
    <li className="">
    Extremely low, we have a 98% success ratio          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    High          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    None          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    Seamless          
    </li>
    <li className="">
    None          
    </li>
    <li className="">
    40hrs / week          
    </li>
</ul>
</div>
<div className="flex-4 table-list">
<ul>
    <li className="  title clr-white  title">
    In-house          
    </li>
    <li className="">
    4 - 12 weeks          
    </li>
    <li className="">
    2 - 10 weeks          
    </li>
    <li className="">$10,000 -$30,000</li>
    <li className="">
    4 - 16 weeks          
    </li>
    <li className="">
    2X          
    </li>
    <li className="">
    Low          
    </li>
    <li className="">
    Some          
    </li>
    <li className="">Yes
    </li>
    <li className="">
    High          
    </li>
    <li className="">
    Yes          
    </li>
    <li className="">
    Some          
    </li>
    <li className="">
    High          
    </li>
    <li className="">
    Some          
    </li>
    <li className="">
    Seamless          
    </li>
    <li className="">
    High          
    </li>
    <li className="">
    40hrs / week          
    </li>
</ul>
</div>
<div className="flex-4 table-list">
<ul>
    <li className="  title clr-white  title">
    Freelancer          
    </li>
    <li className="">
    1 - 12 weeks          
    </li>
    <li className="">
    1 - 10 weeks          
    </li>
    <li className="">
    0          
    </li>
    <li className="">
    1 - 12 weeks          
    </li>
    <li className="">
    1X          
    </li>
    <li className="">
    Very High          
    </li>
    <li className="">
    No          
    </li>
    <li className="">
    Some          
    </li>
    <li className="">
    Uncertain          
    </li>
    <li className="">
    Uncertain          
    </li>
    <li className="">
    No          
    </li>
    <li className="">
    High          
    </li>
    <li className="">
    No          
    </li>
    <li className="">
    Uncertain          
    </li>
    <li className="">
    None          
    </li>
    <li className="">
    40hrs / week          
    </li>
</ul>
</div>
</div>
<div className="view-more margin-t-50 text-center"><a href="javascript:void(0);" onClick={(e) => window.hireTbl_showMore?.(e.currentTarget)}>View More</a></div>  </div>{/* /container */}
</section>

<section id="cta-dis-1" className="experts-talk-first-section bg-blue-linear padding-t-70 padding-b-70">
  <div className="container">
    <div className="head-txt text-center">
      <h2>Beat Deadlines Without Hiring Delays</h2><p>Get skilled developers in 2 weeks - avoid losing 3 months of runway.</p>      
    </div>
    <div className="button-section margin-t-50 ustify-center">
		<div className="btn-div">
			<div className="primary_btn"><a href="/contact">Hire Developers Now</a></div>
		</div>	
	<span className="devide">OR</span>
		<div className="free-con"><a href="javascript:void(0);" onClick={() => window.consultCTA_cb?.()} target="_self">Book A Call</a></div>	
	</div>  </div>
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

                        <p>Techgrova Global played a key role in helping our startup grow rapidly. Their development team delivered high-quality work, communicated exceptionally well, and onboarded to new projects quickly and smoothly. Their contributions made a meaningful impact on our growth. I would highly recommend them!</p>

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

                        <p>The team at Techgrova Global has provided us with exceptional services in creating this one-of-a-kind portal, and it has been a fantastic experience. I was particularly impressed by how efficiently and quickly the team always came up with creative solutions to provide us with all the functionalities within the portal we had requested.</p>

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
                        <p>The Project managers took a lot of time to understand our project before coming up with a contract or what they thought we needed. I had the reassurance from the start that the project managers knew what type of project I wanted and what my needs were. That is reassuring, and that's why we chose Techgrova Global.</p>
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

                        <p>Techgrova Global had great technical expertise, both in front-end and back-end development. Their project management was well organized. Account management was friendly and always available. I would give Techgrova Global ten out of ten!</p>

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

                        <p>Huge thank you to Techgrova Global they have been a massive help in enabling us to start developing our project within a few weeks, so it's been great! There have been two small bumps in the road, but overall, It's been a fantastic service. I have already recommended it to one of my friends.</p>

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

<section className="faq-section padding-t-120 padding-b-120">
  <div className="container">
    <div className="top-section b-100"><h2>Frequently Asked Questions</h2>
<p>Have questions before you hire Indian developers? Our <a href="/faq" target="_blank" rel="noopener">FAQ</a> section provides clear answers to help you make informed decisions, from recruitment to project delivery.</p>
</div>
    <div className="faq-outer"><div className="faq-accordion-item-outer active">
      			<h3 className="faq-accordion-toggle">Q. How quickly can your developers be onboarded for a project?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans.</strong> Most teams can hire software developers within one to three weeks after defining technical requirements. The onboarding process includes developer selection, technical interviews, and integration into your repositories and sprint cycles. Our software developers start contributing to delivery from the first sprint.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer active">
      			<h3 className="faq-accordion-toggle">Q. Do you offer long-term support and maintenance after development?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans. </strong>Yes. We provide ongoing maintenance, feature upgrades, bug fixes, monitoring, and long-term product support after the initial build phase.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer active">
      			<h3 className="faq-accordion-toggle">Q. Will the hired developers work as part of my in-house team?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans. </strong>Yes. Many clients hire developers in India to work as an extension of their internal team. Our software developers join sprint planning, standups, reviews, and day-to-day delivery workflows.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. How do you ensure code quality and delivery standards?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans. </strong>We follow structured sprint planning, code reviews, QA processes, and progress visibility so businesses can confidently hire coding experts for critical projects.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. Can I interview and select developers before hiring?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans: </strong>Yes. You can review profiles, interview shortlisted candidates, and select the right fit before you hire programmers in India for your project.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. What time zone support do you provide?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans. </strong>We support flexible overlap across US, UK, Europe, Middle East, and APAC time zones for teams that hire remote developers from India.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. How quickly can I hire developers in India?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans.</strong> Depending on the skill set and experience required, companies can often hire engineers in India within days, with faster onboarding for urgent needs.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. Can I scale the team up or down later?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans.</strong> Yes. You can start with one developer and expand into a larger team as priorities grow. Many companies use this model to hire software engineers without long-term hiring delays.</p>
</div>
      			</div>
      		</div><div className="faq-accordion-item-outer ">
      			<h3 className="faq-accordion-toggle">Q. What is the average cost to hire a developer in India?</h3>
      			<div className="faq-accordion-content">
      				<div><p><strong>Ans.</strong> The average cost to hire developers in India typically ranges from $15 to $60+ per hour, depending on experience, technology stack, and engagement model.</p>
</div>
      			</div>
      		</div></div>  </div>
</section>

<section className="contact-us-section padding-t-120 padding-b-120" id="form">
<div className="container">
  <div className="dis-flex justify-sb">
    <div className="left-box">
      <div className="soc-box dis-flex items-center">                
        <a href="javascript:void(0);" onClick={() => window.consultCTA_cb?.()}><i><img src="/assets/v6.0/images/home-images/connect-01.svg" alt="Techgrova Global" width="20" height="20" /></i><span>Book A Call</span></a>
                <a href="mailto:connect@techgrovaglobal.com" target="_blank"><i><img src="/assets/v6.0/images/home-images/connect-03.svg" alt="Techgrova Global" width="20" height="20" /></i><span>Email us</span></a>
      </div>
      <div className="award-box">
        <p>Trusted by Startups and Fortune 500 companies</p>
        <div className="row-box">
          <div className="col-box dis-flex">
            <div className="icon"><img src="/assets/v6.0/images/home-images/cont-01.svg" alt="pixel" width="40" height="40" /></div>
            <div className="desp">
              <h4>20+ years of experience</h4>
              <p>We can handle projects </p>
            </div>
          </div>
          <div className="col-box dis-flex">
            <div className="icon"><img src="/assets/v6.0/images/home-images/cont-02.svg" alt="pixel" width="40" height="40" /></div>
            <div className="desp">
              <h4>4500 satisfied customers</h4>
              <p>Startups to Fortune 500.</p>
            </div>
          </div>
          <div className="col-box dis-flex">
            <div className="icon"><img src="/assets/v6.0/images/home-images/cont-03.svg" alt="pixel" width="40" height="40" /></div>
            <div className="desp">
              <h4>675+ in-house team</h4>
              <p>Ensure your digital success.</p>
            </div>
          </div>
        </div>
        <div className="client-stack">
          <ul>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-1.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-2.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-3.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-4.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-5.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-6.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-7.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          <li>
          <picture><img src="/assets/dev-img/crt-icons/ico-8.svg" alt="Techgrova Global" width="107" height="50" /></picture>
          </li>
          </ul>
        </div>
      </div>
    </div>
    <div className="right-box">
      <form id="contact-form-section" action="/api/consultation" className="contact-form-section" encType="multipart/form-data" method="POST" onSubmit={(e) => { e.preventDefault(); window.vcCmnFormValidation?.(false); }}>
        <div className="top-section">
         <h2>Book Free Consultation</h2>
         <p>Guaranteed response within 8 business hours.</p>
        </div>
        <div className="form-inner dis-flex">
          <div className="form-text-cont">
            <div className="user-input">
            <label>Full Name *</label>
              <input type="text" autoComplete="off" id="cont_name" placeholder="Full Name" className="input-field" defaultValue="" name="user-name" />
              <small>Error Message</small>
            </div>
          </div>
          <div className="form-text-cont">
            <div className="user-input">
            <label>Email*</label>
              <input type="text" autoComplete="off" id="cont_email" placeholder="Email Address" className="input-field" defaultValue="" name="user-email" />
              <small>Error Message</small>
            </div>
          </div>
          <div className="form-text-cont">
            <div className="user-input">
            <label>Phone No.</label>
              <input type="hidden" id="phone_code" name="pcode" defaultValue="0" />
              <input type="text" autoComplete="off" className="input-field" id="cont_phpne" placeholder="Phone Number (Optional)" defaultValue="" name="user-phone" />
              <small>Error Message</small>
            </div>
          </div>
          <div className="form-text-cont cont_country_section">
            <div className="user-input">
            <label>Select Country*</label>
              <input className="input-field input-skype" autoComplete="off" id="cont_country" type="text" placeholder="Country" defaultValue="" name="user-country" />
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
              <textarea className="input-field comment-input" autoComplete="off" id="user-req" placeholder="Project Brief" name="user-req"></textarea>
              <small>Error Message</small>
              <div className="drop-input attachment_brw" id="uploadcontact">
                <div id="dropcontact"></div>
              </div>
              <div id="drop-area">
                <input type="file" name="files[]" id="fileElem" multiple accept="image/*,application/pdf,.psd,.zip,.docx,.xlsx,.xls,.txt" onChange={(e) => window.handleFiles?.(e.currentTarget.files)} />
                <button className="button" id="browse-btn" type="button" onClick={() => document.getElementById('fileElem')?.click()}>BROWSE | DROP FILES HERE</button>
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
              <input type="hidden" name="page_url" defaultValue="/hire-developers" />
                          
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
<div className="tags-outer"><a href="/dedicated-development-teams">Dedicated Development Teams</a><a href="/it-staff-augmentation-services">Staff Augmentation Services</a><a href="/software-development-services-company">Nearshore Software Development</a><a href="/offshore-software-development-center-india">Offshore Development Center</a><a href="/offshore-software-development-services-company">Offshore Software Development</a></div></div></section>


<div className="free-trail-pop-up">
  <div className="pop-up-inner">
    <span className="pop-close"></span>
    <div className="pop-up-box">
      <h2>2 Weeks Risk-Free Trial</h2>
      <p>We offer a 2 weeks risk-free trial for you to try out the resource(s) before onboarding. After 2 weeks, if you like the resource(s), you pay for the time and continue on. Else, we replace the aligned resource(s) or cancel the trial as per your wish.</p>
      <p>Simple, transparent and easy - isn't it?</p>
      <a className="green-btn" href="/contact">Start my 2 week risk-free trial now!</a>
    </div>
  </div>
</div>

  </main>

  {/* Global Footer */}
  

    </>
  );
}
