import { useState } from 'react'
import { ExternalLink, Github, Play } from 'lucide-react'

const ProjectShowcase = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Test Automation Suite',
      description: 'Comprehensive test automation framework covering 500+ test cases for a major e-commerce platform using Selenium, Java, and TestNG.',
      tech: ['Java', 'Selenium', 'TestNG', 'Maven', 'Jenkins'],
      image: '🛒',
      stats: { tests: '500+', coverage: '95%', time: '3 months' },
      featured: true
    },
    {
      id: 2,
      title: 'Mobile Banking App Testing',
      description: 'iOS and Android test automation using Appium and Bellatrix framework. Automated critical user flows and payment scenarios.',
      tech: ['Appium', 'Java', 'Bellatrix', 'XCode', 'Android Studio'],
      image: '📱',
      stats: { tests: '300+', coverage: '90%', time: '4 months' },
      featured: true
    },
    {
      id: 3,
      title: 'API Testing Framework',
      description: 'RESTful API automation with RestAssured, including contract testing, performance testing with JMeter, and CI/CD integration.',
      tech: ['RestAssured', 'JMeter', 'Postman', 'Jenkins', 'Git'],
      image: '🔌',
      stats: { tests: '200+', coverage: '98%', time: '2 months' },
      featured: false
    },
    {
      id: 4,
      title: 'QA Mentorship Program',
      description: 'Mentored 50+ junior QA engineers at Telerik Academy, teaching automation, best practices, and real-world problem-solving.',
      tech: ['Teaching', 'Selenium', 'Java', 'Agile', 'Leadership'],
      image: '👨‍🏫',
      stats: { students: '50+', years: '2+', success: '95%' },
      featured: false
    }
  ]

  const [activeProject, setActiveProject] = useState(projects[0].id)

  return (
    <div className="space-y-8">
      {/* Featured Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.filter(p => p.featured).map((project, index) => (
          <div
            key={project.id}
            className="group relative bg-dark-700/50 backdrop-blur-sm rounded-xl border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary-900/30 overflow-hidden animate-slide-in-left"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            {/* Project Icon/Image */}
            <div className="text-8xl flex items-center justify-center h-48 bg-gradient-to-br from-primary-900/40 to-dark-800/40 group-hover:scale-110 transition-transform">
              {project.image}
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold text-primary-400 group-hover:text-primary-300 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary-900/30">
                {Object.entries(project.stats).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <p className="text-2xl font-bold text-gradient">{value}</p>
                    <p className="text-xs text-gray-500 capitalize">{key}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Projects */}
      <div className="grid md:grid-cols-2 gap-6">
        {projects.filter(p => !p.featured).map((project, index) => (
          <div
            key={project.id}
            className="group bg-dark-700/30 backdrop-blur-sm rounded-lg border border-primary-900/20 hover:border-primary-600/40 transition-all p-6 hover:shadow-xl hover:shadow-primary-900/20 animate-fade-in"
            style={{ animationDelay: `${(index + 2) * 200}ms` }}
          >
            <div className="flex items-start space-x-4">
              <div className="text-4xl">{project.image}</div>
              <div className="flex-1 space-y-3">
                <h4 className="text-xl font-semibold text-primary-400 group-hover:text-primary-300 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-400 text-sm">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary-900/20 text-primary-300 rounded text-xs hover:bg-primary-600/30 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectShowcase
