import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './Navigation.css';

const Navigation = ({ activeSection, scrollToSection }) => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>
          <img src="/logo192.png" alt="AC" className="logo-image" />
        </div>
        
        <div className="nav-center">
          <div 
            className="nav-buttons"
            onMouseLeave={() => {
              setPosition((pv) => ({
                ...pv,
                opacity: 0,
              }));
            }}
          >
            {navItems.map((item) => (
              <NavTab 
                key={item.id}
                id={item.id}
                label={item.label}
                isActive={activeSection === item.id}
                setPosition={setPosition}
                scrollToSection={scrollToSection}
              />
            ))}

            <SlidingCursor position={position} />
          </div>
        </div>
        
        <div className="nav-social">
          <a href="https://github.com/unlikelyaarush" target="_blank" rel="noopener noreferrer" className="social-link">
            GitHub
          </a>
          <a href="mailto:aarushchannur@gmail.com" className="social-link">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

const NavTab = ({ id, label, isActive, setPosition, scrollToSection }) => {
  const ref = useRef(null);

  const handleMouseEnter = () => {
    if (!ref?.current) return;

    const { width } = ref.current.getBoundingClientRect();

    setPosition({
      left: ref.current.offsetLeft,
      width,
      opacity: 1,
    });
  };

  const handleClick = () => {
    scrollToSection(id);
  };

  return (
    <button
      ref={ref}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      className={`nav-button ${isActive ? 'active' : ''}`}
    >
      {label}
    </button>
  );
};

const SlidingCursor = ({ position }) => {
  return (
    <motion.div
      animate={{
        ...position,
      }}
      className="nav-cursor"
    />
  );
};

export default Navigation;
