import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6"/>
  </svg>
)

const Navbar = () => {
  const location = useLocation()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsDropdownOpen(false)
    setIsMobileMenuOpen(false)
  }

  const handleNavClick = (e, sectionId) => {
    if (location.pathname !== '/') return
    e.preventDefault()
    scrollToSection(sectionId)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link 
          to="/" 
          className="logo" 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setIsMobileMenuOpen(false)
          }}
        >
          AYO<span>JOY</span>
        </Link>

        {/* Hamburger for Mobile */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>

        {/* Navigation Menu */}
        <div className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link 
            to="/" 
            className={isActive('/') ? 'active' : ''} 
            onClick={(e) => handleNavClick(e, 'hero')}
          >
            Home
          </Link>

          <Link to="/#about" onClick={(e) => handleNavClick(e, 'about')}>
            About
          </Link>

          <Link to="/#experience" onClick={(e) => handleNavClick(e, 'experience')}>
            Experience
          </Link>

          <Link to="/#skills" onClick={(e) => handleNavClick(e, 'skills')}>
            Skills
          </Link>

          <Link to="/#projects" onClick={(e) => handleNavClick(e, 'projects')}>
            Projects
          </Link>

          {/* Dropdown */}
          <div className="nav-dropdown">
            <button 
              className="dropdown-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              More <ChevronDown />
            </button>

            {isDropdownOpen && (
              <div className="dropdown-content">
                <Link to="/projects" onClick={() => setIsDropdownOpen(false)}>
                  All Projects
                </Link>

                <Link to="/contact" onClick={() => setIsDropdownOpen(false)}>
                  Contact
                </Link>

                <a
                  href="Ayo_Joy_Ojo_Resume (1).pdf"
                  download="Ayo_Joy_Ojo_Resume(1).pdf"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Resume
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar