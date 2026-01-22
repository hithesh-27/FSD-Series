import React from 'react'

export default function Media() {
  return (
    <div>
      <section id="media" style={{padding:'2rem 1rem', background:'#ffffff'}}>
        <div style={{maxWidth:1000, margin:'0 auto'}}>
          <h2>Media</h2>
          <p style={{color:'#6b7280'}}>Recent work and assets.</p>
          <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
            <img alt="thumb-1" src="https://via.placeholder.com/240x140" style={{borderRadius:8}}/>
            <img alt="thumb-2" src="https://via.placeholder.com/240x140" style={{borderRadius:8}}/>
            <img alt="thumb-3" src="https://via.placeholder.com/240x140" style={{borderRadius:8}}/>
          </div>
        </div>
      </section>
    </div>
  )
}
