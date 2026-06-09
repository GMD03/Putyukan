import React, { useEffect, useRef } from 'react';
import './DotGridBackground.css';

const DotGridBackground = ({ children }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        // Use clientX/Y since the layers are position: fixed
        containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="dot-grid-container" ref={containerRef}>
      <div className="dot-grid-layer" />
      <div className="glow-layer" />
      <div className="content">
        {children}
      </div>
    </div>
  );
};

export default DotGridBackground;
