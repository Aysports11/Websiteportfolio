import React from 'react'
import { Link } from 'react-router-dom'

// Icons
const Mail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const Phone = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const MapPin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)

const Github = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const Linkedin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)

const ExternalLink = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const Home = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1>
               <span className="highlight">AYO JOY OJO</span>
            </h1>
            <p className="title">Full Stack Developer</p>
            <p className="description">
              I build modern web applications with clean code and exceptional user experiences. 
              I specialize in React, Node.js, and full-stack solutions 
              that drive business results.
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn btn-primary">View All Projects</Link>
              
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-frame">
              <img src="/myday.jpg" alt="Ayo Joy Ojo" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="page-section">
          <div className="section-header">
            <h2>About Me</h2>
            <p>Get to know me better</p>
            <div className="divider"></div>
          </div>
          
          <div className="about-grid">
            <div className="about-sidebar">
              <div className="about-image">
                <img src="/myday.jpg" alt="Ayo Joy Ojo" />
              </div>
              <div className="contact-list">
                <div className="contact-item">
                  <MapPin />
                  <span>No 27 Farm Road Eliozu, Port Harcourt, Rivers State, Nigeria</span>
                </div>
                <div className="contact-item">
                  <Phone />
                  <span>08107344028</span>
                </div>
                <div className="contact-item">
                  <Mail />
                  <span>ayo.oyamine20@gmail.com</span>
                </div>
              </div>
            </div>
            
            <div className="about-content">
              <h3>Who I Am</h3>
              <p>
          I am a passionate and dedicated web developer who began my journey at Aptech Computer Education, where I built a strong foundation in both frontend and backend development. Over time, I have gained hands-on experience working with a wide range of technologies, allowing me to create responsive, user-friendly, and efficient web applications.
        </p>
        <p>
          I enjoy turning ideas into real-world digital solutions and have designed and developed numerous websites that focus on both functionality and visual appeal. My skill set spans across modern frontend tools as well as backend technologies, giving me the ability to build complete, end-to-end projects.
        </p>
        <p>
          In addition to web development, I am also a creative graphics designer. I love combining design and development to create engaging user experiences that are not only functional but also visually compelling.
        </p>
              <div style={{marginTop: '2rem'}}>
                <Link to="/resume" className="btn btn-primary">View Full Resume</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="experience-section">
        <div className="page-section">
          <div className="section-header">
            <h2>Experience</h2>
            <p>My Tech journey</p>
            <div className="divider"></div>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2022 - Present</div>
              <div className="timeline-title">Full Stack Developer</div>
              <div className="timeline-company">Freelance / Self-Employed</div>
              <div className="timeline-desc">
                Developed and deployed multiple web applications for clients across various industries. 
                Managed complete project lifecycle from requirements gathering to deployment and maintenance.
                Specialized in React, Node.js, and MongoDB solutions.
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-date">2024 - 2025</div>
              <div className="timeline-title">Frontend Developer</div>
              <div className="timeline-company">Aptech Computer Institude</div>
              <div className="timeline-desc">
                Built responsive user interfaces and implemented complex web features. 
                Collaborated with design teams to create pixel-perfect implementations. 
                Improved site performance by 40% through optimization techniques.
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-date">2023</div>
              <div className="timeline-title">Junior Web Developer</div>
              <div className="timeline-company">Remote Worker</div>
              <div className="timeline-desc">
                Started my professional journey building websites for small businesses. 
                Learned modern development practices and agile methodologies. 
                Contributed to 10+ successful project deliveries.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="skills-section">
        <div className="page-section">
          <div className="section-header">
            <h2>Technical Skills</h2>
            <p>Technologies I work with</p>
            <div className="divider"></div>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              <div className="skill-list">
                <div className="skill-item">
                  <span>React.js</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '95%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>JavaScript (ES6+)</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '90%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>HTML5 & CSS3</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '95%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>TypeScript</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '75%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Tailwind CSS</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '85%'}}></div></div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <h3>Backend</h3>
              <div className="skill-list">
                <div className="skill-item">
                  <span>Node.js</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '90%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Express.js</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '85%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>MongoDB</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '80%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>REST APIs</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '90%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Authentication</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '80%'}}></div></div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <h3>Tools & Others</h3>
              <div className="skill-list">
                <div className="skill-item">
                  <span>Git & GitHub</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '90%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>VS Code</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '95%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Figma</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '70%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Postman</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '85%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span>Vercel/Netlify</span>
                  <div className="skill-bar"><div className="skill-progress" style={{width: '80%'}}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">
        <div className="page-section">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>Some of my recent work</p>
            <div className="divider"></div>
          </div>

          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <img src="Screenshot_20260325_120345.jpg.jpeg" alt="E-Commerce" />
              </div>
              <div className="project-content">
                <h3>E-Commerce Platform</h3>
                <p>Full-featured online store with payment integration, user authentication, and admin dashboard.</p>
                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">Node.js</span>
                  <span className="tag"></span>
                </div>
                <div className="project-links">
                  <a href="https://pepitasneaks.netlify.app/" target="_blank" rel="noopener noreferrer">
                    <ExternalLink /> Live Demo
                  </a>
                  <a href="https://github.com/Aysports11" target="_blank" rel="noopener noreferrer">
                    <Github /> Code
                  </a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <img src="WhatsApp Image 2026-03-25 at 11.55.19 AM.jpeg" alt="Dashboard" />
              </div>
              <div className="project-content">
                <h3>Responsive Website</h3>
                <p>A fully build website for matex company</p>
                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">D3.js</span>
                  <span className="tag">Firebase</span>
                </div>
                <div className="project-links">
                  <a href="https://matexcompany.netlify.app/" target="_blank" rel="noopener noreferrer">
                    <ExternalLink /> Live Demo
                  </a>
                  <a href="https://github.com/Aysports11" target="_blank" rel="noopener noreferrer">
                    <Github /> Code
                  </a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" alt="Portfolio" />
              </div>
              <div className="project-content">
                <h3>Portfolio Website</h3>
                <p>Modern portfolio showcasing projects and skills with clean design and smooth interactions.</p>
                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">CSS3</span>
                </div>
                <div className="project-links">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <ExternalLink /> Live Demo
                  </a>
                  <a href="https://github.com/Aysports11" target="_blank" rel="noopener noreferrer">
                    <Github /> Code
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <Link to="/projects" className="btn btn-primary">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - WITH FORMSPREE */}
      <section id="contact" className="contact-section">
        <div className="page-section">
          <div className="section-header">
            <h2>Get In Touch</h2>
            <p>Let's work together</p>
            <div className="divider"></div>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Contact Information</h3>
              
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

            {/* FORMSPREE FORM - ACTUALLY SENDS EMAILS TO YOUR INBOX */}
            <form 
              action="https://formspree.io/f/xwvweakr" 
              method="POST"
              className="contact-form-wrapper"
            >
              <h3 style={{color: 'white', marginBottom: '1.5rem', fontSize: '1.25rem'}}>Send Me a Message</h3>
              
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
                <label>Your Email</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="ayojoy.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Your Message</label>
                <textarea 
                  name="message"
                  placeholder="Tell me about your project..."
                  required
                  rows="5"
                />
              </div>
              
              <input type="hidden" name="_subject" value="New message from your Portfolio!" />
              <input type="hidden" name="_replyto" value="ayo.oyamine20@gmail.com" />
              <input type="hidden" name="_next" value="https://yourdomain.com/thanks" />
              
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
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>&copy; 2026 Ayo Joy Ojo. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Home