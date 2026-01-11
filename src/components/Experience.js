import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'Tech Innovations Inc.',
      period: '2022 - Present',
      location: 'San Francisco, CA',
      description: 'Leading frontend development for enterprise applications, mentoring junior developers, and implementing modern React patterns and best practices.',
      achievements: [
        'Led development of 5+ enterprise web applications',
        'Improved application performance by 40% through optimization',
        'Mentored 3 junior developers',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ],
      technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'AWS']
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      location: 'New York, NY',
      description: 'Developed responsive web applications and collaborated with design teams to create user-friendly interfaces.',
      achievements: [
        'Built 10+ responsive web applications',
        'Collaborated with UX/UI designers on design system',
        'Reduced bug reports by 50% through improved testing',
        'Contributed to open-source projects'
      ],
      technologies: ['React', 'JavaScript', 'CSS3', 'Node.js', 'MongoDB']
    },
    {
      id: 3,
      title: 'Junior Web Developer',
      company: 'StartupXYZ',
      period: '2019 - 2020',
      location: 'Austin, TX',
      description: 'Started my professional journey building web applications and learning modern development practices.',
      achievements: [
        'Developed first commercial web application',
        'Learned modern JavaScript frameworks',
        'Contributed to team code reviews',
        'Participated in agile development processes'
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP']
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      period: '2015 - 2019',
      location: 'Boston, MA',
      description: 'Focused on software engineering, algorithms, and web development with honors.',
      relevant: ['Data Structures & Algorithms', 'Web Development', 'Database Systems', 'Software Engineering']
    },
    {
      id: 2,
      degree: 'Full-Stack Web Development Bootcamp',
      institution: 'Code Academy',
      period: '2019',
      location: 'Online',
      description: 'Intensive 6-month program covering modern web development technologies and best practices.',
      relevant: ['React', 'Node.js', 'MongoDB', 'Git', 'Agile Methodologies']
    }
  ];

  const certifications = [
    {
      id: 1,
      name: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: '2023',
      credential: 'AWS-DEV-001'
    },
    {
      id: 2,
      name: 'React Developer Certification',
      issuer: 'Meta',
      date: '2022',
      credential: 'META-REACT-001'
    },
    {
      id: 3,
      name: 'JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      date: '2021',
      credential: 'FCC-JS-001'
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="experience-header"
        >
          <h2 className="section-title">
            <span className="purple-glow">Experience</span> & Education
          </h2>
          <p className="section-subtitle">
            My professional journey and educational background that shaped my expertise in web development.
          </p>
        </motion.div>

        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="experience-timeline"
        >
          <h3 className="timeline-title">My Timeline</h3>
          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="job-title">{exp.title}</h4>
                    <div className="job-meta">
                      <span className="company">{exp.company}</span>
                      <span className="period">{exp.period}</span>
                    </div>
                    <div className="job-location">{exp.location}</div>
                  </div>
                  <p className="job-description">{exp.description}</p>
                  <ul className="job-achievements">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex}>{achievement}</li>
                    ))}
                  </ul>
                  <div className="job-technologies">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="education-section"
        >
          <h3 className="section-subtitle">Education</h3>
          <div className="education-grid">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="education-card"
              >
                <div className="education-header">
                  <h4 className="degree">{edu.degree}</h4>
                  <div className="education-meta">
                    <span className="institution">{edu.institution}</span>
                    <span className="period">{edu.period}</span>
                  </div>
                  <div className="education-location">{edu.location}</div>
                </div>
                <p className="education-description">{edu.description}</p>
                <div className="education-relevant">
                  <h5>Relevant Coursework:</h5>
                  <ul>
                    {edu.relevant.map((course, courseIndex) => (
                      <li key={courseIndex}>{course}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="certifications-section"
        >
          <h3 className="section-subtitle">Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="certification-card"
              >
                <div className="cert-header">
                  <h4 className="cert-name">{cert.name}</h4>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-credential">Credential ID: {cert.credential}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
