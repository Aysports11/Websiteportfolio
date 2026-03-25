import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import ResumePage from './pages/ResumePage'

function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/resume" element={<ResumePage />} />
        </Routes>
      </main>
      {!isHome && (
        <footer className="footer">
          <p>&copy; 2026 Ayo Joy Ojo. All rights reserved.</p>
        </footer>
      )}
    </div>
  )
}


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
          <img src="/myday(1).jpg" alt="Ayo Joy Ojo" />
        </div>
        <div className="contact-list">
          <div className="contact-item">
            <MapPin />
            <span>Port Harcourt, Rivers State, Nigeria</span>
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
export default App