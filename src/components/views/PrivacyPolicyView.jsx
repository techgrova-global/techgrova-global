export default function PrivacyPolicyView({ pageData = {}, site = {}, faqs = [], cmsSections = [], currentPath = '/' }) {
  return (
    <>


<main style={{ padding: '140px 0 100px', background: '#0b1120' }}>
  <div className="cmn-container" style={{ maxWidth: '900px', margin: '0 auto', color: '#cbd5e1', lineHeight: '1.8' }}>
    <h1 style={{ fontSize: '40px', fontWeight: '800', color: '#ffffff', marginBottom: '12px' }}>Privacy Policy</h1>
    <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '40px' }}>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>1. Information We Collect</h2>
    <p>At {site.brandName}, we respect your privacy. We only collect the details we need to answer your questions, plan your project, and share updates—such as your name, work email, phone number, and project notes.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>2. How We Protect Your Ideas and Data</h2>
    <p>We keep all client files and messages strictly private. Before you share sensitive business ideas or code, we sign a legal Non-Disclosure Agreement (NDA). All source code, designs, and files we create for you belong 100% to you.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>3. Privacy Rules &amp; Standards</h2>
    <p>{site.brandName} follows major privacy laws including GDPR and CCPA, and keeps certified ISO/IEC 27001 security practices to keep your data safe.</p>

    <h2 style={{ fontSize: '24px', color: '#ffffff', marginTop: '36px', marginBottom: '16px' }}>4. Questions About Privacy</h2>
    <p>If you have questions or want to update or remove your data, please email our privacy team at <a href={`mailto:${site.email}`} style={{ color: '#38bdf8' }}>{site.email}</a>.</p>
  </div>
</main>



    </>
  );
}
