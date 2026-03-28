import React from 'react'
import { Briefcase } from 'lucide-react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      company: 'JPMorganChase',
      role: 'Senior Quality Assurance Engineer',
      period: 'Present',
      description: 'Leading QA automation initiatives for high-stakes financial platforms. Orchestrating complex test suites and ensuring quality engineering at scale.',
    },
    {
      company: 'Walmart Global Tech',
      role: 'Quality Specialist (SDET)',
      period: 'Past',
      description: 'Engineered robust automation frameworks for retail systems. Focused on scalability and performance in high-traffic environments.',
    },
    {
      company: 'Bank of America',
      role: 'Software QA Analyst',
      period: 'Past',
      description: 'Developed and maintained automated tests for banking applications, ensuring compliance and security standards are met.',
    },
    {
      company: 'CitiusTech & TCS',
      role: 'Healthcare & Enterprise QA solutions',
      period: 'Past',
      description: 'Delivered end-to-end quality assurance for critical healthcare and enterprise systems.',
    },
  ]

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Professional Journey</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="timeline-item" 
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-period">{exp.period}</span>
                <h3 className="timeline-company">{exp.company}</h3>
                <h4 className="timeline-role">{exp.role}</h4>
                <p className="timeline-desc">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
