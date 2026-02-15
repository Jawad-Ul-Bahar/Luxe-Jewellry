import React, { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.subject && formData.message) {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <div>
      <section className="contact">
        <h2>Contact OPAL & STONE</h2>
        <p style={{ marginBottom: '40px', fontSize: '16px', maxWidth: '600px', margin: '0 auto 40px' }}>
          Have questions about our jewelry collections? We're here to help. Reach out to us and let's discuss your perfect piece.
        </p>

        <div style={{
          display: 'flex',
          gap: '60px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <form onSubmit={handleSubmit} style={{ flex: '1', minWidth: '280px' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Inquiry</button>
            {submitted && (
              <p style={{ color: 'var(--primary-color)', marginTop: '15px', fontSize: '14px', fontWeight: '600' }}>
                ✓ Your message has been sent! We'll respond within 24 hours.
              </p>
            )}
          </form>

          <div style={{
            flex: '1',
            minWidth: '280px',
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            <div style={{
              padding: '25px',
              background: 'var(--primary-dark)',
              borderRadius: '2px',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
              border: '1px solid rgba(212, 175, 55, 0.3)'
            }}>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '18px' }}>📧 Email</h4>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>hello@opalandstone.com</p>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>support@opalandstone.com</p>
            </div>

            <div style={{
              padding: '25px',
              background: 'var(--primary-dark)',
              borderRadius: '2px',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
              border: '1px solid rgba(212, 175, 55, 0.3)'
            }}>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '18px' }}>📱 Phone</h4>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>+1 (555) 777-9999</p>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>Mon-Fri, 10AM-6PM EST</p>
            </div>

            <div style={{
              padding: '25px',
              background: 'var(--primary-dark)',
              borderRadius: '2px',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
              border: '1px solid rgba(212, 175, 55, 0.3)'
            }}>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '18px' }}>📍 Address</h4>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>123 Jewelry District</p>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>New York, NY 10013</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
