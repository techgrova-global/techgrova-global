import CmsFullPage from '../layout/CmsFullPage';

export default function ContactView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


  <div id="srAnnounce" className="sr-only" aria-live="polite"></div>

  {/* Main Contact Layout */}
  <main className="contact-main-wrapper" id="main-content">
    <div className="layout">

  {/* ── SIDEBAR ── */}
  <aside className="sidebar" aria-label="Why Techgrova Global">
    {/* 1. Logo */}
    <a href="/" className="t-logo" id="sideBackLink" aria-label="Techgrova Global home">
      <img src="/assets/dev-img/techgrova-logo-light.png" alt="Techgrova Global Logo" width="220" height="73" style={{ maxHeight: '52px', width: 'auto', maxWidth: '220px', objectFit: 'contain' }} />
    </a>

    {/* 2. Heading + sub */}
    <div>
      <h1 className="t-hed">{typeof pageData !== 'undefined' && pageData.heading ? pageData.heading : 'Your software team is just one message away.'}</h1>
      <p className="t-sub">{typeof pageData !== 'undefined' && (pageData.subheading || pageData.tagline) ? (pageData.subheading || pageData.tagline) : 'A real person reads every message and replies within 8 business hours.'}</p>
    </div>

    {/* 3. Stats */}
    <div className="t-stats" aria-label="Company credentials">
      <div className="t-stat">
        <span className="t-stat-v">4500</span>
        <span className="t-stat-l">Clients</span>
      </div>
      <div className="t-stat">
        <span className="t-stat-v">20+&nbsp;yrs</span>
        <span className="t-stat-l">Experience</span>
      </div>
      <div className="t-stat">
        <span className="t-stat-v">4.8</span>
        <span className="t-stat-l">/ 5 Clutch</span>
      </div>
    </div>

    {/* 4. Assurances */}
    <div className="t-assurances" aria-label="Key assurances">
      <div className="t-assurance">
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        Your brief stays confidential. NDAs on request.
      </div>
      <div className="t-assurance">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        A real consultant reviews it — not a bot.
      </div>
      <div className="t-assurance">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        We reply within 8 business hours.
      </div>
      <div className="t-assurance">
        <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
        No commitment needed to start the conversation.
      </div>
    </div>

    {/* 5. Logo marquee */}
    

    {/* 6. Certifications */}
    <div className="t-certs">
      <span className="t-cert">
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        ISO 27001
      </span>
      <span className="t-cert">
        <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
        CMMI Level 3
      </span>
    </div>

    {/* 6b. Direct contact */}
    <div className="t-assurances" aria-label="Call or WhatsApp us">
      <a href="tel:+14156709558" className="t-assurance" style={{ textDecoration: 'none' }}>
        <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        Call us 🇺🇸 +1 (415) 670-9558
      </a>
      <a href="tel:+911246709558" className="t-assurance" style={{ textDecoration: 'none' }}>
        <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        Call us 🇮🇳 +91 124 670 9558
      </a>
      <a href="https://wa.me/911246709558" target="_blank" rel="noopener" className="t-assurance" style={{ textDecoration: 'none' }}>
        <svg viewBox="0 0 32 32" style={{ fill: 'currentColor', stroke: 'none', width: '14px', height: '14px', flexShrink: '0' }}><path d="M16.001 3C9.001 3 3 9.001 3 16.001c0 2.397.667 4.65 1.822 6.577L3 29l6.604-1.797A12.94 12.94 0 0 0 16.001 29C23.001 29 29 23.001 29 16.001S23.001 3 16.001 3zm0 23.4a10.34 10.34 0 0 1-5.29-1.45l-.38-.22-3.92 1.07 1.05-3.82-.25-.39A10.36 10.36 0 1 1 26.4 16 10.37 10.37 0 0 1 16 26.4zm5.72-7.74c-.31-.16-1.85-.91-2.14-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.23-.68.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.56-1.86-1.74-2.17-.18-.31-.02-.48.14-.63.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62 0 1.54 1.13 3.03 1.29 3.24.16.21 2.23 3.41 5.41 4.78.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37z"></path></svg>
        WhatsApp Direct Desk
      </a>
    </div>

    {/* 7. Back link */}
    <a href="/" className="t-back" id="sideBackLinkBottom">
      <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
      Back to Techgrova Global
    </a>

  </aside>

  {/* ── MAIN FORM COLUMN ── */}
  <section className="scroll-col">

    {/* Mobile hero — logo + heading on background, hidden on desktop */}
    <div className="mobile-hero">
      <a href="/" className="logo" id="logoLink" aria-label="Techgrova Global home">
        <img src="/assets/dev-img/techgrova-logo.png" alt="Techgrova Global Logo" width="220" height="73" style={{ maxHeight: '48px', width: 'auto', maxWidth: '220px', objectFit: 'contain' }} />
      </a>
      <h2 className="form-hed">Your software team is just one message away.</h2>
      <p className="form-sub">A real person reads every message and replies within 8 business hours.</p>
    </div>

    <div className="form-card" id="formCard">

      {/* Form */}
      <form action="/api/consultation" method="POST" encType="multipart/form-data" id="liteForm" noValidate="" autoComplete="on">

        {/* Honeypot */}
        <input className="hp" type="text" name="_hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />

        {/* Hidden fields */}
        <input type="hidden" name="page_id" id="h_page_id" defaultValue="contact-lite" />
        <input type="hidden" id="g-recaptcha-response" name="g-recaptcha-response" />
        <input type="hidden" name="tw-reqtype" id="h_scope" defaultValue="ADVISORY_DISCOVERY" />
        <input type="hidden" name="icp-node" id="h_icp" defaultValue="" />        
        <input type="hidden" name="pcode" id="h_dial" />
        <input type="hidden" name="user-country" id="h_country" />
        <input type="hidden" name="phone" id="h_phone" />
        <input type="hidden" name="utm_source" id="u_src" />
        <input type="hidden" name="utm_medium" id="u_med" />
        <input type="hidden" name="utm_campaign" id="u_cmp" />
        <input type="hidden" name="landing_page" id="u_lp" />
        <input type="hidden" name="referrer_url" id="u_ref" />
        <input type="hidden" name="submitted_at" id="h_sat" />
        <input type="hidden" name="Uploadedfilename" id="Uploadedfilename" defaultValue="" />
        <input type="hidden" name="up-counter" id="uplcounter" defaultValue="0" />
        <input type="hidden" name="cf-type" defaultValue="cf" /> 
        <div className="form-body">

          {/* 1. Name */}
          <div className="fw" id="nameWrap">
            <label htmlFor="fName">Name *</label>
            <input type="text" className="fi" id="fName" name="user-name" placeholder="Jane Smith" autoComplete="name" autocapitalize="words" required aria-required="true" aria-describedby="nameErr" />
            <div className="ferr" id="nameErr" role="alert">Please enter your name (2+ characters).</div>
          </div>

          {/* 2. Email | Phone */}
          <div className="field-row">

            <div className="fw" id="emailWrap">
              <label htmlFor="fEmail">Email *</label>
              <input type="email" className="fi" id="fEmail" name="user-email" placeholder="you@example.com" autoComplete="email" autocapitalize="off" autocorrect="off" required aria-required="true" aria-describedby="emailErr" />
              <div className="ferr" id="emailErr" role="alert">Please enter a valid email address.</div>
            </div>

            <div className="fw" id="phoneWrap">
              <label htmlFor="phoneNum">
                Phone
                <span className="opt">optional</span>
              </label>
              <div className="phone-wrap" id="phoneWrapInner">
                <button type="button" className="dial-btn" id="dialBtn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select country code, currently United States +1">
                  <span className="dial-flag" id="dialFlag" aria-hidden="true">🇺🇸</span>
                  <span className="dial-code" id="dialCode">+1</span>
                  <svg className="dial-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
                <input type="tel" className="phone-num" id="phoneNum" name="user-phone" placeholder="555 000 0000" maxLength="20" autoComplete="tel-national" aria-label="Phone number" />
              </div>
            </div>

          </div>{/* /field-row */}

          {/* 3. Scope — "How can we help?" */}
          <div>
            <label style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: '600', color: 'var(--navy)' }}>
              How can we help?
              <span className="opt">optional</span>
            </label>
              <select className="fi fl-segments" name="tw-reqtype" style={{ appearance: 'auto' }} defaultValue="">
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
              <option value="catch_all">Not sure yet – I need guidance</option>          
              </select>            
          </div>

          {/* 4. Brief */}
          <div className="fw" id="briefWrap">
            <label htmlFor="fBrief">What are you building? *</label>
            <textarea className="fi" id="fBrief" name="user-req" placeholder="Describe your project — what it does, where you are, what you need. Any deadlines or constraints?" required aria-required="true" maxLength="2000" aria-describedby="briefBar briefErr"></textarea>
            <div className="brief-bar" id="briefBar" aria-live="polite" aria-atomic="true">
              <div className="brief-track" aria-hidden="true">
                <div className="brief-fill" id="briefFill"></div>
              </div>
              <div className="brief-meta">
                <span className="brief-hint" id="briefHintWrap">
                  <span className="brief-check" id="briefCheck" aria-hidden="true">✓</span>
                  <span id="briefHint">15 characters to unlock</span>
                </span>
                <span className="brief-count" id="briefCount">0 / 2000</span>
              </div>
            </div>
            <div className="ferr" id="briefErr" role="alert">Please describe your project (15+ characters).</div>
          </div>

          {/* 5. File attach */}
          <div>
            <button type="button" className="attach-toggle" id="attachToggle" aria-expanded="false" aria-controls="uploadZone">
              📎 Have a spec or brief? Attach it
            </button>
            <div className="upload-zone" id="uploadZone" aria-hidden="true" role="region" aria-label="File upload area">
              <div className="upload-zone-text">
                <strong>Drag &amp; drop files here</strong>
                or <button type="button" id="browseBtn" style={{ background: 'none', border: 'none', font: 'inherit', color: 'var(--navy)', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline', padding: '0' }}>browse</button>
              </div>
              <div className="upload-zone-sub">PDF, DOCX, PPTX, PNG, JPG · max 20 MB per file</div>
            </div>
            <input type="file" id="fFiles" name="files" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg" style={{ display: 'none' }} aria-label="Upload supporting files" />
            <div className="file-pills" id="filePills" aria-live="polite" aria-label="Attached files"></div>
            <div id="file-type-error"></div>
          </div>

          {/* 6. Trust strip */}
          <div className="trust-strip" aria-label="Submission assurances">
            <span className="trust-item">
              <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              Confidential — NDA on request
            </span>
            <span className="trust-item">
              <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              Real consultant replies
            </span>
            <span className="trust-item">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Within 8 hours
            </span>
          </div>

          {/* Submit error */}
          <div className="submit-err" id="submitErr" role="alert" aria-live="assertive"></div>

          {/* 7. Submit */}
          <button type="submit" className="cta-btn" id="submitBtn" aria-label="Send project brief">
            <span className="td">
              Submit
              <svg className="arr" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
                <line x1="4" y1="9" x2="14" y2="9"></line><path d="M10 5l4 4-4 4"></path>
              </svg>
            </span>
            <span className="tl">
              <span className="spin"></span>
              Sending…
            </span>
            <span className="tk">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M4 9l3.5 3.5 6.5-6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              Sent!
            </span>
          </button>

          {/* 8. Privacy note */}
          <p className="priv-note">
            By submitting you agree to our
            <a id="privacyLink" href="/privacy-policy">Privacy Policy</a> and
            <a id="termsLink" href="/terms-of-service">Terms of Service</a>.
          </p>
          <div className="marquee-wrap" aria-hidden="true">
      {/* <div className="marquee-label">Trusted by 500+ companies</div> */}
      <div className="marquee-track">
        <div className="mq-row">
          <div className="mq-inner mq-ltr">
                        <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-1.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-2.svg" alt="Microsoft logo" width="98" height="30" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-3.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-4.svg" alt="Microsoft logo" width="120" height="30" />
            </div>                   
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-5.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-6.svg" alt="Microsoft logo" width="120" height="42" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-7.svg" alt="Microsoft logo" width="120" height="33" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-8.svg" alt="Microsoft logo" width="120" height="30" />
            </div>
                       <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-1.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-2.svg" alt="Microsoft logo" width="98" height="30" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-3.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-4.svg" alt="Microsoft logo" width="120" height="30" />
            </div>                   
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-5.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-6.svg" alt="Microsoft logo" width="120" height="42" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-7.svg" alt="Microsoft logo" width="120" height="33" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-8.svg" alt="Microsoft logo" width="120" height="30" />
            </div>
                       <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-1.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-2.svg" alt="Microsoft logo" width="98" height="30" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-3.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-4.svg" alt="Microsoft logo" width="120" height="30" />
            </div>                   
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-5.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-6.svg" alt="Microsoft logo" width="120" height="42" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-7.svg" alt="Microsoft logo" width="120" height="33" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-8.svg" alt="Microsoft logo" width="120" height="30" />
            </div>
                       <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-1.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-2.svg" alt="Microsoft logo" width="98" height="30" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-3.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-4.svg" alt="Microsoft logo" width="120" height="30" />
            </div>                   
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-5.svg" alt="Microsoft logo" width="120" height="25" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-6.svg" alt="Microsoft logo" width="120" height="42" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-7.svg" alt="Microsoft logo" width="120" height="33" />
            </div>    
            <div className="cl-logo">
                <img src="/assets/dev-img/top-clients/logo-8.svg" alt="Microsoft logo" width="120" height="30" />
            </div>
            
           
          </div>
        </div>        
      </div>
    </div>
        </div>{/* /form-body */}
      </form>

    </div>{/* /form-card */}

    {/* ── CONFIRMATION SCREEN ── */}
    <div className="confirm" id="confirmScreen" hidden="" aria-live="polite">
      <div className="confirm-card">

        <div className="conf-check" aria-hidden="true">
          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>

        <div className="conf-hero">
          <h2 className="conf-title" id="confTitle" tabIndex="-1">You're in.</h2>
          <div className="conf-dot-row">
            <span className="conf-dot" aria-hidden="true"></span>
            Brief received. Reply expected <strong id="confWhen">within 8 business hours</strong>
          </div>
          <div className="conf-local" id="confLocal"></div>
          <p className="conf-email-line">We'll reply to <strong id="confEmail"></strong></p>
        </div>

        <div>
          <div className="conf-steps-lbl">What happens next</div>
          <div className="conf-steps">
            <div className="conf-step">
              <div className="conf-step-n" aria-hidden="true">1</div>
              <div>
                <div className="conf-step-title">We read your brief</div>
                <div className="conf-step-sub">A real consultant reviews your requirements — no templates, no bots.</div>
              </div>
            </div>
            <div className="conf-step">
              <div className="conf-step-n" aria-hidden="true">2</div>
              <div>
                <div className="conf-step-title">We match you with senior engineers</div>
                <div className="conf-step-sub">Your tech stack and requirements are matched to specialists in our network.</div>
              </div>
            </div>
            <div className="conf-step">
              <div className="conf-step-n" aria-hidden="true">3</div>
              <div>
                <div className="conf-step-title">We reply with a tailored recommendation</div>
                <div className="conf-step-sub">Right engineers, right engagement model for your specific problem — within 8 business hours.</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="conf-steps-lbl">While you wait</div>
          <a id="confCalendly" href="#" className="conf-cal-btn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            Prefer a call? Book 15 minutes →
          </a>
          <a href="/case-studies" className="conf-cal-btn" id="confCaseStudies" style={{ background: 'var(--white)', color: 'var(--navy)', border: '1.5px solid var(--n200)', marginTop: '8px' }}>
            <svg viewBox="0 0 24 24" style={{ stroke: 'var(--navy)' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            Browse case studies →
          </a>
        </div>

        <div className="conf-home-row">
          <a href="/" className="conf-home-link" id="confHomeLink">
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
            Back to home
          </a>
        </div>

        <p className="conf-footnote">4.8 / 5 on Clutch · 200+ verified reviews</p>

      </div>
    </div>{/* /confirmScreen */}

    </section>
  </div>{/* /.layout */}

  {/* Dynamic CMS Full-Page Sections & Modular Components */}
  <CmsFullPage pageData={pageData} cmsSections={cmsSections} />
</main>{/* /.contact-main-wrapper */}

<div id="dialDrop" role="listbox" aria-label="Select country dial code">
  <input type="text" className="dial-search" id="dialSearch" placeholder="Search country…" autoComplete="off" aria-label="Search countries" role="combobox" aria-controls="dialList" aria-autocomplete="list" />
  <div className="dial-list" id="dialList" role="presentation"></div>
</div>

{/* Global Footer */}


    </>
  );
}
