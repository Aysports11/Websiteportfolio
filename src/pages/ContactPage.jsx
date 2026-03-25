import React from 'react'
import { Link } from 'react-router-dom'

const Mail = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
const Phone = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
const MapPin = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
const Github = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
const Linkedin = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>

const ContactPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Contact Me</h1>
        <p>Have a project in mind? Let's talk.</p>
        <Link to="/" className="btn btn-outline" style={{marginTop: '1rem', display: 'inline-flex'}}>← Back to Home</Link>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          
          <div className="contact-details">
            <div className="contact-row">
              <div className="contact-icon"><MapPin /></div>
              <div>
                <strong>Address</strong>
                <span>No 27 Farm Road Eliozu,<br />Port Harcourt, Rivers State, Nigeria</span>
              </div>
            </div>
            
            <a href="tel:+2348107344028" className="contact-row clickable">
              <div className="contact-icon"><Phone /></div>
              <div>
                <strong>Phone</strong>
                <span>08107344028</span>
              </div>
            </a>
            
            <a href="mailto:ayo.oyamine20@gmail.com" className="contact-row clickable">
              <div className="contact-icon"><Mail /></div>
              <div>
                <strong>Email</strong>
                <span>ayo.oyamine20@gmail.com</span>
              </div>
            </a>
          </div>

          <div className="social-row">
            <a href="https://github.com/Aysports11" target="_blank" rel="noopener noreferrer" className="social-btn">
              <Github />
            </a>
            <a href="https://www.linkedin.com/in/ayo-joy-ojo-1116351b6/" target="_blank" rel="noopener noreferrer" className="social-btn">
              <Linkedin />
            </a>
          </div>
        </div>

        {/* FORMSPREE FORM */}
        <form 
          action="https://formspree.io/f/xwvweakr" 
          method="POST"
          className="contact-form-wrapper"
        >
          <div className="form-group">
            <label>Your Name</label>
            <input 
              type="text" 
              name="name"
              placeholder=""
              required
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="ayo.joy.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input 
              type="text" 
              name="subject"
              placeholder="Project Inquiry"
              required
            />
          </div>
          <div className="form-group">
            <label>Your Message</label>
            <textarea 
              name="message"
              placeholder="Tell me about your project..."
              required
              rows="6"
            />
          </div>
          
          <input type="hidden" name="_subject" value="New message from your Portfolio Contact Page!" />
          <input type="hidden" name="_replyto" value="ayo.oyamine20@gmail.com" />
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{
              width: '100%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <Mail /> Send Message
          </button>
          <p style={{color: '#94a3b8', fontSize: '0.8rem', marginTop: '1rem', textAlign: 'center'}}>
           
          </p>
        </form>
      </div>
    </div>
  )
}

export default ContactPage