import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const skills = [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'Java', level: 90 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'Git', level: 85 },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-content"
        >
          <div className="about-text">
            <h2 className="section-title">
              <span className="purple-glow">About</span> Me
            </h2>
            <div className="about-description">
              <p>
                I'm Aarush Channur, a passionate frontend developer with a love for creating 
                beautiful, functional, and user-centered digital experiences. With a strong 
                foundation in modern web technologies, I specialize in building responsive 
                applications that not only look great but also provide exceptional user experiences.
              </p>
              <p>
                My journey in development started with curiosity about how websites work, 
                and it has evolved into a deep passion for creating innovative solutions. 
                I believe in the power of clean code, thoughtful design, and continuous learning.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or working on creative side projects that push the 
                boundaries of what's possible on the web.
              </p>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="skills-container">
              <h3 className="skills-title">Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="skill-item"
                  >
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                        viewport={{ once: true }}
                        className="skill-progress"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="about-stats"
        >
          <div className="stat-item">
            <div className="stat-number purple-glow">4</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number purple-glow">Black</div>
            <div className="stat-label">Belt Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number purple-glow">4.0</div>
            <div className="stat-label">UTR Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-number purple-glow">5</div>
            <div className="stat-label">Hours Coached</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
