'use client'

import { useState, FormEvent } from 'react'

interface ContactFormProps {
  formId: string
  redirectUrl?: string
  showCompany?: boolean
  showMessage?: boolean
  buttonText?: string
}

export default function ContactForm({ 
  formId, 
  redirectUrl = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1dkXt5AzM0mty3jyZPJgmlfuQWJ9DOJrhsdpuYmuZa1QDrIDaWeYFZ_YGgq76zYaqzDlEPi07W',
  showCompany = true,
  showMessage = false,
  buttonText = "Let's Talk"
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/xqeyajqo', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setIsSuccess(true)
        form.reset()
        if (redirectUrl) {
          setTimeout(() => {
            window.location.href = redirectUrl
          }, 1000)
        }
      } else {
        alert('Something went wrong. Please try again or email us directly.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      alert('Something went wrong. Please try again or email us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form id={formId} onSubmit={handleSubmit}>
      {isSuccess ? (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: '2rem', marginBottom: '12px' }}>✅</div>
          <h3 style={{ marginBottom: '8px', color: 'var(--primary-dark)' }}>Message Sent!</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            We'll be in touch within 2 hours.
          </p>
        </div>
      ) : (
        <>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="first_name" className="form-input" placeholder="Jane" required />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="last_name" className="form-input" placeholder="Doe" required />
            </div>
          </div>
          <div className="form-group">
            <label>Work Email</label>
            <input type="email" name="email" className="form-input" placeholder="jane@company.com" required />
          </div>
          {showCompany && (
            <div className="form-group">
              <label>Company Name</label>
              <input type="text" name="company" className="form-input" placeholder="Acme Inc." />
            </div>
          )}
          {showMessage && (
            <div className="form-group">
              <label>Message (Optional)</label>
              <textarea name="message" className="form-input" rows={4} placeholder="How can we help?" />
            </div>
          )}
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending…' : buttonText}
          </button>
        </>
      )}
    </form>
  )
}
