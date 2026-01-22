import React from 'react'

export default function Hero() {
  return (
    <div>
      <section id="hero" style={{padding: '3rem 1rem', textAlign: 'center'}}>
        <h1>Welcome to Acme Studio</h1>
        <p style={{color: '#6b7280', maxWidth: 720, margin: '0.5rem auto'}}>We build delightful digital experiences — web apps, media, and design systems that scale.</p>
        <p>
          <a href="#services" style={{marginRight:12}}>Our Services</a>
          <a href="#contact">Contact Us</a>
        </p>
      </section>
    </div>
  )
}
