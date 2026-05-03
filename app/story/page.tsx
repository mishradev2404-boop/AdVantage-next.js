import Link from 'next/link'
import Footer from '@/components/Footer'

export default function StoryPage() {
  return (
    <>
      <section className="story-hero">
        <div className="container">
          <h1>We Saw the Gap. We Built the Fix.</h1>
          <p>
            Born from within LinkedIn's own walls, AdVantage was founded to bring insider expertise to the 
            B2B world's most misunderstood advertising platform.
          </p>
        </div>
      </section>

      <section className="origin-section">
        <div className="container origin-grid">
          <div className="origin-content">
            <h2>The Insider's Epiphany</h2>
            <p>
              Our founding team spent years on the inside of LinkedIn — working directly within the platform's 
              ecosystem. That gave us a front-row seat to the advertising efforts of thousands of companies 
              across every imaginable industry.
            </p>
            <p>
              We noticed a recurring, painful pattern: brilliant B2B brands were burning budget. They were 
              using Google Search tactics or Meta "interest" targeting on a platform built for professional 
              identity. They were chasing vanity clicks while decision-makers scrolled right past them.
            </p>
            <p>
              We realized that the most powerful features of LinkedIn Ads—internal audience insights, emerging 
              ad formats, and specific algorithm updates—weren't being utilized because they aren't always 
              shared publicly. Most agencies were operating on outdated playbooks. And even fewer understood 
              how paid campaigns, organic content, and thought leadership work together to build true market 
              authority.
            </p>
            <p>
              So, we left the mothership to build the agency we knew was needed. One that speaks "LinkedIn" 
              as a native language and understands the entire ecosystem—from ads to content to community.
            </p>
          </div>
          <div className="highlight-box">
            <h3 style={{ marginBottom: '20px' }}>The AdVantage Difference</h3>
            <p style={{ fontWeight: 500, color: 'var(--text-main)', fontStyle: 'italic' }}>
              "We saw companies spending $50k a month with zero pipeline to show for it. It wasn't a LinkedIn 
              problem; it was a strategy gap. We founded AdVantage to close that gap."
            </p>
            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '48px', height: '4px', background: 'var(--primary)' }}></div>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Our Founding Mission
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="platform-section">
        <div className="container">
          <div className="section-header">
            <h2>Why LinkedIn Is Fundamentally Different</h2>
            <p>The biggest mistake in B2B marketing is treating every platform like it's "just another ad network."</p>
          </div>
          <div className="comparison-grid">
            <div className="comparison-card">
              <h3>The "Other" Guys</h3>
              <ul className="comparison-list">
                <li>Interest-based targeting (guessing intent)</li>
                <li>Impulse purchase mindset</li>
                <li>High churn, low LTV audiences</li>
                <li>Fragmented B2B data signals</li>
                <li>Short-form engagement focus</li>
              </ul>
            </div>
            <div className="comparison-card featured">
              <h3>The LinkedIn Reality</h3>
              <ul className="comparison-list">
                <li>Identity-based targeting (verified job titles)</li>
                <li>Professional intent &amp; long-term ROI</li>
                <li>Precise account-based marketing (ABM)</li>
                <li>Complex B2B sales cycle alignment</li>
                <li>Unique formats: Lead Gen Forms &amp; Thought Leader Ads</li>
              </ul>
            </div>
            <div className="comparison-card">
              <h3>The AdVantage Edge</h3>
              <ul className="comparison-list">
                <li>Inside-out algorithm knowledge</li>
                <li>Pipeline-first attribution models</li>
                <li>Proprietary bidding strategies</li>
                <li>Direct CRM &amp; sales funnel integration</li>
                <li>Rapid testing of unreleased beta features</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-layout">
          <div className="mission-statement">
            <h2>Our Mission: Institutional Grade Campaigns for Every Ambition.</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              We believe high-performance LinkedIn advertising, organic growth, and strategic content shouldn't 
              be reserved for the Fortune 500. Our mission is to deliver the highest quality campaigns and 
              comprehensive LinkedIn strategies at transparent, reasonable pricing—democratizing the insider 
              tactics that actually drive growth.
            </p>
          </div>
          <div className="values-grid">
            <div className="value-item">
              <h4>Radical Transparency</h4>
              <p>We share the raw data, the failures, and the wins. No hidden markups, no "black box" reporting.</p>
            </div>
            <div className="value-item">
              <h4>Precision Over Volume</h4>
              <p>We'd rather deliver 10 qualified MQLs than 1,000 worthless clicks. We focus on the pipeline.</p>
            </div>
            <div className="value-item">
              <h4>Always Learning</h4>
              <p>The LinkedIn algorithm changes weekly. We stay ahead so our clients never fall behind.</p>
            </div>
            <div className="value-item">
              <h4>Partner, Not Vendor</h4>
              <p>We act as an extension of your internal team, obsessed with your business goals as if they were our own.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Ready to Write Your Growth Story?</h2>
          <p>
            Let's discuss how our insider expertise can transform your LinkedIn presence into a predictable 
            revenue engine.
          </p>
          <Link 
            href="/contact" 
            className="btn btn-primary" 
            style={{ background: 'white', color: 'var(--primary-dark)', padding: '18px 36px', fontSize: '1.1rem' }}
          >
            Schedule a Free Strategy Call
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
