import React from 'react'
import { Link } from 'react-router-dom'

const ExternalLink = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
const Github = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with payment integration, user authentication, admin dashboard, and inventory management.',
      image: 'Screenshot_20260325_120345.jpg.jpeg',
      tech: ['React', 'Node.js', 'Redux'],
      liveLink: 'https://pepitasneaks.netlify.app/',
      repoLink: 'https://github.com/Aysports11'
    },
   
    {
      id: 2,
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization dashboard with interactive charts, reporting tools, and user management system.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      tech: ['React', 'D3.js', 'Firebase', 'Tailwind CSS'],
      liveLink: 'https://aysports11.github.io',
      repoLink: 'https://github.com/Aysports11'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Modern portfolio website showcasing projects and skills with clean design and smooth user experience.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      tech: ['React', 'React Router', 'CSS3'],
      liveLink: '#',
      repoLink: 'https://github.com/Aysports11'
    },
    {
      id: 4,
      title: 'Matex Group',
      description: 'A fully build website for matex company.',
      image: 'WhatsApp Image 2026-03-25 at 11.55.19 AM.jpeg',
      tech: ['React', 'Node.js', ],
      liveLink: '#',
      repoLink: 'https://matexcompany.netlify.app/'
    },
   {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with payment integration, user authentication, admin dashboard, and inventory management.',
      image: 'Screenshot_20260325_120345.jpg.jpeg',
      tech: ['React', 'Node.js', 'Redux'],
      liveLink: 'https://pepitasneaks.netlify.app/',
      repoLink: 'https://github.com/Aysports11'
    },
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Projects</h1>
        <p>Complete collection of my work</p>
        <Link to="/" className="btn btn-outline" style={{marginTop: '1rem', display: 'inline-flex'}}>← Back to Home</Link>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink /> Live Demo
                </a>
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer">
                  <Github /> Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage