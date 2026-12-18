import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <h2 className="section-title text-black">About Me</h2>
      
      <div className="flex flex-col md:flex-row items-center md:items-start mt-16">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <div className="relative">
            <div className="w-full max-w-md mx-auto overflow-hidden transform hover:scale-105 transition-all duration-300">
              <img 
                src="/assets/new_image.jpg" 
                alt="About Ziv Mahluf" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
        
        <div className="md:w-2/3 md:pl-16">
          <p className="text-lg text-gray-700 mb-6">
            I'm a Senior Unity Game Developer with over 7 years of experience building games and interactive applications from concept to production.
            My work spans 2D and 3D games, mobile, web, AR, and VR, with a strong focus on software architecture, performance, and maintainability.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            As a founding member of DraftKings' Unity development organization, I've helped grow engineering teams, mentor developers, and establish AI-driven development workflows.
            I enjoy exploring new technologies and finding better ways to build games.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            My background extends beyond the gaming industry. I'm a former lecturer and researcher at the Hebrew University of Jerusalem,
            where I taught VR game development and researched Redirected Walking techniques.
            I've also worked as a technical consultant, helping teams solve complex engineering challenges.
          </p>
          <p className="text-lg text-gray-700 mb-8">
            My diverse background in software development, combined with a strong foundation in Computer Science,
            allows me to approach problems with both creative and technical perspectives.
          </p>
          
          <div className="flex flex-wrap gap-3">
            <span className="tech-badge bg-gray-800">Unity</span>
            <span className="tech-badge bg-gray-800">C#</span>
            <span className="tech-badge bg-gray-800">2D</span>
            <span className="tech-badge bg-gray-800">3D</span>
            <span className="tech-badge bg-gray-800">Mobile</span>
            <span className="tech-badge bg-gray-800">WebGL</span>
            <span className="tech-badge bg-gray-800">Software Architecture</span>
            <span className="tech-badge bg-gray-800">Design Patterns</span>
            <span className="tech-badge bg-gray-800">Performance Optimization</span>
            <span className="tech-badge bg-gray-800">Agentic AI</span>
            <span className="tech-badge bg-gray-800">Multi-Agent Workflows</span>
            <span className="tech-badge bg-gray-800">Claude Code</span>
            <span className="tech-badge bg-gray-800">OpenAI Codex</span>
            <span className="tech-badge bg-gray-800">Cursor</span>
            <span className="tech-badge bg-gray-800">Technical Leadership</span>
            <span className="tech-badge bg-gray-800">Mentoring</span>
            <span className="tech-badge bg-gray-800">AR</span>
            <span className="tech-badge bg-gray-800">VR</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
