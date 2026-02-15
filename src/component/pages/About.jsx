import React from 'react'

export default function About() {
  return (
    <div>
      <section className="about">
        <h2>About OPAL & STONE</h2>
        <p style={{ marginBottom: '40px', fontSize: '18px', maxWidth: '700px', margin: '0 auto 40px' }}>
          Welcome to OPAL & STONE, your destination for luxury jewelry that celebrates timeless elegance and exceptional craftsmanship.
        </p>

        <div style={{
          display: 'flex',
          gap: '40px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'var(--primary-dark)',
            borderRadius: '2px',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Our Mission</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8' }}>
              To create timeless jewelry pieces that transcend trends and become cherished heirlooms, celebrating the moments that matter most in your life.
            </p>
          </div>

          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'var(--primary-dark)',
            borderRadius: '2px',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Our Values</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8' }}>
              Craftsmanship, sustainability, and elegance define everything we create. We believe in quality over quantity, ensuring each piece is a masterpiece.
            </p>
          </div>

          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'var(--primary-dark)',
            borderRadius: '2px',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Why Choose Us</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8' }}>
              Certified gemstones, ethical sourcing, and lifetime warranty guarantee that your investment in beauty is an investment in excellence.
            </p>
          </div>
        </div>

        <div style={{
          marginTop: '60px',
          padding: '40px',
          background: 'var(--primary-dark)',
          borderRadius: '2px',
          boxShadow: '0 4px 12px rgba(212, 175, 55, 0.15)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          maxWidth: '800px',
          margin: '60px auto 0'
        }}>
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px', fontSize: '24px' }}>Our Story</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8', marginBottom: '15px' }}>
            Founded in 2015, OPAL & STONE emerged from a master jeweler's passion for creating pieces that tell stories. Each design is born from meticulous research and artistic vision, transforming precious metals and gemstones into wearable art.
          </p>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.8' }}>
            Today, we continue our tradition of excellence, combining time-honored techniques with contemporary design. From intimate personal moments to grand celebrations, OPAL & STONE jewelry marks life's most beautiful chapters.
          </p>
        </div>
      </section>
    </div>
  )
}
