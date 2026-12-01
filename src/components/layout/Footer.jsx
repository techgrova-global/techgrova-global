'use client';

export default function Footer({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>
<footer className="footer">
  <div className="container">
    <div className="dis-flex footer-top">
      <div className="cards">
        {/* <div className="card has-hover">
          <div className="normal">
            <div className="top-part-inner">
              <div className="img-part">
                <img src="/assets/v6.0/images/index-v10/us-smal.png" alt="United States Flag" />
              </div>
              <div className="country">
                <h4>San Francisco, USA</h4>
              </div>
            </div>
            <div className="address">
              <p>500 Howard Street, Suite 400, San Francisco, CA 94105</p>
            </div>
          </div>
          <div className="hover">
            <div className="img-part">
              <img src="/assets/v6.0/images/index-v10/us-big.png" alt="San Francisco Office" />
            </div>
            <div className="text-part">
              <h4>San Francisco, USA</h4>
              <a href="tel:+14156709558" style={{ fontSize: '13px' }}>+1 (415) 670-9558</a>
            </div>
          </div>
        </div> */}

        {/* <div className="card has-hover">
          <div className="normal">
            <div className="top-part-inner">
              <div className="img-part">
                <img src="/assets/v6.0/images/index-v10/l-small.png" alt="United Kingdom Flag" />
              </div>
              <div className="country">
                <h4>London, UK</h4>
              </div>
            </div>
            <div className="address">
              <p>1 Canada Square, Canary Wharf, London, E14 5AA</p>
            </div>
          </div>
          <div className="hover">
            <div className="img-part">
              <img src="/assets/v6.0/images/index-v10/us-big.png" alt="London Office" />
            </div>
            <div className="text-part">
              <h4>London, UK</h4>
              <a href="tel:+442081442605" style={{ fontSize: '13px' }}>+44 20 8144 2605</a>
            </div>
          </div>
        </div> */}

        {/* <div className="card has-hover">
          <div className="normal">
            <div className="top-part-inner">
              <div className="img-part">
                <img src="/assets/v6.0/images/index-v10/du-small.png" alt="Australia Flag" />
              </div>
              <div className="country">
                <h4>Sydney, Australia</h4>
              </div>
            </div>
            <div className="address">
              <p>Level 25, 100 Mount Street, North Sydney, NSW 2060</p>
            </div>
          </div>
          <div className="hover">
            <div className="img-part">
              <img src="/assets/v6.0/images/index-v10/du-big.png" alt="Sydney Office" />
            </div>
            <div className="text-part">
              <h4>Sydney, Australia</h4>
              <a href="tel:+61280057449" style={{ fontSize: '13px' }}>+61 2 8005 7449</a>
            </div>
          </div>
        </div> */}

        {/* <div className="card has-hover">
          <div className="normal">
            <div className="top-part-inner">
              <div className="img-part">
                <img src="/assets/v6.0/images/index-v10/ind-small.png" alt="India Flag" />
              </div>
              <div className="country">
                <h4>NCR Tech Hub, India</h4>
              </div>
            </div>
            <div className="address">
              <p>Building 10, Tower B, DLF Cyber City, Phase 2, Gurugram, 122002</p>
            </div>
          </div>
          <div className="hover">
            <div className="img-part">
              <img src="/assets/v6.0/images/index-v10/ind-big.png" alt="NCR Office" />
            </div>
            <div className="text-part">
              <h4>NCR Tech Hub, India</h4>
              <a href="tel:+911246709558"
                style={{ display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap' }}><svg viewBox="0 0 24 24"
                  width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                  strokeLinejoin="round" style={{ marginRight: '5px', flexShrink: '0' }}>
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z">
                  </path>
                </svg>+91 124 670 9558</a>
              <a href="https://wa.me/911246709558" target="_blank" rel="noopener"
                style={{ display: 'flex', alignItems: 'center', fontSize: '13px', whiteSpace: 'nowrap', marginTop: '0' }}><svg
                  viewBox="0 0 32 32" width="12" height="12" fill="currentColor"
                  style={{ marginRight: '5px', flexShrink: '0' }}>
                  <path
                    d="M16.001 3C9.001 3 3 9.001 3 16.001c0 2.397.667 4.65 1.822 6.577L3 29l6.604-1.797A12.94 12.94 0 0 0 16.001 29C23.001 29 29 23.001 29 16.001S23.001 3 16.001 3zm0 23.4a10.34 10.34 0 0 1-5.29-1.45l-.38-.22-3.92 1.07 1.05-3.82-.25-.39A10.36 10.36 0 1 1 26.4 16 10.37 10.37 0 0 1 16 26.4zm5.72-7.74c-.31-.16-1.85-.91-2.14-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.23-.68.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.56-1.86-1.74-2.17-.18-.31-.02-.48.14-.63.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62 0 1.54 1.13 3.03 1.29 3.24.16.21 2.23 3.41 5.41 4.78.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37z">
                  </path>
                </svg>Direct WhatsApp Desk</a>
            </div>
          </div>
        </div> */}
      </div>
    </div>
    <div className="dis-flex footer-middle">
      <div className="flex-5">
        <h4>About Techgrova</h4>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/case-studies">Client Stories</a></li>
          <li><a href="/solutions">Solutions</a></li>
          <li><a href="/services">Our Services</a></li>
          <li><a href="/contact">Contact Our Team</a></li>
        </ul>
      </div>
      <div className="flex-5">
        <h4>What We Build</h4>
        <ul>
          <li><a href="/services">Custom Software</a></li>
          <li><a href="/web-application-development">Web Applications</a></li>
          <li><a href="/mobile-application-development">Mobile Apps</a></li>
          <li><a href="/cloud-services">Cloud &amp; DevOps</a></li>
          <li><a href="/ai">AI &amp; Automation</a></li>
        </ul>
      </div>
      <div className="flex-5">
        <h4>Dedicated Developers</h4>
        <ul>
          <li><a href="/hire-developers/hire-ai-engineers">AI &amp; ML Developers</a></li>
          <li><a href="/hire-developers/hire-python-developers">Python Developers</a></li>
          <li><a href="/hire-developers/hire-reactjs-developers">React &amp; Next.js Developers</a></li>
          <li><a href="/hire-developers/devops">Cloud &amp; DevOps Engineers</a></li>
          <li><a href="/hire-developers/hire-nodejs-developers">Node.js Backend Developers</a></li>
        </ul>
      </div>
      <div className="flex-5">
        <h4>How We Work</h4>
        <ul>
          <li><a href="/hire">Dedicated Tech Teams</a></li>
          <li><a href="/it-staff-augmentation-services">Team Extension</a></li>
          <li><a href="/offshore-software-development-center-india">India Development Hubs</a></li>
          <li><a href="/application-modernization">Software Upgrades</a></li>
        </ul>
      </div>
      <div className="flex-5">
        <h4>Who We Help</h4>
        <ul>
          <li><a href="/solutions">Digital Upgrades</a></li>
          <li><a href="/services">Growing Tech Companies</a></li>
        </ul>
      </div>
    </div>
    <div className="dis-flex footer-bottom"
      style={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
      <div className="flex-4 logo-box">
        <a href="/" aria-label="Techgrova Global Home" style={{ display: 'inline-block' }}>
          <img src="/assets/dev-img/techgrova-logo.png" alt="Techgrova Global" width="220" height="73"
            style={{ maxHeight: '48px', width: 'auto', objectFit: 'contain' }} />
        </a>
        <p style={{ fontSize: '13px', color: '#80838D', marginTop: '6px', fontWeight: '500' }}>Simple, Reliable Software &amp;
          Dedicated Tech Teams.</p>
      </div>
      <div className="flex-4 social-box">
        <h3>Follow Us</h3>
        <div className="dis-flex">
          <a href="https://www.linkedin.com/company/techgrova-global" target="_blank"
            rel="nofollow external noopener noreferrer" aria-label="LinkedIn">
            <picture>
              <img src="/assets/v6.0/images/home-images/soc-01.svg" width="29" height="29" alt="linkedin" />
            </picture>
          </a>
          <a href="https://x.com/TechgrovaGlobal" target="_blank" rel="nofollow external noopener noreferrer"
            aria-label="Twitter">
            <picture>
              <img src="/assets/v6.0/images/home-images/soc-03.svg" width="29" height="29" alt="twitter" />
            </picture>
          </a>
          <a href="https://www.facebook.com/TechgrovaGlobal" target="_blank" rel="nofollow external noopener noreferrer"
            aria-label="Facebook">
            <picture>
              <img src="/assets/v6.0/images/home-images/soc-02.svg" width="29" height="29" alt="facebook" />
            </picture>
          </a>
          <a href="https://www.instagram.com/techgrovaglobal" target="_blank"
            rel="nofollow external noopener noreferrer" aria-label="Instagram">
            <picture>
              <img src="/assets/v6.0/images/home-images/soc-04.svg" width="29" height="29" alt="instagram" />
            </picture>
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="nofollow external noopener noreferrer"
            aria-label="YouTube">
            <picture>
              <img src="/assets/v6.0/images/home-images/soc-05.svg" width="29" height="29" alt="youtube" />
            </picture>
          </a>
        </div>
      </div>
    </div>
  </div>
  <div className="footer-copyright">
    <div className="container">
      <div className="copyrigh-cont">
        <div className="cright">Copyright © {new Date().getFullYear()}
            {(typeof site !=='undefined' && site.brandName) ? site.brandName : 'Techgrova Global'} Inc. All Rights
              Reserved. ISO 27001 Certified &amp; SOC 2 Type II Compliant.</div>
        <div className="cright-links">
          <ul>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li style={{ margin: '0 10px' }}><a href="/terms">Terms of Service</a></li>
            <li style={{ margin: '0 10px' }}><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</footer>
<div className="popup-section">
  <div id="intentPopup" className="popup-wrapper exit-intent-popup">
    <div className="popWrap">
      <div className="popup-content">
        <span className="closeicon" onClick={() => window.closeIntPopUp?.('intentPopup', false)}>
          <img width="11" height="11" src="/assets/dev-img/cross-image.svg" alt="Dismiss Modal" />
        </span>
        <h2>Build Your Software Faster</h2>
        <h3>Ready to add a skilled software team without months of local hiring?</h3>
        <p>Our senior tech leads will review your needs, share a clear plan, and match you with pre-tested developers
          within 14 days.</p>
        <div className="ctasec"><a href="/contact" className="book-btn" rel="follow">Book a Free Call</a></div>
      </div>
    </div>
  </div>
</div>
    </>
  );
}
