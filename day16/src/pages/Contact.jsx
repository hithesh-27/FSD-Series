import React, { useState, useEffect } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('contactDetails');
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse localStorage:', e);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      localStorage.setItem('contactDetails', JSON.stringify(formData));
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const handleClear = () => {
    localStorage.removeItem('contactDetails');
    setFormData({ name: '', email: '' });
  };

  return (
    <div>
      <section id="contact" style={{padding:'2rem 1rem', background:'#f8fafc'}}>
        <div style={{maxWidth:600, margin:'0 auto'}}>
          <h2>Contact Details</h2>
          <p style={{color:'#6b7280', marginBottom:'1.5rem'}}>Submit your details — they will be saved locally.</p>
          
          <form onSubmit={handleSubmit} style={{marginBottom:'1rem'}}>
            <div style={{marginBottom:'1rem'}}>
              <label style={{display:'block', fontWeight:600, marginBottom:6}}>Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                style={{width:'100%', padding:8, borderRadius:6, border:'1px solid #e6eef8', boxSizing:'border-box'}}
              />
            </div>
            <div style={{marginBottom:'1rem'}}>
              <label style={{display:'block', fontWeight:600, marginBottom:6}}>Email</label>
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                style={{width:'100%', padding:8, borderRadius:6, border:'1px solid #e6eef8', boxSizing:'border-box'}}
              />
            </div>
            <div style={{display:'flex', gap:8}}>
              <button type="submit" style={{flex:1, padding:8, borderRadius:6, background:'#2563eb', color:'#fff', border:'none', fontWeight:600, cursor:'pointer'}}>Save</button>
              <button type="button" onClick={handleClear} style={{flex:1, padding:8, borderRadius:6, background:'#ef4444', color:'#fff', border:'none', fontWeight:600, cursor:'pointer'}}>Clear</button>
            </div>
          </form>

          {submitted && <p style={{color:'#10b981', fontWeight:600}}>✓ Details saved to local storage!</p>}

          {formData.name && formData.email && (
            <div style={{marginTop:'1.5rem', padding:'1rem', background:'#fff', borderRadius:6, border:'1px solid #e5e7eb'}}>
              <p style={{margin:'0.5rem 0', color:'#374151'}}><strong>Stored Name:</strong> {formData.name}</p>
              <p style={{margin:'0.5rem 0', color:'#374151'}}><strong>Stored Email:</strong> {formData.email}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
