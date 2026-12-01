'use client';

import CmsFullPage from '../layout/CmsFullPage';

export default function AboutView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


  {/* Main About Content */}
  <main>
    <section className="hero-section for-about-section">
      <div className="container">
        <div className="dis-flex items-center">
          <div className="flex-2 header-left-content">
            <div className="for-client-logo-box dis-flex">
              <div className="logo-box logo1"></div>
              <div className="logo-box logo2"></div>
              <div className="logo-box logo3"></div>
              <div className="logo-box logo4"></div>
            </div>
            <h1>{typeof pageData !== 'undefined' && pageData.heading ? pageData.heading : 'Building Reliable Software With Clear Ownership'}</h1>
            <p>{typeof pageData !== 'undefined' && pageData.description ? pageData.description : 'Techgrova Global builds custom software, upgrades old systems, and sets up AI tools for businesses around the world. With over 700 full-time engineers, we turn complex ideas into working products people love to use.'}</p>
          </div>
          <div className="flex-2 header-right-image">
            <picture>
              <source type="image/webp" srcSet="/assets/v3.0/images/about-img.png" />
              <source type="image/png" srcSet="/assets/v3.0/images/about-img.png" />
              <img src="/assets/v3.0/images/about-img.png" alt="Techgrova Global Architecture Center" width="780" height="528" />
            </picture>
          </div>
        </div>
      </div>
    </section>

    <section className="our-mission padding-t-120 padding-b-120">
      <div className="container">
        <div className="dis-flex">
          <div className="flex-2 left-box">
            <h2>Our Purpose</h2>
            <p>To make building software simple and stress-free by giving you skilled, dependable teams that share clear progress every week.</p>
          </div>
          <div className="flex-2 right-box">
            <div className="our-mission-text">
              <p>We help startups and growing companies avoid slow local hiring by building dedicated teams in India that match your work style, quality standards, and goals.</p>
              <div className="mission-person dis-flex">
                <div className="pesron-image">
                  <picture>
                    <img src="/assets/v3.0/images/our-mission-person.svg" width="115" height="108" alt="Executive Leadership" />
                  </picture>
                </div>
                <div className="pesron-info">
                  <h3>Leadership Team</h3>
                  <p>Techgrova Global Engineering Group</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="core-values bg-light">
      <div className="dis-flex">
        <div className="flex-2 left-box">
          <picture>
            <source type="image/webp" srcSet="/assets/v3.0/images/core-values.png" />
            <source type="image/png" srcSet="/assets/v3.0/images/core-values.png" />
            <img src="/assets/v3.0/images/core-values.png" width="853" height="1002" alt="Foundational Pillars" />
          </picture>
        </div>
        <div className="flex-2 right-box padding-t-100 padding-b-100">
          <h2>{typeof pageData !== 'undefined' && (pageData.overviewHeading || pageData.featuresHeading) ? (pageData.overviewHeading || pageData.featuresHeading) : 'What We Stand For'}</h2>
          {pageData?.bodyContent && pageData.bodyContent.trim() ? (
            <div
              style={{ marginBottom: '24px', fontSize: '15px', lineHeight: '1.7', color: 'var(--text-color, #94a3b8)' }}
              dangerouslySetInnerHTML={{ __html: pageData.bodyContent }}
            />
          ) : (
            <p>At Techgrova Global, every project follows four simple rules that guide how we write code, test features, and work with you.</p>
          )}
          <div className="dis-flex items-center core-outer">
            <div className="flex-2">
              <div className="box">
                <picture className="icon-box">
                  <source type="image/webp" srcSet="/assets/v3.0/images/core-icon01.png" />
                  <source type="image/png" srcSet="/assets/v3.0/images/core-icon01.png" />
                  <img src="/assets/v3.0/images/core-icon01.png" alt="Clean Code" width="67" height="45" />
                </picture>
                <h3>Clean, Lasting Code</h3>
                <p>We write organized, well-tested code so your software stays easy to update and grow over time.</p>
              </div>
            </div>
            <div className="flex-2">
              <div className="box">
                <picture className="icon-box">
                  <source type="image/webp" srcSet="/assets/v3.0/images/core-icon02.png" />
                  <source type="image/png" srcSet="/assets/v3.0/images/core-icon02.png" />
                  <img src="/assets/v3.0/images/core-icon02.png" alt="Full Ownership" width="55" height="46" />
                </picture>
                <h3>Full Ownership</h3>
                <p>Our engineers take responsibility for uptime, hitting sprint deadlines, and solving real business problems.</p>
              </div>
            </div>
            <div className="flex-2">
              <div className="box">
                <picture className="icon-box">
                  <source type="image/webp" srcSet="/assets/v3.0/images/core-icon03.png" />
                  <source type="image/png" srcSet="/assets/v3.0/images/core-icon03.png" />
                  <img src="/assets/v3.0/images/core-icon03.png" alt="Clear Updates" width="43" height="50" />
                </picture>
                <h3>Open Communication</h3>
                <p>You get direct Slack chat, live Jira task boards, and full visibility into code changes and timelines.</p>
              </div>
            </div>
            <div className="flex-2">
              <div className="box">
                <picture className="icon-box">
                  <source type="image/webp" srcSet="/assets/v3.0/images/core-icon02.png" />
                  <source type="image/png" srcSet="/assets/v3.0/images/core-icon02.png" />
                  <img src="/assets/v3.0/images/core-icon02.png" alt="Always Improving" width="55" height="46" />
                </picture>
                <h3>Always Learning</h3>
                <p>We use trusted AI, cloud, and automation tools to help your team build better software faster.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="proud-existence-section padding-t-120 padding-b-120">
      <div className="container">
        <div className="dis-flex top-content">
          <div className="flex-2">
            <h2>Over 20 Years of Building Great Software</h2>
          </div>
          <div className="flex-2">
            <p>From early web apps to modern cloud platforms and practical AI tools, Techgrova Global has grown to serve clients across North America, Europe, Australia, and India.</p>
          </div>
        </div>
        <div className="proud-existance-img margin-t-100 text-center">
          <img src="/assets/images/about-proud-exist-img.png" alt="Company Timeline" width="1340" height="403" />
        </div>
      </div>
    </section>

    <section className="key-clients bg-light padding-t-120 padding-b-120">
      <div className="container">
        <div className="dis-flex clients-outer justify-sb items-center">
          <div className="flex-2 left-box">
            <div className="dis-flex items-center">
              <h2><a href="/case-studies">Trusted by Companies Worldwide</a></h2>
              <a className="title-link" href="/case-studies"></a>
            </div>
            <p>We build reliable software for leading companies in Finance, Healthcare, Shipping, Media, and SaaS.</p>
          </div>
          <div className="flex-2 right-box"></div>
        </div>
      </div>
    </section>

    <section className="awards bg-blue-linear padding-t-120 padding-b-120">
      <div className="container">
        <div className="dis-flex clients-outer justify-sb items-center">
          <div className="flex-2 left-box"></div>
          <div className="flex-2 right-box">
            <div className="dis-flex items-center">
              <h2>Certified Security &amp; Quality Standards</h2>
              <a className="title-link" href="/about"></a>
            </div>
            <p>ISO 27001 certified and SOC 2 Type II compliant, so your code, ideas, and customer data stay protected at every step.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="techgrova-our-team-section padding-t-150 padding-b-150 bg-dark-theme">
      <div className="container">
        <div className="head-txt text-center">
          <h2>Technical Practice Leadership</h2>
          <p>Our engineering leads combine deep systems architecture expertise with modern product delivery management.</p>
        </div>
        <div className="dis-flex">
          <div className="flex-4">
            <div className="profile-box">
              <picture>
                <img src="/assets/uploads/2022/04/our-team-1.png.webp" alt="Engineering Director" width="385" height="384" /> 
              </picture>
              <div className="profile-text">
                <h3>Marcus Vance</h3>
                <h5>Chief Technology Officer</h5>
                <p>Spearheads target-state cloud architecture, distributed systems engineering, and multi-region deployment governance across all client pods.</p>
              </div>
            </div>
          </div>
          <div className="flex-4">
            <div className="profile-box">
              <picture>
                <img src="/assets/uploads/2022/04/our-team-2.png.webp" alt="VP Cloud Operations" width="385" height="384" /> 
              </picture>
              <div className="profile-text">
                <h3>Arjun Mehta</h3>
                <h5>VP — Cloud &amp; DevOps Engineering</h5>
                <p>Directs our Kubernetes infrastructure practice, automated CI/CD security pipelines, and zero-downtime database modernization initiatives.</p>
              </div>
            </div>
          </div>
          <div className="flex-4">
            <div className="profile-box">
              <picture>
                <img src="/assets/uploads/2022/04/our-team-6.png.webp" alt="Head of AI Practice" width="384" height="384" /> 
              </picture>
              <div className="profile-text">
                <h3>Elena Rostova</h3>
                <h5>Head of Enterprise AI &amp; LLMOps</h5>
                <p>Leads our generative AI engineering, specialized agentic workflows, and secure vector database deployments for enterprise clients.</p>
              </div>
            </div>
          </div>
          <div className="flex-4">
            <div className="profile-box">
              <picture>
                <img src="/assets/uploads/2022/04/our-team-3.png.webp" alt="Director of Talent Operations" width="384" height="381" /> 
              </picture>
              <div className="profile-text">
                <h3>Siddharth Nair</h3>
                <h5>Director of Talent Operations &amp; GCC</h5>
                <p>Oversees technical talent screening, cognitive vetting, and culture-matching to ensure 14-day rapid deployment of senior engineers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="team-techgrova-section padding-b-120">
      <picture>
        <source type="image/webp" srcSet="/assets/uploads/2022/04/team-value-img-1.webp" />
        <source type="image/webp" srcSet="/assets/uploads/2022/04/team-value-img.png.webp" />
        <img src="/assets/uploads/2022/04/team-value-img.png.webp" alt="Techgrova Global Engineering Fellowship" width="1920" height="707" /> 
      </picture>
    </section>

    <section className="client-video-section bg-light padding-t-120 padding-b-120">
      <div className="container">
        <div className="head-txt text-center">
          <h2>Client Perspectives on Engineering Impact</h2>
          <p>Hear directly from CTOs, Founders, and VP of Products who partner with Techgrova Global to accelerate release velocity.</p>
        </div>		
        <div className="glider-contain client-testimonial-slider">
          <div className="glider">
            <div className="client-videos shadow-box">
              <div className="client-description bg-white">
                <p>Techgrova's principal architects spent time deconstructing our system constraints before recommending a strategy. That deep technical diligence is why our platform launched smoothly on day one.</p>
                <i className="star-rating"></i>
                <h3>James Kelly</h3>
                <span className="detail">Co-Founder, Miracle Choice</span>
              </div>
            </div>				

            <div className="client-videos shadow-box">
              <div className="client-description bg-white">
                <p>Their full-stack squad demonstrated exceptional architectural maturity. Code reviews were prompt, tests were exhaustive, and delivery milestones were met with clockwork precision.</p>
                <i className="star-rating"></i>
                <h3>Kris Bruynson</h3>
                <span className="detail">Director of Technology, Storloft</span>
              </div>
            </div>

            <div className="client-videos shadow-box">
              <div className="client-description bg-white">
                <p>A huge thank you to Techgrova Global. They assembled a specialized microservices pod within 10 days, allowing us to hit our venture funding milestones without delay.</p>
                <i className="star-rating"></i>
                <h3>Mohammed Mirza</h3>
                <span className="detail">Founder, FoodTech Group</span>
              </div>
            </div>

            <div className="client-videos shadow-box">
              <div className="client-description bg-white">
                <p>Techgrova engineered a one-of-a-kind clinical data portal with flawless HIPAA compliance and seamless multi-region deployment. Truly exceptional engineering craftsmanship.</p>
                <i className="star-rating"></i>
                <h3>Judith Mueller</h3>
                <span className="detail">Executive Director, Mueller Health Foundation</span>
              </div>
            </div>
          </div>
          <button aria-label="Previous" className="glider-prev vlazy"></button>
          <button aria-label="Next" className="glider-next vlazy"></button>
          <div role="tablist" className="dots"></div>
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
                <span>Schedule Consultation</span>
              </a>
              <a href="mailto:connect@techgrovaglobal.com" target="_blank">
                <i><img src="/assets/v6.0/images/home-images/connect-03.svg" alt="Email" width="20" height="20" /></i>
                <span>Email Our Architects</span>
              </a>
            </div>
            <div className="award-box">
              <p>Trusted by Tech Product Companies &amp; Global Enterprises</p>
              <div className="row-box">
                <div className="col-box dis-flex">
                  <div className="icon"><img src="/assets/v6.0/images/home-images/cont-01.svg" alt="Rigor" width="40" height="40" /></div>
                  <div className="desp">
                    <h4>20+ Years Rigor</h4>
                    <p>Disciplined engineering execution across 30+ sectors.</p>
                  </div>
                </div>
                <div className="col-box dis-flex">
                  <div className="icon"><img src="/assets/v6.0/images/home-images/cont-02.svg" alt="Shipments" width="40" height="40" /></div>
                  <div className="desp">
                    <h4>4,500+ Releases</h4>
                    <p>From zero-to-one MVPs to enterprise platforms.</p>
                  </div>
                </div>
                <div className="col-box dis-flex">
                  <div className="icon"><img src="/assets/v6.0/images/home-images/cont-03.svg" alt="Engineers" width="40" height="40" /></div>
                  <div className="desp">
                    <h4>700+ Engineers</h4>
                    <p>Pre-vetted senior software technologists.</p>
                  </div>
                </div>
              </div>
              <div className="client-stack">
                <ul>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-1.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-2.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-3.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-4.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-5.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-6.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-7.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                  <li><picture><img src="/assets/dev-img/crt-icons/ico-8.svg" alt="Accredited Partner" width="107" height="50" /></picture></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="right-box">
            <form id="contact-form-section" action="/api/consultation" className="contact-form-section" encType="multipart/form-data" method="POST" onSubmit={(e) => { e.preventDefault(); window.vcCmnFormValidation?.(false); }}>
              <div className="top-section">
               <h2>Schedule Technical Discovery</h2>
               <p>NDA executed upfront. Guaranteed response within 8 business hours.</p>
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
                  <label>Phone Number</label>
                    <input type="hidden" id="phone_code" name="pcode" defaultValue="0" />
                    <input type="text" autoComplete="off" className="input-field" id="cont_phpne" placeholder="+1 (555) 000-0000" defaultValue="" name="user-phone" />
                    <small>Error Message</small>
                  </div>
                </div>
                <div className="form-text-cont cont_country_section">
                  <div className="user-input">
                  <label>Country *</label>
                    <input className="input-field input-skype" autoComplete="off" id="cont_country" type="text" placeholder="Country" defaultValue="" name="user-country" />
                    <small>Error Message</small>
                  </div>
                </div>
                <div className="form-text-cont width-full step-one-select box-selserv">
                  <div className="user-input">
                    <label htmlFor="select-wehelp">Primary Engineering Need *</label>
                    <select className="wide selectize" name="we-help" id="select-wehelp" style={{ display: 'none' }} defaultValue="">
                      <option value="" disabled>Select an engagement model</option>
                      <optgroup label="Dedicated Engineering Pods">
                        <option value="dedicated_teams">Autonomous Engineering Squad (Tech Lead + Developers)</option>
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
                      <option value="catch_all">Architectural Discovery &amp; Scoping</option>
                    </select>
                    <small>Error Message</small>
                  </div>
                </div>
                <div className="form-text-cont width-full">
                  <div className="user-input">
                    <label>Project Brief &amp; Technical Requirements *</label>
                    <textarea className="input-field comment-input" autoComplete="off" id="user-req" placeholder="Outline your stack, timelines, key technical challenges, or team sizing..." name="user-req"></textarea>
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
                    <input type="hidden" name="page_url" defaultValue="/about" />
                                
                    <div className="btn-primary-two grey-right">
                      <input type="submit" id="submitButton" className="prime-submit" value="Submit Technical Inquiry" />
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

  {/* Global Footer */}
  

    </>
  );
}
