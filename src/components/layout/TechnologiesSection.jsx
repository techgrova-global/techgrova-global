export default function TechnologiesSection({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>
{/* ═══════════════════════════════════════════════════════════════
     TECHNOLOGIES WE WORK WITH (GLOBAL SHARED SECTION)
     ═══════════════════════════════════════════════════════════════ */}
<section className="vco-wrap tech-showcase-section padding-t-90 padding-b-90" id="tech-showcase">
  <div className="container">
    {/* Header */}
    <div className="vco-header text-center">
      <div className="vco-eyebrow-wrap">
        <span className="vco-eyebrow">Our Tech Stack</span>
      </div>
      <h2>Technologies We Work With</h2>
      <p className="vco-subtitle">
        We build fast, dependable software using trusted frameworks, modern cloud hosting, and practical AI tools made to grow with your business.
      </p>
      
      {/* Interactive Category Filter Tabs */}
      <div className="tech-filter-tabs" role="tablist" aria-label="Technology Categories">
        <button className="tech-tab active" data-filter="all" role="tab" aria-selected="true">All Stacks</button>
        <button className="tech-tab" data-filter="frontend" role="tab" aria-selected="false">Frontend</button>
        <button className="tech-tab" data-filter="backend" role="tab" aria-selected="false">Backend</button>
        <button className="tech-tab" data-filter="fullstack" role="tab" aria-selected="false">Full-Stack</button>
        <button className="tech-tab" data-filter="mobile" role="tab" aria-selected="false">Mobile</button>
        <button className="tech-tab" data-filter="cloud" role="tab" aria-selected="false">Cloud &amp; DevOps</button>
        <button className="tech-tab" data-filter="data-ai" role="tab" aria-selected="false">Data &amp; AI</button>
        <button className="tech-tab" data-filter="enterprise" role="tab" aria-selected="false">Enterprise</button>
        <button className="tech-tab" data-filter="qa" role="tab" aria-selected="false">QA &amp; Security</button>
      </div>
    </div>

    {/* Technology Cards Grid */}
    <div className="vco-grid" id="tech-grid">
      {/* 1. Frontend */}
      <div className="vco-card" data-category="frontend">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          </div>
          <span className="vco-cat-name">Frontend Engineering</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-reactjs-developers">
              <img src="/assets/uploads/2026/06/react.svg" alt="React" width="18" height="18" loading="lazy" />
              <span>React.js</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-vuejs-developers">
              <img src="/assets/uploads/2026/06/vuedotjs.svg" alt="Vue" width="18" height="18" loading="lazy" />
              <span>Vue.js</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/angular">
              <img src="/assets/uploads/2026/06/angular.svg" alt="Angular" width="18" height="18" loading="lazy" />
              <span>Angular</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-reactjs-developers">
              <img src="/assets/uploads/2026/06/nestjs-1.svg" alt="Next.js" width="18" height="18" loading="lazy" />
              <span>Next.js</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-nodejs-developers">
              <img src="/assets/uploads/2026/06/typescript.svg" alt="TypeScript" width="18" height="18" loading="lazy" />
              <span>TypeScript</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-javascript-developers">
              <img src="/assets/uploads/2022/07/javascript_dark-1.png.webp" alt="JavaScript" width="18" height="18" loading="lazy" />
              <span>JavaScript</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Backend */}
      <div className="vco-card" data-category="backend">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
          </div>
          <span className="vco-cat-name">Backend Architecture</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-nodejs-developers">
              <img src="/assets/uploads/2026/06/nodejs.svg" alt="Node.js" width="18" height="18" loading="lazy" />
              <span>Node.js</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-python-developers">
              <img src="/assets/uploads/2026/06/python-1.svg" alt="Python" width="18" height="18" loading="lazy" />
              <span>Python / FastAPI</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-java-developers">
              <img src="/assets/uploads/2026/06/java.svg" alt="Java" width="18" height="18" loading="lazy" />
              <span>Java &amp; Spring</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-dotnet-developers">
              <img src="/assets/uploads/2026/06/dotnet-1.svg" alt=".NET" width="18" height="18" loading="lazy" />
              <span>.NET Core</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/golang-web">
              <img src="/assets/uploads/2026/06/go.svg" alt="Go" width="18" height="18" loading="lazy" />
              <span>Go (Golang)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-php-developers">
              <img src="/assets/uploads/2022/06/light-php-icon.webp" alt="PHP" width="18" height="18" loading="lazy" />
              <span>PHP / Laravel</span>
            </a>
          </div>
          <div className="vco-chip">
            <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
            <span>Ruby on Rails</span>
          </div>
        </div>
      </div>

      {/* 3. Full-Stack */}
      <div className="vco-card" data-category="fullstack">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
          </div>
          <span className="vco-cat-name">Full-Stack Stacks</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-mern-stack-developers">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span>MERN Stack</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/mean-stack">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
              <span>MEAN Stack</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-full-stack-developers">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
              <span>Full-Stack Pods</span>
            </a>
          </div>
          <div className="vco-chip">
            <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            <span>GraphQL &amp; REST APIs</span>
          </div>
          <div className="vco-chip">
            <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
            <span>Jamstack &amp; Serverless</span>
          </div>
        </div>
      </div>

      {/* 4. Mobile */}
      <div className="vco-card" data-category="mobile">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
          </div>
          <span className="vco-cat-name">Mobile Engineering</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-react-native-developers">
              <img src="/assets/uploads/2026/06/react-native.svg" alt="React Native" width="18" height="18" loading="lazy" />
              <span>React Native</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-flutter-developers">
              <img src="/assets/uploads/2026/06/flutter.svg" alt="Flutter" width="18" height="18" loading="lazy" />
              <span>Flutter (Dart)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-ios-developers">
              <img src="/assets/uploads/2026/06/ios-apple.svg" alt="iOS" width="18" height="18" loading="lazy" />
              <span>iOS (Swift / SwiftUI)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-android-developers">
              <img src="/assets/uploads/2026/06/android.svg" alt="Android" width="18" height="18" loading="lazy" />
              <span>Android (Kotlin)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-dotnet-developers">
              <img src="/assets/uploads/2026/06/dotnet.svg" alt=".NET MAUI" width="18" height="18" loading="lazy" />
              <span>.NET MAUI</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-flutter-developers">
              <img src="/assets/uploads/2026/06/ionic-1.svg" alt="Ionic" width="18" height="18" loading="lazy" />
              <span>Ionic Framework</span>
            </a>
          </div>
        </div>
      </div>

      {/* 5. Cloud & DevOps */}
      <div className="vco-card" data-category="cloud">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
          </div>
          <span className="vco-cat-name">Cloud &amp; DevOps</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-aws-developers">
              <img src="/assets/uploads/2026/06/aws.svg" alt="AWS" width="18" height="18" loading="lazy" />
              <span>Amazon Web Services (AWS)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/azure">
              <img src="/assets/uploads/2026/06/microsoft-azure.svg" alt="Azure" width="18" height="18" loading="lazy" />
              <span>Microsoft Azure</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/cloud-services/google-cloud">
              <img src="/assets/uploads/2026/06/googlecloud.svg" alt="Google Cloud" width="18" height="18" loading="lazy" />
              <span>Google Cloud (GCP)</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire/kubernetes-engineers">
              <img src="/assets/uploads/2026/06/docker-1.svg" alt="Docker" width="18" height="18" loading="lazy" />
              <span>Docker &amp; Kubernetes</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/cloud-services/devops-automation">
              <img src="/assets/uploads/2026/06/terraform-1.svg" alt="Terraform" width="18" height="18" loading="lazy" />
              <span>Terraform &amp; IaC</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/devops">
              <img src="/assets/uploads/2026/04/DevOps-Deployment-Systems.svg" alt="DevOps" width="18" height="18" loading="lazy" />
              <span>CI/CD &amp; GitOps</span>
            </a>
          </div>
        </div>
      </div>

      {/* 6. Data & AI */}
      <div className="vco-card" data-category="data-ai">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 0 1 10 10"></path></svg>
          </div>
          <span className="vco-cat-name">Data &amp; Artificial Intelligence</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/ai/generative-ai-services">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>
              <span>Generative AI &amp; LLMs</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/ai/custom-ai-agent-development">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              <span>Autonomous AI Agents</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-ai-engineers">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              <span>Machine Learning &amp; PyTorch</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/data-engineering">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
              <span>Data Engineering &amp; ETL</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/data/warehouse">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
              <span>Snowflake &amp; BigQuery</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/data/analytics">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
              <span>Power BI &amp; Analytics</span>
            </a>
          </div>
        </div>
      </div>

      {/* 7. Enterprise & ERP */}
      <div className="vco-card" data-category="enterprise">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </div>
          <span className="vco-cat-name">Enterprise Platforms</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/salesforce">
              <img src="/assets/uploads/2026/06/salesforce.svg" alt="Salesforce" width="18" height="18" loading="lazy" />
              <span>Salesforce &amp; LWC</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire/sap-developers">
              <img src="/assets/uploads/2022/05/sap_light.webp" alt="SAP" width="18" height="18" loading="lazy" />
              <span>SAP &amp; ABAP</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/microsoft/dynamics">
              <img src="/assets/uploads/2022/05/ce_SharePoint_2019226128147present_1.webp" alt="SharePoint" width="18" height="18" loading="lazy" />
              <span>SharePoint &amp; Dynamics</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-php-developers">
              <img src="/assets/uploads/2022/07/magentoopen-dark.png.webp" alt="Magento" width="18" height="18" loading="lazy" />
              <span>Magento Commerce</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/hire-developers/hire-wordpress-developers">
              <img src="/assets/uploads/2026/06/wordpress.svg" alt="WordPress" width="18" height="18" loading="lazy" />
              <span>WordPress &amp; Headless</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/servicenow-development">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              <span>ServiceNow Workflows</span>
            </a>
          </div>
        </div>
      </div>

      {/* 8. QA & Security */}
      <div className="vco-card" data-category="qa">
        <div className="vco-cat-head">
          <div className="vco-cat-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </div>
          <span className="vco-cat-name">QA &amp; Quality Engineering</span>
        </div>
        <div className="vco-chips">
          <div className="vco-chip has-link">
            <a href="/hire-developers/software-qa-testers-india">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>QA Automation Pods</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/automated-testing">
              <img src="/assets/uploads/2026/06/selenium.svg" alt="Selenium" width="18" height="18" loading="lazy" />
              <span>Selenium &amp; Cypress</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/automated-testing">
              <img src="/assets/uploads/2026/06/appium.svg" alt="Appium" width="18" height="18" loading="lazy" />
              <span>Appium Mobile Testing</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/quality-engineering">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <span>Performance &amp; Load Testing</span>
            </a>
          </div>
          <div className="vco-chip has-link">
            <a href="/services/cybersecurity">
              <svg className="vco-chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              <span>Pen Testing &amp; Security</span>
            </a>
          </div>
        </div>
      </div>
    </div>{/* /tech-grid */}

    {/* Bottom CTA Bar */}
    <div className="tech-cta-box text-center margin-t-50">
      <p>Need help with a custom tool or technology not listed above?</p>
      <a href="/contact" className="tech-hire-cta">
        <span>Talk to a Tech Lead</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </a>
    </div>
  </div>{/* /container */}
</section>

    </>
  );
}
