(function(){
  "use strict";
  
  const CMDK_INDEX = [
    {l:'AI & Automation',m:'Services hub',u:'/ai',g:'Services',i:'ai'},
    {l:'AI Agent Development',m:'Services · AI & Automation',u:'/ai/custom-ai-agent-development',g:'Services',i:'ai'},
    {l:'AI Consulting',m:'Services · AI & Automation — advisory entry',u:'/ai/consulting-services-company',g:'Services',i:'ai'},
    {l:'AI Transformation',m:'Services · AI & Automation — strategy & advisory',u:'/ai',g:'Services',i:'ai'},
    {l:'AI Integration Services',m:'Services · AI & Automation',u:'/ai/generative-ai-integration-service',g:'Services',i:'ai'},
    {l:'AI Augmented Software Development',m:'Services · AI & Automation',u:'/ai/ai-augmented-software-development',g:'Services',i:'ai'},
    {l:'AI Product Development',m:'Services',u:'/services/ai-product-development',g:'Services',i:'box'},
    {l:'AI Strategy',m:'Services · AI & Automation',u:'/ai/consulting-services-company',g:'Services',i:'ai'},
    {l:'DevSecOps',m:'Services · Data & Cloud',u:'/cloud-services/devops-automation',g:'Services',i:'cloud'},
    {l:'Fintech',m:'Services · Data & Cloud',u:'/industries/fintech/bfsi',g:'Services',i:'data'},
    {l:'IT Compliance Audit',m:'Services',u:'/services/it-compliance-audit',g:'Services',i:'mod'},
    {l:'IT Strategy Consulting',m:'Services',u:'/it-strategy-consulting-firms',g:'Services',i:'mod'},
    {l:'IoT Development',m:'Services hub',u:'/services/iot',g:'Services',i:'cloud'},
    {l:'Kubernetes',m:'Services · Data & Cloud',u:'/hire/kubernetes-engineers',g:'Services',i:'cloud'},
    {l:'LLM Applications',m:'Services · AI & Automation',u:'/ai/generative-ai-services',g:'Services',i:'ai'},
    {l:'Legacy Modernization',m:'Services',u:'/application-modernization',g:'Services',i:'mod'},
    {l:'Lifecycle Governance',m:'Services',u:'/services/product-lifecycle-governance',g:'Services',i:'box'},
    {l:'MVP Development',m:'Services',u:'/mvp-app-development-company',g:'Services',i:'box'},
    {l:'Machine Learning Development',m:'Services · AI & Automation',u:'/ai/generative-ai-services',g:'Services',i:'ai'},
    {l:'Microsoft',m:'Services',u:'/services/microsoft/dynamics',g:'Services',i:'erp'},
    {l:'Microsoft Dynamics',m:'Services',u:'/services/microsoft/dynamics',g:'Services',i:'erp'},
    {l:'Microsoft Power BI',m:'Services',u:'/hire-developers/power-bi-consultants',g:'Services',i:'erp'},
    {l:'Microsoft Power Platform',m:'Services',u:'/services/microsoft/power-platform',g:'Services',i:'erp'},
    {l:'Microsoft SharePoint',m:'Services',u:'/services/microsoft/sharepoint',g:'Services',i:'erp'},
    {l:'Migration',m:'Services · Data & Cloud',u:'/cloud-services/cloud-migration',g:'Services',i:'cloud'},
    {l:'Mobile App Development',m:'Services',u:'/mobile-application-development',g:'Services',i:'box'},
    {l:'Mobile Testing',m:'Services',u:'/services/mobile-app-testing',g:'Services',i:'mod'},
    {l:'NLP Development',m:'Services · AI & Automation',u:'/ai/generative-ai-services',g:'Services',i:'ai'},
    {l:'Penetration Testing',m:'Services',u:'/services/cybersecurity',g:'Services',i:'mod'},
    {l:'Platform Development',m:'Services · IoT',u:'/application-development',g:'Services',i:'cloud'},
    {l:'Process Automation',m:'Services',u:'/ai/custom-ai-agent-development',g:'Services',i:'box'},
    {l:'Product Discovery',m:'Services',u:'/solutions/project-scoping',g:'Services',i:'box'},
    {l:'Product Engineering',m:'Services',u:'/services/product-engineering',g:'Services',i:'box'},
    {l:'Product Feasibility',m:'Services',u:'/solutions/project-scoping',g:'Services',i:'mod'},
    {l:'Production Assurance',m:'Services · AI & Automation',u:'/ai/production-assurance',g:'Services',i:'ai'},
    {l:'QA Consulting',m:'Services',u:'/services/quality-engineering',g:'Services',i:'mod'},
    {l:'Quality Engineering',m:'Services',u:'/services/quality-engineering',g:'Services',i:'mod'},
    {l:'SAP',m:'Services',u:'/hire/sap-developers',g:'Services',i:'erp'},
    {l:'SAP Implementation',m:'Services',u:'/hire/sap-developers',g:'Services',i:'erp'},
    {l:'Salesforce',m:'Services',u:'/salesforce',g:'Services',i:'erp'},
    {l:'Salesforce Consulting',m:'Services',u:'/hire-developers/salesforce',g:'Services',i:'erp'},
    {l:'Salesforce Implementation',m:'Services',u:'/salesforce',g:'Services',i:'erp'},
    {l:'Security Audits',m:'Services',u:'/gdpr-compliance',g:'Services',i:'mod'},
    {l:'Security Governance',m:'Services',u:'/gdpr-compliance',g:'Services',i:'mod'},
    {l:'Security Testing',m:'Services',u:'/services/cybersecurity',g:'Services',i:'mod'},
    {l:'ServiceNow',m:'Services',u:'/services/servicenow-development',g:'Services',i:'erp'},
    {l:'ServiceNow Consulting',m:'Services',u:'/services/servicenow-development',g:'Services',i:'erp'},
    {l:'ServiceNow Implementation',m:'Services',u:'/services/servicenow-development',g:'Services',i:'erp'},
    {l:'Software Development',m:'Services',u:'/custom-software-development-services-company',g:'Services',i:'box'},
    {l:'Technical Program Management',m:'Services',u:'/dedicated-development-teams/product-pods',g:'Services',i:'mod'},
    {l:'Technology Consulting',m:'Services',u:'/it-strategy-consulting-firms',g:'Services',i:'mod'},
    {l:'Technology Strategy',m:'Services',u:'/it-strategy-consulting-firms',g:'Services',i:'mod'},
    {l:'UI UX Design',m:'Services',u:'/product-ui-ux-design',g:'Services',i:'box'},
    {l:'Web App Development',m:'Services',u:'/web-application-development',g:'Services',i:'box'},
    {l:'Upwork & Bidding Hub',m:'Services · IT Sales',u:'/services/upwork-bidding',g:'Services',i:'box'},
    {l:'Upwork Agency & Profile Setup',m:'Services · IT Sales',u:'/services/upwork-agency-profile',g:'Services',i:'box'},
    {l:'Custom Proposal Writing',m:'Services · IT Sales',u:'/services/custom-proposal-writing',g:'Services',i:'box'},
    {l:'RFP & Bid Management',m:'Services · IT Sales',u:'/services/rfp-bid-management',g:'Services',i:'box'},
    {l:'Freelance Portal Growth',m:'Services · IT Sales',u:'/services/freelance-portal-growth',g:'Services',i:'box'},
    {l:'JSS & Review Retention',m:'Services · IT Sales',u:'/services/jss-review-retention',g:'Services',i:'box'},
    {l:'LinkedIn Sales & Social Hub',m:'Services · IT Sales',u:'/services/linkedin-sales',g:'Services',i:'box'},
    {l:'LinkedIn Lead Generation',m:'Services · IT Sales',u:'/services/linkedin-lead-gen',g:'Services',i:'box'},
    {l:'B2B Prospecting & ICP',m:'Services · IT Sales',u:'/services/b2b-prospecting-icp',g:'Services',i:'box'},
    {l:'Sales Navigator Outreach',m:'Services · IT Sales',u:'/services/sales-navigator-outreach',g:'Services',i:'box'},
    {l:'Executive Thought Leadership',m:'Services · IT Sales',u:'/services/executive-thought-leadership',g:'Services',i:'box'},
    {l:'Warm InMail Sequences',m:'Services · IT Sales',u:'/services/warm-inmail-sequences',g:'Services',i:'box'},
    {l:'Cold Email Outreach Hub',m:'Services · IT Sales',u:'/services/cold-outreach',g:'Services',i:'box'},
    {l:'Targeted B2B List Building',m:'Services · IT Sales',u:'/services/targeted-b2b-list-building',g:'Services',i:'box'},
    {l:'Cold Email Strategy',m:'Services · IT Sales',u:'/services/cold-email-strategy',g:'Services',i:'box'},
    {l:'Email Deliverability & Warmup',m:'Services · IT Sales',u:'/services/email-deliverability-warmup',g:'Services',i:'box'},
    {l:'Multi-Channel Follow-ups',m:'Services · IT Sales',u:'/services/multichannel-follow-ups',g:'Services',i:'box'},
    {l:'Discovery Call Booking',m:'Services · IT Sales',u:'/services/discovery-call-booking',g:'Services',i:'box'},
    {l:'IT Presales & Deals Hub',m:'Services · IT Sales',u:'/services/it-presales',g:'Services',i:'mod'},
    {l:'Technical Discovery Calls',m:'Services · IT Sales',u:'/services/technical-discovery-calls',g:'Services',i:'mod'},
    {l:'RFP & SOW Preparation',m:'Services · IT Sales',u:'/services/rfp-sow-preparation',g:'Services',i:'mod'},
    {l:'Architecture Pitch Decks',m:'Services · IT Sales',u:'/services/architecture-pitch-decks',g:'Services',i:'mod'},
    {l:'Value Pricing & Estimates',m:'Services · IT Sales',u:'/services/value-pricing-estimates',g:'Services',i:'mod'},
    {l:'Deal Closing & Negotiation',m:'Services · IT Sales',u:'/services/deal-closing-negotiation',g:'Services',i:'mod'},
    {l:'Channel & Platform Sales Hub',m:'Services · IT Sales',u:'/services/channel-sales',g:'Services',i:'box'},
    {l:'Clutch & GoodFirms Growth',m:'Services · IT Sales',u:'/services/clutch-goodfirms-growth',g:'Services',i:'box'},
    {l:'Tech Partner Ecosystems',m:'Services · IT Sales',u:'/services/tech-partner-ecosystems',g:'Services',i:'box'},
    {l:'HubSpot & CRM Funnels',m:'Services · IT Sales',u:'/services/hubspot-crm-funnels',g:'Services',i:'box'},
    {l:'Account-Based Marketing',m:'Services · IT Sales',u:'/services/account-based-marketing',g:'Services',i:'box'},
    {l:'Dedicated SDR / BDR Teams',m:'Services · IT Sales',u:'/services/dedicated-sdr-bdr-teams',g:'Services',i:'box'},
    {l:'AI Built Rescue',m:'Solution',u:'/solutions/ai-built-rescue',g:'Solutions',i:'sol'},
    {l:'Build Your MVP',m:'Solution',u:'/solutions/build-your-mvp',g:'Solutions',i:'sol'},
    {l:'Build Your Product',m:'Solution',u:'/solutions/build-your-product',g:'Solutions',i:'sol'},
    {l:'Modernise Legacy Systems',m:'Solution',u:'/application-modernization',g:'Solutions',i:'sol'},
    {l:'Project Scoping',m:'Solutions · Universal first step',u:'/solutions/project-scoping',g:'Solutions',i:'scope'},
    {l:'Scale Your India Centre',m:'Solution',u:'/offshore-software-development-center-india',g:'Solutions',i:'sol'},
    {l:'Ship Your Roadmap',m:'Solution',u:'/solutions/ship-your-roadmap',g:'Solutions',i:'sol'},
    {l:'Automotive',m:'Industry',u:'/industries/automotive',g:'Industries',i:'ind'},
    {l:'Banking Financial Services',m:'Industry',u:'/industries/fintech/bfsi',g:'Industries',i:'ind'},
    {l:'Ecommerce',m:'Industry',u:'/industries/retail-ecommerce',g:'Industries',i:'ind'},
    {l:'Edtech',m:'Industry',u:'/industries/edtech',g:'Industries',i:'ind'},
    {l:'Fintech',m:'Industry',u:'/industries/fintech/bfsi',g:'Industries',i:'ind'},
    {l:'Healthcare',m:'Industry',u:'/industries/healthcare',g:'Industries',i:'ind'},
    {l:'Insurance',m:'Industry',u:'/industries/insurance',g:'Industries',i:'ind'},
    {l:'Logistics',m:'Industry',u:'/industries/logistics',g:'Industries',i:'ind'},
    {l:'Delivery Pods',m:'Hire · Engagement Model',u:'/dedicated-development-teams/product-pods',g:'Hire',i:'team'},
    {l:'Development Centers',m:'Hire · Engagement Model',u:'/offshore-software-development-center-india',g:'Hire',i:'team'},
    {l:'Hire .NET Developers',m:'Hire',u:'/hire-developers/hire-dotnet-developers',g:'Hire',i:'hire'},
    {l:'Hire AI Developers',m:'Hire',u:'/hire-developers/hire-ai-engineers',g:'Hire',i:'hire'},
    {l:'Hire AI Engineers',m:'Hire',u:'/hire-developers/hire-ai-engineers',g:'Hire',i:'hire'},
    {l:'Hire AWS Developers',m:'Hire',u:'/hire-developers/hire-aws-developers',g:'Hire',i:'hire'},
    {l:'Hire Android Developers',m:'Hire',u:'/hire-developers/hire-android-developers',g:'Hire',i:'hire'},
    {l:'Hire Angular Developers',m:'Hire',u:'/hire-developers/angular',g:'Hire',i:'hire'},
    {l:'Hire Azure Developers',m:'Hire',u:'/hire-developers/azure',g:'Hire',i:'hire'},
    {l:'Hire Data Engineers',m:'Hire',u:'/hire/data-engineers',g:'Hire',i:'hire'},
    {l:'Hire DevOps Engineers',m:'Hire',u:'/hire-developers/devops',g:'Hire',i:'hire'},
    {l:'Hire Flutter Developers',m:'Hire',u:'/hire-developers/hire-flutter-developers',g:'Hire',i:'hire'},
    {l:'Hire Full Stack Developers',m:'Hire',u:'/hire-developers/hire-full-stack-developers',g:'Hire',i:'hire'},
    {l:'Hire Go Developers',m:'Hire',u:'/hire-developers/golang-web',g:'Hire',i:'hire'},
    {l:'Hire Java Developers',m:'Hire',u:'/hire-developers/hire-java-developers',g:'Hire',i:'hire'},
    {l:'Hire Node.js Developers',m:'Hire',u:'/hire-developers/hire-nodejs-developers',g:'Hire',i:'hire'},
    {l:'Hire PHP Developers',m:'Hire',u:'/hire-developers/hire-php-developers',g:'Hire',i:'hire'},
    {l:'Hire Python Developers',m:'Hire',u:'/hire-developers/hire-python-developers',g:'Hire',i:'hire'},
    {l:'Hire QA Engineers',m:'Hire',u:'/hire-developers/software-qa-testers-india',g:'Hire',i:'hire'},
    {l:'Hire React Developers',m:'Hire',u:'/hire-developers/hire-reactjs-developers',g:'Hire',i:'hire'},
    {l:'Hire React Native Developers',m:'Hire',u:'/hire-developers/hire-react-native-developers',g:'Hire',i:'hire'},
    {l:'Hire SAP Developers',m:'Hire',u:'/hire/sap-developers',g:'Hire',i:'hire'},
    {l:'Hire Salesforce Developers',m:'Hire',u:'/hire-developers/salesforce',g:'Hire',i:'hire'},
    {l:'Hire Software Developers',m:'Hire',u:'/hire-developers',g:'Hire',i:'hire'},
    {l:'Hire UI UX Designers',m:'Hire',u:'/product-ui-ux-design',g:'Hire',i:'hire'},
    {l:'Hire Vue.js Developers',m:'Hire',u:'/hire-developers/hire-vuejs-developers',g:'Hire',i:'hire'},
    {l:'Hire iOS Developers',m:'Hire',u:'/hire-developers/hire-ios-developers',g:'Hire',i:'hire'},
    {l:'Staff Augmentation',m:'Hire · Engagement Model',u:'/it-staff-augmentation-services',g:'Hire',i:'team'},
    {l:'About',m:'Company',u:'/about',g:'Company',i:'co'},
    {l:'Blog',m:'Company · Insights',u:'/blog',g:'Company',i:'co'},
    {l:'Careers',m:'Company',u:'/company/careers',g:'Company',i:'co'},
    {l:'Case Studies',m:'Company · Proof',u:'/case-studies',g:'Company',i:'co'},
    {l:'Clients',m:'Company',u:'/company/clients',g:'Company',i:'co'},
    {l:'Contact',m:'Company',u:'/contact',g:'Company',i:'co'},
    {l:'Contact Us',m:'Company',u:'/contact',g:'Company',i:'co'},
    {l:'Credentials',m:'Company',u:'/in-media',g:'Company',i:'co'},
    {l:'How We Work',m:'Company',u:'/company/how-we-work',g:'Company',i:'co'},
    {l:'Leadership',m:'Company',u:'/about',g:'Company',i:'co'},
    {l:'Reviews',m:'Company',u:'/company/clients',g:'Company',i:'co'},
    {l:'Testimonials',m:'Company',u:'/company/clients',g:'Company',i:'co'}
  ];

  const CMDK_ICON = {
    ai:'<path d="M8 1.5l1.4 3.6L13 6.5l-3.6 1.4L8 11.5 6.6 7.9 3 6.5l3.6-1.4z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M12.5 10.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>',
    box:'<rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M5 4V3a2 2 0 012-2h2a2 2 0 012 2v1" stroke="currentColor" stroke-width="1.3"/>',
    data:'<ellipse cx="8" cy="4" rx="5" ry="2" stroke="currentColor" stroke-width="1.3"/><path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4" stroke="currentColor" stroke-width="1.3"/>',
    cloud:'<path d="M4.5 12a3 3 0 01-.3-6 4 4 0 017.6-1 2.5 2.5 0 01.7 4.9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    erp:'<rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/>',
    mod:'<path d="M2 8a6 6 0 0110-4.5M14 8a6 6 0 01-10 4.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M12 2v3.5H8.5M4 14v-3.5h3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
    sol:'<path d="M6 14l1-4-3-1 5-7-1 4 3 1z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
    scope:'<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/>',
    ind:'<path d="M2 14V7l4-2v3l4-2.5V14M2 14h12M10 14V5l4 2v7" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
    hire:'<circle cx="8" cy="5" r="2.5" stroke="currentColor" stroke-width="1.3"/><path d="M3 14a5 5 0 0110 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    team:'<circle cx="5.5" cy="6" r="2" stroke="currentColor" stroke-width="1.2"/><circle cx="10.5" cy="6" r="2" stroke="currentColor" stroke-width="1.2"/><path d="M2 13a3.5 3.5 0 017 0M9 13a3.5 3.5 0 015-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    co:'<rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" stroke-width="1.3"/><path d="M6 5h4M6 8h4M6 11h2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>'
  };

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  /* ═══════════════ MEGA PANELS ═══════════════ */
  const nav = $('#nav'), scrim = $('#scrim');
  const triggers = $$('.trigger');
  const panels = $$('.panel');
  let openPanel = null, hoverTimer = null, closeTimer = null;
  const MOBILE = window.matchMedia('(max-width:992px)');

  function showPanel(id){
    if(MOBILE.matches) return;
    clearTimeout(closeTimer);
    if(openPanel === id) return;
    panels.forEach(p => p.classList.toggle('is-open', p.id === id));
    triggers.forEach(t => t.setAttribute('aria-expanded', String(t.dataset.panel === id)));
    if (scrim) scrim.classList.add('is-on');
    openPanel = id;
  }
  function hidePanel(){
    panels.forEach(p => p.classList.remove('is-open'));
    triggers.forEach(t => t.setAttribute('aria-expanded','false'));
    if (scrim) scrim.classList.remove('is-on');
    openPanel = null;
  }
  triggers.forEach(t => {
    const id = t.dataset.panel;
    t.addEventListener('mouseenter', () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => showPanel(id), 90); });
    t.addEventListener('mouseleave', () => { clearTimeout(hoverTimer); closeTimer = setTimeout(hidePanel, 140); });
    t.addEventListener('focus', () => showPanel(id));
    t.addEventListener('click', e => {
      if (t.tagName === 'A' && t.getAttribute('href') && !e.target.closest('.chev')) {
        return;
      }
      e.preventDefault();
      openPanel === id ? hidePanel() : showPanel(id);
    });
    t.addEventListener('keydown', e => {
      const i = triggers.indexOf(t);
      if(e.key === 'ArrowRight'){ e.preventDefault(); triggers[(i+1)%triggers.length].focus(); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); triggers[(i-1+triggers.length)%triggers.length].focus(); }
      else if(e.key === 'Escape'){ hidePanel(); t.focus(); }
    });
  });
  panels.forEach(p => {
    p.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    p.addEventListener('mouseleave', () => { closeTimer = setTimeout(hidePanel, 140); });
  });
  if (scrim) scrim.addEventListener('click', hidePanel);
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && openPanel) hidePanel(); });
  document.addEventListener('click', e => {
    if(openPanel && !e.target.closest('.panel') && !e.target.closest('.trigger')) hidePanel();
  });

  /* ═══════════════ SCROLL SHADOW ═══════════════ */
  if (document.querySelector(".nav-v9")) {
    var lastScrollTop = 0;
    window.addEventListener("scroll", function () {
        const n = document.querySelector(".nav-v9");
        window.pageYOffset > 10 ? n.classList.add("header-bg") : n.classList.remove("header-bg");
        let scrollST = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollST > lastScrollTop) {
            n.classList.remove("sc-up");
            n.classList.add("sc-down");
        } else {
            n.classList.remove("sc-down");
            n.classList.add("sc-up");
        }
        lastScrollTop = scrollST <= 0 ? 0 : scrollST;
    });
  }

  /* ═══════════════ COMMAND PALETTE ═══════════════ */
  const cmdk = $('#cmdk'), cInput = $('#cmdk-input'), cResults = $('#cmdk-results'), cEmpty = $('#cmdk-empty');
  let cActive = -1;

  function cmdkOpen(){
    hidePanel();
    if (!cmdk) return;
    cmdk.classList.add('is-on');
    document.body.style.overflow = 'hidden';
    if (cInput) {
      cInput.value = '';
      cmdkRender('');
      setTimeout(() => cInput.focus(), 40);
    }
  }
  function cmdkClose(){
    if (!cmdk) return;
    cmdk.classList.remove('is-on');
    if (!drawer || !drawer.classList.contains('is-on')) {
      document.body.style.overflow = '';
    }
    cActive = -1;
  }
  function score(it, q){
    const l = it.l.toLowerCase(), m = it.m.toLowerCase();
    if(l === q) return 100;
    if(l.startsWith(q)) return 80;
    if(l.includes(q)) return 60;
    if(m.includes(q)) return 30;
    if(q.split(/\s+/).every(t => (l+' '+m).includes(t))) return 20;
    return 0;
  }
  function cmdkRender(q){
    if (!cResults) return;
    q = q.toLowerCase().trim();
    cActive = -1;
    let matches = !q ? CMDK_INDEX.slice()
      : CMDK_INDEX.map(it => ({it, s:score(it,q)})).filter(x => x.s>0).sort((a,b) => b.s-a.s).map(x => x.it);
    while(cResults.firstChild) cResults.removeChild(cResults.firstChild);
    if(!matches.length){
      cResults.style.display = 'none'; 
      if (cEmpty) {
        cEmpty.style.display = 'block';
        const empQ = $('#cmdk-empty-q');
        if (empQ) empQ.textContent = q;
      }
      return;
    }
    cResults.style.display = ''; 
    if (cEmpty) cEmpty.style.display = 'none';
    const groups = {};
    matches.forEach(it => { (groups[it.g] = groups[it.g] || []).push(it); });
    let idx = 0;
    Object.keys(groups).forEach(g => {
      const gh = document.createElement('div'); gh.className = 'cmdk__group'; gh.textContent = g;
      cResults.appendChild(gh);
      groups[g].forEach(it => {
        const a = document.createElement('a');
        a.className = 'cmdk__item'; 
        a.href = it.u; 
        a.setAttribute('role','option'); 
        a.dataset.idx = idx;
        const ico = document.createElement('div'); ico.className = 'cmdk__ico';
        const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 16 16'); svg.setAttribute('fill','none');
        svg.innerHTML = CMDK_ICON[it.i] || CMDK_ICON.co;
        ico.appendChild(svg); a.appendChild(ico);
        const tx = document.createElement('div'); tx.className = 'cmdk__txt';
        const lbl = document.createElement('div'); lbl.className = 'cmdk__lbl';
        if(q){
          const qe = q.replace(/[-[\]{}()*+?.\\^$|]/g,'\\$&');
          it.l.split(new RegExp('('+qe+')','ig')).forEach(p => {
            if(p.toLowerCase() === q){ const mk = document.createElement('mark'); mk.textContent = p; lbl.appendChild(mk); }
            else if(p) lbl.appendChild(document.createTextNode(p));
          });
        } else lbl.textContent = it.l;
        const meta = document.createElement('div'); meta.className = 'cmdk__meta'; meta.textContent = it.m;
        tx.appendChild(lbl); tx.appendChild(meta); a.appendChild(tx);
        const go = document.createElement('span'); go.className = 'cmdk__go'; go.textContent = 'Enter ↵';
        a.appendChild(go);
        a.addEventListener('mouseenter', () => setActive(parseInt(a.dataset.idx)));
        cResults.appendChild(a); idx++;
      });
    });
    setActive(0);
  }
  const items = () => $$('.cmdk__item');
  function setActive(i){
    const els = items(); if(!els.length) return;
    cActive = Math.max(0, Math.min(els.length-1, i));
    els.forEach((el,n) => el.classList.toggle('is-active', n === cActive));
    if (els[cActive]) els[cActive].scrollIntoView({block:'nearest'});
  }
  if (cInput) {
    cInput.addEventListener('input', () => cmdkRender(cInput.value));
    cInput.addEventListener('keydown', e => {
      const els = items();
      if(e.key === 'ArrowDown'){ e.preventDefault(); setActive(cActive+1); }
      else if(e.key === 'ArrowUp'){ e.preventDefault(); setActive(cActive-1); }
      else if(e.key === 'Enter'){ e.preventDefault(); if(els[cActive]) window.location.href = els[cActive].href; }
      else if(e.key === 'Escape'){ e.preventDefault(); cmdkClose(); }
    });
  }
  const cmdkCloser = $('[data-cmdk-close]');
  if (cmdkCloser) cmdkCloser.addEventListener('click', cmdkClose);
  const cmdkEscBtn = $('.cmdk__esc');
  if (cmdkEscBtn) cmdkEscBtn.addEventListener('click', cmdkClose);
  const st = $('#search-trigger');
  if (st) {
    st.addEventListener('click', cmdkOpen);
    st.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); cmdkOpen(); } });
  }
  const mst = $('#mobile-search-trigger');
  if (mst) {
    mst.addEventListener('click', () => { drawerHide(); cmdkOpen(); });
  }
  const dst = $('#drawer-search-trigger');
  if (dst) {
    dst.addEventListener('click', () => { drawerHide(); cmdkOpen(); });
  }
  document.addEventListener('keydown', e => {
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){ 
      e.preventDefault(); 
      if (cmdk) cmdk.classList.contains('is-on') ? cmdkClose() : cmdkOpen(); 
    }
  });

  /* ═══════════════ MOBILE DRAWER ═══════════════ */
  const hamb = $('#hamb'), drawer = $('#drawer'), drawerOv = $('#drawer-ov'), drawerClose = $('#drawer-close');
  function drawerOpen(){ 
    if (drawer) drawer.classList.add('is-on'); 
    if (drawerOv) drawerOv.classList.add('is-on'); 
    if (hamb) { hamb.classList.add('is-open'); hamb.setAttribute('aria-expanded','true'); }
    document.body.style.overflow = 'hidden'; 
  }
  function drawerHide(){ 
    if (drawer) drawer.classList.remove('is-on'); 
    if (drawerOv) drawerOv.classList.remove('is-on'); 
    if (hamb) { hamb.classList.remove('is-open'); hamb.setAttribute('aria-expanded','false'); }
    document.body.style.overflow = ''; 
  }
  if (hamb) hamb.addEventListener('click', () => (drawer && drawer.classList.contains('is-on')) ? drawerHide() : drawerOpen());
  if (drawerClose) drawerClose.addEventListener('click', drawerHide);
  if (drawerOv) drawerOv.addEventListener('click', drawerHide);
  if (drawer) {
    drawer.querySelectorAll('a[href]').forEach(link => {
      link.addEventListener('click', drawerHide);
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-on')) {
      drawerHide();
    }
  });

  $$('.acc').forEach(acc => {
      acc.addEventListener('click', () => {
          const body = document.getElementById(acc.dataset.acc);
          const isOpen = acc.classList.contains('is-open');
          $$('.acc').forEach(otherAcc => {
              otherAcc.classList.remove('is-open');
              otherAcc.setAttribute('aria-expanded', 'false');
              const otherBody = document.getElementById(otherAcc.dataset.acc);
              if (otherBody) otherBody.classList.remove('is-open');
          });
          if (!isOpen && body) {
              acc.classList.add('is-open');
              acc.setAttribute('aria-expanded', 'true');
              body.classList.add('is-open');
          }
      });
  });
  $$('.acc-sub').forEach(sub => {
    sub.addEventListener('click', () => {
        const inner = sub.nextElementSibling;
        const isOpen = sub.classList.contains('is-open');
        $$('.acc-sub').forEach(otherSub => {
            otherSub.classList.remove('is-open');
            const otherInner = otherSub.nextElementSibling;
            if (otherInner && otherInner.classList.contains('acc-inner')) otherInner.classList.remove('is-open');
        });
        if (!isOpen && inner && inner.classList.contains('acc-inner')) {
            sub.classList.add('is-open');
            inner.classList.add('is-open');
        }
    });
  });

  MOBILE.addEventListener('change', () => { hidePanel(); drawerHide(); });

  /* ═══════════════ SECTION-ACTIVE ON LOAD ═══════════════ */
  const path = window.location.pathname;
  const sectionMap = {
    'p-services':['/services','/ai','/data','/cloud','/custom-software'],
    'p-solutions':['/solutions'],
    'p-hire':['/hire','/dedicated-teams'],
    'p-company':['/company','/case-studies','/about','/blog','/contact']
  };
  Object.keys(sectionMap).forEach(pid => {
    if(sectionMap[pid].some(pre => path.startsWith(pre))){
      const t = triggers.find(x => x.dataset.panel === pid);
      if(t) t.classList.add('is-section');
    }
  });
})();
