import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <h1>Your Competitors Are Already on LinkedIn. Let's Make Sure You're Winning.</h1>
          <p className="subhead">
            We live and breathe LinkedIn ads so you don't have to. Expect sharp targeting, creative that 
            actually converts, and reporting that tells the full story — not just the pretty parts.
          </p>
          
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">
              Schedule a Free Consultation
            </Link>
          </div>

          <div className="trust-bar">
            <div className="trust-item">LinkedIn Ads Obsessives</div>
            <div className="trust-item">Pipeline, Not Pageviews</div>
            <div className="trust-item">Radically Transparent Reporting</div>
            <div className="trust-item">Your Own Dedicated Team</div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat-card">
            <h3>500+</h3>
            <p>Campaigns Managed</p>
          </div>
          <div className="stat-card">
            <h3>3.2x</h3>
            <p>Average ROAS</p>
          </div>
          <div className="stat-card">
            <h3>40+</h3>
            <p>Industries Served</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>LinkedIn Certified</p>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need to Win on LinkedIn</h2>
            <p>From first click to closed deal — we've got the whole playbook.</p>
          </div>
          
          <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <article className="service-card">
              <h3>Ad Strategy &amp; Campaign Management</h3>
              <p>
                No cookie-cutter campaigns here. We craft LinkedIn strategies around your actual business 
                goals — from pinpoint audience targeting to creative that makes decision-makers stop scrolling.
              </p>
              <Link href="/services" className="card-link">Learn More</Link>
            </article>

            <article className="service-card">
              <h3>Social Media Management</h3>
              <p>
                Your LinkedIn presence isn't just about ads. We build your organic footprint with strategic 
                content that positions your brand as the industry authority decision-makers trust.
              </p>
              <Link href="/services" className="card-link">Learn More</Link>
            </article>

            <article className="service-card">
              <h3>Content Marketing</h3>
              <p>
                The content that converts on LinkedIn isn't the same as everywhere else. We create thought 
                leadership pieces, case studies, and assets that actually resonate with B2B buyers.
              </p>
              <Link href="/services" className="card-link">Learn More</Link>
            </article>

            <article className="service-card">
              <h3>Performance Review &amp; Reporting</h3>
              <p>
                Already running LinkedIn ads? Let's take a proper look under the hood. We'll tell you exactly 
                what's working, what's burning budget, and where the real wins are hiding.
              </p>
              <Link href="/contact" className="card-link">Request a Free Review</Link>
            </article>

            <article className="service-card">
              <h3>Resources &amp; Industry Insights</h3>
              <p>
                Juicy audience data, trend reports, and LinkedIn ad playbooks — all the good stuff to keep 
                your campaigns sharper than the competition.
              </p>
              <Link href="/resources" className="card-link">Browse Resources</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="industries">
        <div className="container">
          <div className="industry-layout">
            <div className="industry-text">
              <div className="section-header">
                <h2>We Speak Your Industry's Language</h2>
                <p>
                  If you think your sector is too niche for LinkedIn to work — we've probably already proved 
                  someone wrong in it.
                </p>
              </div>
              <Link href="/story" className="btn btn-secondary">See Our Story</Link>
            </div>
            
            <div className="industry-list">
              <div className="industry-item"><span className="check-icon">✔</span> Financial Services</div>
              <div className="industry-item"><span className="check-icon">✔</span> Technology &amp; SaaS</div>
              <div className="industry-item"><span className="check-icon">✔</span> Business Consulting</div>
              <div className="industry-item"><span className="check-icon">✔</span> Legal &amp; Professional</div>
              <div className="industry-item"><span className="check-icon">✔</span> Events &amp; Expos</div>
              <div className="industry-item"><span className="check-icon">✔</span> Climate &amp; Impact</div>
            </div>
          </div>
        </div>
      </section>

      <section className="story" id="about">
        <div className="container story-container">
          <div className="story-content">
            <h2>Why AdVantage Exists</h2>
            <p>
              Most agencies treat LinkedIn like a slightly more expensive Facebook. We built AdVantage because 
              that drives us mad. LinkedIn is the only place you can reach a CFO, a procurement head, and a 
              department director in a single campaign — but only if you actually know what you're doing. 
              Spoiler: we do.
            </p>
            <Link href="/story" className="btn btn-primary">Read Our Story</Link>
          </div>
          
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', opacity: 0.1 }}>
            <svg width="300" height="300" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="50" cy="50" r="40"></circle>
              <circle cx="50" cy="50" r="25"></circle>
              <circle cx="50" cy="50" r="10"></circle>
              <line x1="50" y1="0" x2="50" y2="100"></line>
              <line x1="0" y1="50" x2="100" y2="50"></line>
            </svg>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>Trusted by Business Leaders</h2>
          </div>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="t-text">
                We've seen a 40% increase in qualified leads since switching to AdVantage. They actually 
                understand B2B sales cycles.
              </p>
              <div className="client-info">
                <div className="client-avatar" style={{ background: '#aabdd4' }}></div>
                <div className="client-meta">
                  <h4>Maria Goncavales</h4>
                  <span>CFO, Laderate</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="t-text">
                The reporting is transparent and the results are real. No vanity metrics, just pipeline generation.
              </p>
              <div className="client-info">
                <div className="client-avatar" style={{ background: '#8fa0b5' }}></div>
                <div className="client-meta">
                  <h4>Michael Soveign</h4>
                  <span>Seven Energy</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="t-text">
                Finally, an agency that doesn't just copy-paste Facebook ads onto LinkedIn. The strategy is night and day.
              </p>
              <div className="client-info">
                <div className="client-avatar" style={{ background: '#73869c' }}></div>
                <div className="client-meta">
                  <h4>Jeffrey Cohen</h4>
                  <span>CEO, Nato Productions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-cta" id="contact">
        <div className="container footer-grid">
          <div className="footer-text">
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>
              Let's Turn Your LinkedIn Into a Lead Machine.
            </h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
              No hard sell, no fluff — just a straightforward conversation about what's possible for your business.
            </p>
          </div>
          
          <div className="footer-form">
            <ContactForm formId="home-contact-form" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
