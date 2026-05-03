import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function ServicesPage() {
  return (
    <>
      <section className="services-hero">
        <div className="container">
          <h1>Specialized LinkedIn Solutions</h1>
          <p>
            We don't do general digital marketing. We do LinkedIn advertising, social media management, and 
            content marketing for B2B brands that need high-quality pipeline, not just clicks.
          </p>
        </div>
      </section>

      <section className="service-detail" id="strategy">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-content">
              <h2>Ad Strategy &amp; Campaign Management</h2>
              <p>
                Stop wasting budget on "brand awareness" that doesn't convert. We build full-funnel LinkedIn 
                strategies designed to reach decision-makers when they are ready to buy.
              </p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Precision Audience Mapping</h4>
                    <p>We target by job title, seniority, company size, and specific intent signals to ensure zero waste.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>High-Performance Creative</h4>
                    <p>Custom ad designs and copy tailored to the professional mindset of a LinkedIn user.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Daily Bid Optimization</h4>
                    <p>Human-led management paired with smart bidding to keep your CPL low and quality high.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="btn btn-primary">Start Your Strategy</Link>
            </div>
            <div className="detail-visual" style={{ padding: 0, overflow: 'hidden', background: 'var(--surface-light)' }}>
              <div style={{ height: '350px', background: 'linear-gradient(135deg, #e8f0fe 0%, #c7daf8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 600 }}>Strategy Visual</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-detail alt" id="reporting">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-visual" style={{ order: 2, padding: 0, overflow: 'hidden', background: 'var(--surface-light)' }}>
              <div style={{ height: '350px', background: 'linear-gradient(135deg, #f0f7ff 0%, #ddeeff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 600 }}>Reporting Visual</p>
              </div>
            </div>
            <div className="detail-content" style={{ order: 1 }}>
              <h2>Performance Review &amp; Reporting</h2>
              <p>
                Data without insight is just noise. Our reporting focuses on what matters to your board: 
                pipeline value and Customer Acquisition Cost (CAC).
              </p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Revenue-Focused Dashboards</h4>
                    <p>Track campaign performance against actual business outcomes, not vanity metrics.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Monthly Strategy Sessions</h4>
                    <p>Video walkthroughs of what we tested, what worked, and what we're changing next month.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Campaign Post-Mortems</h4>
                    <p>Radical transparency on wins and losses so your team learns and improves over time.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="btn btn-primary">Request Your Free Audit</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="service-detail" id="social">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-content">
              <h2>Social Media Management</h2>
              <p>
                Your LinkedIn Company Page is often the first place prospects check before a sales call. 
                Make sure it tells the right story.
              </p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Executive Ghostwriting</h4>
                    <p>Position your leadership as thought leaders with consistent, high-quality posts.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Brand Page Strategy</h4>
                    <p>Content calendars, carousel posts, and company updates that reinforce your authority.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Community Engagement</h4>
                    <p>We reply, engage, and build relationships on your behalf without sounding like a bot.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="btn btn-primary">Build Your Presence</Link>
            </div>
            <div className="detail-visual" style={{ padding: 0, overflow: 'hidden', background: 'var(--surface-light)' }}>
              <div style={{ height: '350px', background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 600 }}>Social Visual</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-detail alt" id="content">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-visual" style={{ order: 2, padding: 0, overflow: 'hidden', background: 'var(--surface-light)' }}>
              <div style={{ height: '350px', background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 600 }}>Content Visual</p>
              </div>
            </div>
            <div className="detail-content" style={{ order: 1 }}>
              <h2>Content Marketing</h2>
              <p>
                Fuel your campaigns with whitepapers, case studies, and thought leadership assets that 
                actually get downloaded and read.
              </p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Lead Magnet Creation</h4>
                    <p>Gated content designed to attract and qualify the right prospects.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Case Study Production</h4>
                    <p>Turn customer wins into compelling proof points for your campaigns.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Thought Leadership Articles</h4>
                    <p>Industry insights, trend reports, and hot takes that position you as the authority.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="btn btn-primary">Create Content That Converts</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-cta">
        <div className="container footer-grid">
          <div className="footer-text">
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>
              Ready to Scale Your B2B Pipeline?
            </h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
              Book a free consultation. We'll analyze your current setup and show you exactly where the 
              opportunities are hiding.
            </p>
          </div>
          
          <div className="footer-form">
            <ContactForm formId="services-contact-form" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
