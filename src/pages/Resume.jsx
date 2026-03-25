import React from 'react'

const Resume = () => {
  return (
    <div className="page">
      <div className="resume-container">
        <div className="resume-header">
          <h1>My Resume</h1>
          <p>Download my resume or view it online below.</p>
          <div className="resume-actions">
            <a href="Ayo_Joy_Ojo_Resume(1).pdf" download className="btn btn-primary">Download PDF</a>
            <a href="mailto:ayo.oyamine20@gmail.com?subject=Resume Request" className="btn btn-secondary">Request via Email</a>
          </div>
        </div>

        <div className="resume-preview">
          <div className="resume-section">
            <h2>Professional Summary</h2>
            <p style={{color: '#9ca3af'}}>Full Stack Developer with experience in building modern web applications using React, Node.js, and MongoDB. Passionate about creating clean, efficient code and delivering exceptional user experiences.</p>
          </div>

          <div className="resume-section">
            <h2>Technical Skills</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', color: '#d1d5db'}}>
              <div>
                <strong style={{color: '#fff'}}>Frontend:</strong> React, JavaScript, HTML5, CSS3
              </div>
              <div>
                <strong style={{color: '#fff'}}>Backend:</strong> Node.js, Express, MongoDB
              </div>
              <div>
                <strong style={{color: '#fff'}}>Tools:</strong> Git, GitHub, VS Code
              </div>
              <div>
                <strong style={{color: '#fff'}}>Other:</strong> REST APIs, Responsive Design
              </div>
            </div>
          </div>

          <div className="resume-section">
            <h2>Experience</h2>
            <div className="resume-item">
              <h3>Full Stack Developer</h3>
              <p className="meta">Freelance | 2022 - Present</p>
              <p>Developed multiple web applications for clients using React and Node.js. Managed full project lifecycle from requirements gathering to deployment.</p>
            </div>
          </div>

          <div className="resume-section">
            <h2>Education</h2>
            <div className="resume-item">
              <h3>Bachelor's Degree</h3>
              <p className="meta">University | Graduated 2022</p>
              <p>Relevant coursework in Computer Science, Web Development, and Database Management.</p>
            </div>
          </div>

          <div className="resume-section">
            <h2>Contact</h2>
            <p style={{color: '#d1d5db'}}>
              Email: ayo.oyamine20@gmail.com<br />
              Phone: 08107344028<br />
              Location: Port Harcourt, Nigeria<br />
              GitHub: github.com/Aysports11<br />
              LinkedIn: linkedin.com/in/ayo-joy-ojo-1116351b6
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resume