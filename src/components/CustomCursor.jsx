import React, { useEffect, useState } from 'react'

const CustomCursor = ({ mousePosition }) => {
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, .hoverable')) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  return (
    <>
      <div 
        className={`custom-cursor ${isHovering ? 'hover' : ''}`}
        style={{
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
        }}
      />
      <div 
        className="custom-cursor-dot"
        style={{
          left: mousePosition.x - 3,
          top: mousePosition.y - 3,
        }}
      />
    </>
  )
}

export default CustomCursor