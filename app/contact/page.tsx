import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <h1>Let's Talk Strategy</h1>
          <p>
            Ready to scale your B2B pipeline? Reach out today for a no-obligation consultation with our 
            LinkedIn advertising specialists.
          </p>
        </div>
      </section>

      <main className="container contact-grid">
        <div className="contact-info-col">
          <div className="contact-detail-item">
            <span className="contact-label">Email Us</span>
            <a href="mailto:contact@advantage-media.in" className="contact-value">
              contact@advantage-media.in
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-label">WhatsApp Us</span>
            <a 
              href="https://wa.me/919845659293" 
              className="contact-value" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
              </svg>
              +91 98456 59293
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-label">Our Office</span>
            <p className="office-address">
              411/A, B Block, Vinayaka Nagar<br />
              Bangalore - 560017
            </p>
          </div>

          <div className="trust-signals">
            <div className="trust-signal-item">Average response time: &lt; 2 hours</div>
            <div className="trust-signal-item">Direct access to account strategists</div>
            <div className="trust-signal-item">No offshore outsourcing</div>
          </div>
        </div>

        <div className="contact-form-container">
          <ContactForm 
            formId="main-contact-form" 
            showCompany={false}
            showMessage={true}
            buttonText="Schedule Your Consultation"
          />
        </div>
      </main>

      <section className="faq-section">
        <div className="container">
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Common Questions</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do you have a minimum monthly spend?</h3>
              <p>
                We typically work with brands spending at least $2,500/mo on LinkedIn Ads to ensure there's 
                enough data for meaningful optimization.
              </p>
            </div>
            <div className="faq-item">
              <h3>How long are your contracts?</h3>
              <p>
                We believe in results over lock-ins. Our standard agreements are month-to-month after an 
                initial 90-day strategy setup phase.
              </p>
            </div>
            <div className="faq-item">
              <h3>Will I have a dedicated account manager?</h3>
              <p>
                Yes. You'll be paired with a LinkedIn-certified strategist who manages your campaigns daily 
                and leads your strategy calls.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you handle ad creative and design?</h3>
              <p>
                Absolutely. Our Scale and Enterprise packages include custom ad design and copywriting 
                specifically for the LinkedIn feed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
