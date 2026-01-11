import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import About from './About';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';
import './Portfolio.css';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio">
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1 className="hero-title">
              <img src="/logo192.png" alt="AC" className="logo-image" />
            </h1>
            <h2 className="hero-subtitle">
              Aarush Channur
            </h2>
            <p className="hero-description">
              A passionate developer and creative problem solver, combining technical innovation 
              with artistic vision to build meaningful digital experiences.
            </p>
            <div className="hero-tags">
              <span className="tag purple-border">Data Scientist</span>
              <span className="tag purple-border">Tennis Player</span>
              <span className="tag purple-border">Martial Artist</span>
            </div>
            <div className="hero-buttons">
              <button 
                className="purple-button"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>
              <button 
                className="purple-button"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-visual"
          >
            <div className="code-block">
              <div className="code-line">
                <span className="code-keyword">const</span> developer = <span className="code-string">'Aarush'</span>;
              </div>
              <div className="code-line">
                <span className="code-keyword">let</span> passion = <span className="code-string">'coding'</span>;
              </div>
              <div className="code-line">
                <span className="code-keyword">function</span> <span className="code-function">buildFuture</span>() {'{'}
              </div>
              <div className="code-line indent">
                <span className="code-keyword">return</span> <span className="code-string">'amazing experiences'</span>;
              </div>
              <div className="code-line">
                {'}'}
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="scroll-indicator">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="scroll-arrow"
          >
            ↓
          </motion.div>
        </div>
      </section>

      <About />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
};

export default Portfolio;
