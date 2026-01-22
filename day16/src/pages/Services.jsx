import React from 'react'

export default function Services() {
  return (
    <div>
      <section id="services" style={{padding: '2rem 1rem', background: '#f8fafc'}}>
        <div style={{maxWidth:1000, margin:'0 auto'}}>
          <h2>Services</h2>
          <p style={{color:'#6b7280'}}>We offer a range of services to help your product succeed.</p>
          <ul>
            <li><strong>Web Development:</strong> React/Vite single-page apps, responsive UI and performance tuning.</li>
            <li><strong>Design Systems:</strong> Component libraries, accessible patterns, and theming.</li>
            <li><strong>Media Production:</strong> Short product videos, thumbnails, and image optimization.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
