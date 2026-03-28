import React from 'react'
import { Cpu, Sparkles, Smartphone, MessageSquare } from 'lucide-react'
import './AILab.css'

const AILab = () => {
  return (
    <section id="ailab" className="ailab-section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">AI Lab & Journey</h2>
        
        <div className="ai-journey-box" data-aos="fade-up">
          <div className="ai-journey-header">
            <Sparkles className="sparkle-icon" />
            <h3>The AI-First Pivot</h3>
          </div>
          <p>
            Actively exploring the AI-first development landscape through hands-on experimentation 
            with leading tools and models. Proficient with AI-powered IDEs including 
            <span> Cursor, Windsurf, and GitHub Copilot</span>, leveraging them for 
            accelerated coding, refactoring, and code review workflows. 
          </p>
          <p>
            Experienced in working with frontier LLMs — <span>Claude, Gemini, and ChatGPT</span> — 
            evaluating their strengths across different use cases such as code generation, 
            debugging, and content creation.
          </p>
        </div>

        <div className="experiments-grid">
          <div className="experiment-card" data-aos="fade-right">
            <div className="exp-icon"><Smartphone /></div>
            <div className="exp-content">
              <h3>Appium-MCP Integration</h3>
              <p>Bridging mobile automation with LLM agents for autonomous testing workflows.</p>
              <span className="badge">Featured</span>
            </div>
          </div>

          <div className="experiment-card" data-aos="fade-left">
            <div className="exp-icon"><MessageSquare /></div>
            <div className="exp-content">
              <h3>AI-Powered Chatbot</h3>
              <p>Self-initiated project demonstrating end-to-end implementation of RAG-based chat systems.</p>
              <span className="badge">Project</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AILab
