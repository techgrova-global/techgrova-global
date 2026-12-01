export default function TermsView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


<main style={{ padding: '140px 0 100px', background: '#0b1120' }}>
  <div className="cmn-container" style={{ maxWidth: '900px', margin: '0 auto', color: '#cbd5e1', lineHeight: '1.8' }}>
    <h1 style={{ fontSize: '40px', fontWeight: '800', color: '#ffffff', marginBottom: '12px' }}>Terms of Service</h1>
    <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '40px' }}>Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>1. Using Our Website and Services</h2>
    <p>By using our website or working with {site.brandName} for software development or consulting, you agree to these Terms of Service and any project agreement signed between us.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>2. Full Ownership of Your Code</h2>
    <p>Unless we agree otherwise in writing, all software code, designs, and documents created by {site.brandName} for your project belong 100% to you once paid for.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>3. Service Quality &amp; Risk-Free Trial</h2>
    <p>We commit to clear sprint updates, automated testing, and a risk-free trial period for dedicated developers. If an assigned developer is not the right fit during the trial, we will replace them quickly or pause charges.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>4. Contact Us</h2>
    <p>For legal questions, please email <a href={`mailto:${site.email}`} style={{ color: '#38bdf8' }}>{site.email}</a>.</p>
  </div>
</main>



    </>
  );
}
