import React from 'react'
import { Code, Cloud, Terminal, CheckCircle } from 'lucide-react'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Automation',
      icon: <Code size={24} />,
      skills: ['Selenium WebDriver', 'Appium (Mobile)', 'TestNG', 'Java', 'WebdriverIO'],
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud size={24} />,
      skills: ['AWS (Certified Practitioner)', 'Jenkins', 'GitHub Actions', 'Docker'],
    },
    {
      title: 'Testing & Architecture',
      icon: <Terminal size={24} />,
      skills: ['API Testing', 'Page Object Model (POM)', 'BDD (Cucumber)', 'Performance Testing'],
    },
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Technical Stack</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className="skill-card" 
              data-aos="zoom-in" 
              data-aos-delay={idx * 100}
            >
              <div className="skill-header">
                <div className="skill-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>
              <ul className="skill-list">
                {category.skills.map((skill, i) => (
                  <li key={i}>
                    <CheckCircle size={16} className="check-icon" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
