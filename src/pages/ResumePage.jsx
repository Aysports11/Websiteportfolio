import React from 'react'
import { Link } from 'react-router-dom'

const ResumePage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Resume</h1>
        <p>Professional background and qualifications</p>
        <div style={{marginTop: '1rem'}}>
          <Link to="/" className="btn btn-outline" style={{display: 'inline-flex', marginRight: '1rem'}}>← Back to Home</Link>
          <a href="/resume.pdf" download className="btn btn-primary" style={{display: 'inline-flex'}}>Download PDF</a>
        </div>
      </div>

      <div className="resume-content">
        <div className="resume-block">
          <h2>Professional Summary</h2>
          <p style={{color: '#475569', lineHeight: '1.7'}}>
            Dedicated Full Stack Developer with 3+ years of experience building scalable web applications. 
            Proficient in modern JavaScript frameworks, Node.js, and database management. 
            Strong problem-solving abilities and commitment to writing clean, maintainable code. 
            Seeking opportunities to contribute to innovative projects and grow technical expertise.
          </p>
        </div>

        <div className="resume-block">
          <h2>Technical Skills</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', color: '#475569'}}>
            <div>
              <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Frontend:</strong>
              React.js, JavaScript (ES6+), HTML5, CSS3, TypeScript, Tailwind CSS, Redux
            </div>
            <div>
              <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Backend:</strong>
              Node.js, Express.js, MongoDB, REST APIs, Authentication, Socket.io
            </div>
            <div>
              <strong style={{color: '#0f172a', display: 'block', marginBottom: '0.5rem'}}>Tools:</strong>
              Git, GitHub, VS Code, Postman, Figma, Vercel, Netlify
            </div>
            
          </div>
        </div>

        <div className="resume-block">
          <h2>Work Experience</h2>
          
          <div className="resume-entry" style={{marginBottom: '2rem'}}>
            <h3>Full Stack Developer</h3>
            <p className="meta">Freelance | Port Harcourt, Nigeria | 2022 - Present</p>
            <p>
              • Developed and deployed 10+ web applications for clients across various industries<br />
              • Implemented responsive designs and optimized application performance<br />
              • Managed database architecture and API development<br />
              • Collaborated with clients to define project requirements and deliver solutions
            </p>
          </div>

          <div className="resume-entry" style={{marginBottom: '2rem'}}>
            <h3>Frontend Developer</h3>
            <p className="meta">Remote | </p>
            
          </div>

          <div className="resume-entry">
            <h3>Junior Web Developer</h3>
            <p className="meta">Remote | Port Harcourt | 2023 </p>
            <p>
              • Developed websites for small and medium businesses<br />
              • Learned modern development practices and agile methodologies<br />
              • Contributed to 15+ successful project deliveries<br />
              • Gained expertise in HTML, CSS, JavaScript, and WordPress
            </p>
          </div>

       </div>
        <div className="resume-block">
          <h2>Contact</h2>
          <p style={{color: '#475569', lineHeight: '1.7'}}>
            <strong>Email:</strong> ayo.oyamine20@gmail.com<br />
            <strong>Phone:</strong> 08107344028<br />
            <strong>Location:</strong> Port Harcourt, Rivers State, Nigeria<br />
            <strong>GitHub:</strong> github.com/Aysports11<br />
            <strong>LinkedIn:</strong> linkedin.com/in/ayo-joy-ojo-1116351b6
          </p>
        </div>
      </div>
    </div>
  )
}

export default ResumePage