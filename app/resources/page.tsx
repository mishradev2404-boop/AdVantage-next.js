import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

export default function ResourcesPage() {
  return (
    <>
      <section className="services-hero" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <h1>LinkedIn Advertising Resources</h1>
          <p>
            Playbooks, case studies, and industry insights to keep your campaigns sharper than the competition.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Resources</h2>
            <p>Deep-dive guides and tactical playbooks for LinkedIn advertising success.</p>
          </div>

          <div className="card-grid">
            <div className="service-card">
              <h3>LinkedIn Ad Targeting Playbook</h3>
              <p>
                A comprehensive guide to audience targeting strategies that actually work. Learn how to layer 
                job titles, seniority, and company attributes for precision reach.
              </p>
              <div style={{ marginTop: '20px', padding: '12px 20px', background: 'var(--surface-light)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Topics covered:</strong> Audience segmentation, ABM targeting, lookalike audiences, 
                retargeting strategies
              </div>
            </div>

            <div className="service-card">
              <h3>Creative Best Practices for B2B</h3>
              <p>
                What works in the LinkedIn feed vs. what gets scrolled past. Real examples and A/B test results 
                from 500+ campaigns.
              </p>
              <div style={{ marginTop: '20px', padding: '12px 20px', background: 'var(--surface-light)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Topics covered:</strong> Ad formats, copywriting frameworks, visual hierarchy, 
                CTA optimization
              </div>
            </div>

            <div className="service-card">
              <h3>LinkedIn Algorithm Deep Dive</h3>
              <p>
                How the LinkedIn algorithm actually works in 2024, based on insider insights and extensive testing 
                across industries.
              </p>
              <div style={{ marginTop: '20px', padding: '12px 20px', background: 'var(--surface-light)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Topics covered:</strong> Organic reach factors, paid amplification, engagement signals, 
                timing strategies
              </div>
            </div>

            <div className="service-card">
              <h3>B2B Attribution Models</h3>
              <p>
                Stop relying on last-click attribution. Learn how to properly measure LinkedIn's impact on your 
                full sales funnel.
              </p>
              <div style={{ marginTop: '20px', padding: '12px 20px', background: 'var(--surface-light)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Topics covered:</strong> Multi-touch attribution, CRM integration, pipeline tracking, 
                ROI calculation
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: 'var(--surface-light)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Industry Case Studies</h2>
            <p>Real results from real campaigns across different sectors.</p>
          </div>

          <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            <div className="service-card">
              <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px' }}>
                SaaS
              </div>
              <h3>How a B2B SaaS Company Cut CPL by 62%</h3>
              <p>
                From spray-and-pray targeting to surgical precision. A 6-month journey to qualified pipeline.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>62%</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>CPL Reduction</span>
              </div>
            </div>

            <div className="service-card">
              <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px' }}>
                Financial Services
              </div>
              <h3>$2M in Pipeline from LinkedIn Ads</h3>
              <p>
                How a mid-market financial consultancy went from cold outreach to inbound qualified leads.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>$2M+</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Pipeline Generated</span>
              </div>
            </div>

            <div className="service-card">
              <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px' }}>
                Professional Services
              </div>
              <h3>3.5x ROAS for a Legal Tech Startup</h3>
              <p>
                Targeting in-house counsel and legal ops professionals with precision messaging that converted.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>3.5x</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Return on Ad Spend</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-cta">
        <div className="container footer-grid">
          <div className="footer-text">
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>
              Want More Insights Like These?
            </h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
              Get our monthly newsletter with LinkedIn ad tactics, algorithm updates, and exclusive case studies.
            </p>
          </div>
          
          <div className="footer-form">
            <ContactForm formId="newsletter-form" showCompany={false} buttonText="Subscribe" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
