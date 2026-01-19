import { useState, useEffect } from 'react'
import { Mail, Linkedin, Github, MapPin, Briefcase, Code, Award, ChevronDown, Menu, X } from 'lucide-react'
import LoadingScreen from './components/LoadingScreen'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import TypewriterEffect from './components/TypewriterEffect'
import AnimatedCounter from './components/AnimatedCounter'
import ThemeToggle from './components/ThemeToggle'
import ProjectShowcase from './components/ProjectShowcase'
import JourneyTimeline from './components/JourneyTimeline'
import DraggableSkills from './components/DraggableSkills'
import BugHuntGame from './components/BugHuntGame'

const WaveBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    <svg className="absolute bottom-0 w-full h-96 opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="url(#wave-gradient)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,106.7C960,117,1056,139,1152,138.7C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
        <animate attributeName="d" dur="10s" repeatCount="indefinite"
          values="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,106.7C960,117,1056,139,1152,138.7C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,149.3C672,139,768,149,864,154.7C960,160,1056,160,1152,154.7C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,106.7C960,117,1056,139,1152,138.7C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      </path>
      <defs>
        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
    </svg>
    <svg className="absolute bottom-0 w-full h-80 opacity-15" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="url(#wave-gradient-2)" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
        <animate attributeName="d" dur="15s" repeatCount="indefinite"
          values="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,160L48,165.3C96,171,192,181,288,186.7C384,192,480,192,576,181.3C672,171,768,149,864,138.7C960,128,1056,128,1152,138.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      </path>
      <defs>
        <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
    </svg>
  </div>
)

const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 20 + 10
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary-400/20 animate-float"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            bottom: '-20px',
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      <CustomCursor />
      <ScrollProgress />
      <ThemeToggle />
      <div className={`min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 overflow-hidden transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-gradient">NS</div>
            
            <div className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection('home')} className="hover:text-primary-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-primary-400 transition-colors">About</button>
              <button onClick={() => scrollToSection('journey')} className="hover:text-primary-400 transition-colors">Journey</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-primary-400 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="hover:text-primary-400 transition-colors">Experience</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-primary-400 transition-colors">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-primary-400 transition-colors">Contact</button>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-dark-800 border-t border-dark-700">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left hover:text-primary-400">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left hover:text-primary-400">About</button>
              <button onClick={() => scrollToSection('journey')} className="block w-full text-left hover:text-primary-400">Journey</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left hover:text-primary-400">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="block w-full text-left hover:text-primary-400">Experience</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left hover:text-primary-400">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left hover:text-primary-400">Contact</button>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <FloatingParticles />
        <WaveBackground />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-primary-800/10"></div>
        
        <div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10"
          style={{
            transform: `translateY(${mousePosition.y * 0.01}px)`
          }}
        >
          <div className="space-y-8">
            <div className="inline-block animate-fade-in-down">
              <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-primary-600 p-1 shadow-lg shadow-primary-900/50 hover:scale-110 transition-transform duration-500 hover:rotate-6">
                <img 
                  src="/profile.png" 
                  alt="Nino Simeonov" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold animate-fade-in">
              <span className="text-gradient glow-effect hover:scale-105 inline-block transition-transform duration-300">Nino Simeonov</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 animate-fade-in-up">
              <TypewriterEffect 
                texts={[
                  'Quality Assurance Engineer',
                  'Automation Testing Expert',
                  'Mobile Testing Specialist',
                  'QA Mentor & Leader'
                ]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseTime={2500}
              />
            </p>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              If quality is here, where are your bugs?
            </p>
            
            <div className="flex items-center justify-center space-x-2 text-gray-400 animate-fade-in-up animation-delay-300">
              <MapPin size={20} className="text-primary-400 animate-pulse" />
              <span>Sofia, Bulgaria</span>
            </div>

            <div className="flex justify-center space-x-6 pt-4 animate-fade-in-up animation-delay-400">
              <a href="mailto:nino.simeonov@gmail.com" className="p-3 bg-dark-700/80 backdrop-blur-sm rounded-full hover:bg-primary-600 transition-all hover:scale-110 hover:-translate-y-1 shadow-lg">
                <Mail size={24} />
              </a>
              <a href="https://linkedin.com/in/nino-simeonov" target="_blank" rel="noopener noreferrer" className="p-3 bg-dark-700/80 backdrop-blur-sm rounded-full hover:bg-primary-600 transition-all hover:scale-110 hover:-translate-y-1 shadow-lg">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com/NinoSimeonov" target="_blank" rel="noopener noreferrer" className="p-3 bg-dark-700/80 backdrop-blur-sm rounded-full hover:bg-primary-600 transition-all hover:scale-110 hover:-translate-y-1 shadow-lg">
                <Github size={24} />
              </a>
            </div>

            <button onClick={() => scrollToSection('about')} className="mt-8 animate-bounce">
              <ChevronDown size={32} className="text-primary-400" />
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-dark-800/50 relative overflow-hidden">
        <WaveBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">What I'm About</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group p-6 bg-dark-700/50 backdrop-blur-sm rounded-lg border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-slide-in-left">
              <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600/40 transition-all group-hover:rotate-12 transform">
                <Code className="text-primary-400 group-hover:scale-110 transition-transform" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-primary-400 group-hover:text-primary-300 transition-colors">The Engine</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                Deep expertise in automation testing with Selenium WebDriver, Java, and modern testing frameworks. Building robust test automation solutions that ensure software quality.
              </p>
            </div>

            <div className="group p-6 bg-dark-700/50 backdrop-blur-sm rounded-lg border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-fade-in animation-delay-200">
              <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600/40 transition-all group-hover:rotate-12 transform">
                <Briefcase className="text-primary-400 group-hover:scale-110 transition-transform" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-primary-400 group-hover:text-primary-300 transition-colors">The Wings</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                Experienced in API testing, mobile testing (iOS & Android), and Agile methodologies. Committed to continuous learning and innovation in QA practices.
              </p>
            </div>

            <div className="group p-6 bg-dark-700/50 backdrop-blur-sm rounded-lg border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-slide-in-right animation-delay-400">
              <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600/40 transition-all group-hover:rotate-12 transform">
                <Award className="text-primary-400 group-hover:scale-110 transition-transform" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-primary-400 group-hover:text-primary-300 transition-colors">The Stabilizers</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                Proven track record of improving test coverage, maintaining automation solutions, and mentoring junior QA engineers. Dedicated to quality and excellence.
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-dark-700/80 to-dark-800/80 backdrop-blur-md rounded-xl border border-primary-900/30 hover:border-primary-600/50 transition-all hover:shadow-2xl hover:shadow-primary-900/20 animate-scale-in animation-delay-600">
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a qualified Automation QA Engineer with experience in Selenium WebDriver and Agile methodologies. 
              I demonstrate deep QA knowledge and ability to learn quickly. I have experience in Java, API testing and JMeter. 
              I am committed to the quality of the software and to my continuous development. I am eager to innovate and improve in QA teams.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-dark-700/30 backdrop-blur-sm rounded-lg border border-primary-900/20 hover:border-primary-600/50 transition-all hover-lift">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter end={5} suffix="+" />
              </div>
              <p className="text-gray-400 text-sm md:text-base">Years Experience</p>
            </div>
            
            <div className="text-center p-6 bg-dark-700/30 backdrop-blur-sm rounded-lg border border-primary-900/20 hover:border-primary-600/50 transition-all hover-lift">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter end={500} suffix="+" />
              </div>
              <p className="text-gray-400 text-sm md:text-base">Tests Automated</p>
            </div>
            
            <div className="text-center p-6 bg-dark-700/30 backdrop-blur-sm rounded-lg border border-primary-900/20 hover:border-primary-600/50 transition-all hover-lift">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter end={50} suffix="+" />
              </div>
              <p className="text-gray-400 text-sm md:text-base">Projects Delivered</p>
            </div>
            
            <div className="text-center p-6 bg-dark-700/30 backdrop-blur-sm rounded-lg border border-primary-900/20 hover:border-primary-600/50 transition-all hover-lift">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter end={100} suffix="%" />
              </div>
              <p className="text-gray-400 text-sm md:text-base">Quality Focus</p>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="py-20 relative overflow-hidden">
        <WaveBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">My Journey</span>
          </h2>
          <JourneyTimeline />
        </div>
      </section>

      <section id="projects" className="py-20 bg-dark-800/50 relative overflow-hidden">
        <FloatingParticles />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-4 animate-fade-in">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-center text-gray-400 mb-16 animate-fade-in-up animation-delay-200">
            Real-world QA projects and automation frameworks I've built
          </p>
          <ProjectShowcase />
        </div>
      </section>

      <section id="experience" className="py-20 relative overflow-hidden">
        <FloatingParticles />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">Experience</span>
          </h2>

          <div className="space-y-8">
            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border-l-4 border-primary-600 hover:border-primary-400 hover:shadow-2xl hover:shadow-primary-900/30 transition-all hover:translate-x-2 animate-slide-in-left">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-400">Quality Assurance Engineer</h3>
                  <p className="text-xl text-gray-300">CleverPine</p>
                  <p className="text-gray-500">Aug 2025 - Present · 6 mos</p>
                  <p className="text-gray-500">Sofia, Bulgaria · On-site</p>
                </div>
              </div>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border-l-4 border-primary-600 hover:border-primary-400 hover:shadow-2xl hover:shadow-primary-900/30 transition-all hover:translate-x-2 animate-slide-in-left animation-delay-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-400 group-hover:text-primary-300 transition-colors">Quality Assurance Engineer</h3>
                  <p className="text-xl text-gray-300 group-hover:text-gray-200 transition-colors">Nuvolo</p>
                  <p className="text-gray-500">Mar 2025 - Present · 11 mos</p>
                  <p className="text-gray-500">Sofia, Bulgaria</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>• Developed automated UI tests for mobile applications (iOS and Android) using Java with the Bellatrix framework</li>
                <li>• Utilized tools such as Android Studio, XCode, Appium (UIAutomator2), Appium Inspector</li>
                <li>• Executed comprehensive automated tests on real devices, simulators, and emulators to ensure consistent quality and performance</li>
                <li>• Collaborated closely with cross-functional teams to refine testing strategies, improve test coverage, and maintain robust automation solutions</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Android Studio</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">XCode</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Appium</span>
              </div>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border-l-4 border-primary-600 hover:border-primary-400 hover:shadow-2xl hover:shadow-primary-900/30 transition-all hover:translate-x-2 animate-slide-in-left animation-delay-400">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-400 group-hover:text-primary-300 transition-colors">Quality Assurance Engineer</h3>
                  <p className="text-xl text-gray-300 group-hover:text-gray-200 transition-colors">CleverPine</p>
                  <p className="text-gray-500 group-hover:text-gray-400 transition-colors">Nov 2021 - Feb 2025 · 3 yrs 4 mos</p>
                  <p className="text-gray-500">Sofia, Bulgaria · On-site</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>• Developed UI and API tests using Java, Selenium, and RestAssured</li>
                <li>• Utilized tools like Selenium, TestNG, Maven, JMeter, Jenkins, and Postman</li>
                <li>• Created structured test plans, strategies, and reports</li>
                <li>• Participated in various levels and types of testing, including unit, integration, regression, and UAT, collaborating closely with the team</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Gherkin</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">API Automation</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Java</span>
              </div>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border-l-4 border-primary-600 hover:border-primary-400 hover:shadow-2xl hover:shadow-primary-900/30 transition-all hover:translate-x-2 animate-slide-in-left animation-delay-500">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-400 group-hover:text-primary-300 transition-colors">Mentor in Telerik Academy Alpha QA</h3>
                  <p className="text-xl text-gray-300 group-hover:text-gray-200 transition-colors">Telerik Academy</p>
                  <p className="text-gray-500">Jun 2020 - Sep 2022 · 2 yrs 4 mos</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>• Essential Java Core concepts, OOP principles, and code quality standards</li>
                <li>• Comprehensive QA methodologies, adeptness in test planning, execution, and adept problem-solving</li>
                <li>• Proficiency in API and UI testing for robust software evaluation</li>
                <li>• Providing guidance and support throughout their final project to ensure successful completion</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Gherkin</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Teamwork</span>
              </div>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border-l-4 border-primary-600 hover:border-primary-400 hover:shadow-2xl hover:shadow-primary-900/30 transition-all hover:translate-x-2 animate-slide-in-left animation-delay-600">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-400 group-hover:text-primary-300 transition-colors">Software Quality Assurance Engineer</h3>
                  <p className="text-xl text-gray-300 group-hover:text-gray-200 transition-colors">Haemimont AD</p>
                  <p className="text-gray-500">May 2020 - Nov 2021 · 1 yr 7 mos</p>
                  <p className="text-gray-500">Sofia, Bulgaria</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>• Tested client-server systems, web, and desktop solutions</li>
                <li>• Used tools like Java, REST APIs, Postman, TestRail, JIRA, Git, SQL</li>
                <li>• Identified and reported issues on a daily basis</li>
                <li>• Gained experience in test automation, script development, and case studies</li>
                <li>• Demonstrated time management, analytical, and teamwork skills</li>
                <li>• Interacted with various teams from the USA and India to enhance knowledge</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Gherkin</span>
                <span className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-full text-sm hover:bg-primary-600/40 transition-all cursor-default transform hover:scale-105">Teamwork</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 bg-dark-800/50 relative overflow-hidden">
        <WaveBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            <span className="text-gradient">Skills & Technologies</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-slide-in-left">
              <h3 className="text-xl font-semibold mb-4 text-primary-400 group-hover:text-primary-300 transition-colors">Testing Automation</h3>
              <ul className="space-y-2 text-gray-400 group-hover:text-gray-300 transition-colors">
                <li className="hover:translate-x-2 transition-transform">• Java</li>
                <li className="hover:translate-x-2 transition-transform">• Selenium WebDriver</li>
                <li className="hover:translate-x-2 transition-transform">• RestAssured</li>
                <li className="hover:translate-x-2 transition-transform">• TestNG</li>
                <li className="hover:translate-x-2 transition-transform">• JMeter</li>
                <li className="hover:translate-x-2 transition-transform">• Bellatrix Framework</li>
              </ul>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-fade-in animation-delay-200">
              <h3 className="text-xl font-semibold mb-4 text-primary-400 group-hover:text-primary-300 transition-colors">Mobile Testing</h3>
              <ul className="space-y-2 text-gray-400 group-hover:text-gray-300 transition-colors">
                <li className="hover:translate-x-2 transition-transform">• Appium (UIAutomator2)</li>
                <li className="hover:translate-x-2 transition-transform">• Android Studio</li>
                <li className="hover:translate-x-2 transition-transform">• XCode</li>
                <li className="hover:translate-x-2 transition-transform">• Appium Inspector</li>
                <li className="hover:translate-x-2 transition-transform">• iOS Testing</li>
                <li className="hover:translate-x-2 transition-transform">• Android Testing</li>
              </ul>
            </div>

            <div className="group bg-dark-700/50 backdrop-blur-sm rounded-lg p-6 border border-primary-900/30 hover:border-primary-600/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-900/30 animate-slide-in-right animation-delay-400">
              <h3 className="text-xl font-semibold mb-4 text-primary-400 group-hover:text-primary-300 transition-colors">Tools & Methodologies</h3>
              <ul className="space-y-2 text-gray-400 group-hover:text-gray-300 transition-colors">
                <li className="hover:translate-x-2 transition-transform">• Maven</li>
                <li className="hover:translate-x-2 transition-transform">• Jenkins</li>
                <li className="hover:translate-x-2 transition-transform">• Postman</li>
                <li className="hover:translate-x-2 transition-transform">• Git</li>
                <li className="hover:translate-x-2 transition-transform">• JIRA</li>
                <li className="hover:translate-x-2 transition-transform">• Agile/Scrum</li>
                <li className="hover:translate-x-2 transition-transform">• TestRail</li>
                <li className="hover:translate-x-2 transition-transform">• SQL</li>
              </ul>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center mb-4 animate-fade-in">
              <span className="text-gradient">Interactive Skills</span>
            </h3>
            <p className="text-center text-gray-400 mb-8">
              Drag and explore my skill levels
            </p>
            <DraggableSkills />
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <FloatingParticles />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-4 animate-fade-in">
            <span className="text-gradient">Test Your QA Skills</span>
          </h2>
          <p className="text-center text-gray-400 mb-12">
            Think you can spot bugs? Try the interactive Bug Hunt Challenge!
          </p>
          <BugHuntGame />
        </div>
      </section>

      <section id="contact" className="py-20 relative overflow-hidden">
        <WaveBackground />
        <FloatingParticles />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8 animate-fade-in">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12 animate-fade-in-up animation-delay-200">
            I'm always open to discussing new opportunities, collaborations, or just connecting with fellow professionals in the QA field.
          </p>

          <div className="flex flex-wrap justify-center gap-6 animate-scale-in animation-delay-400">
            <a 
              href="mailto:nino.simeonov@gmail.com" 
              className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all flex items-center space-x-2 text-lg font-semibold shadow-lg hover:shadow-2xl hover:shadow-primary-900/50 hover:scale-110 hover:-translate-y-1"
            >
              <Mail size={24} className="group-hover:rotate-12 transition-transform" />
              <span>Email Me</span>
            </a>
            
            <a 
              href="https://linkedin.com/in/nino-simeonov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-dark-700/80 backdrop-blur-sm rounded-lg hover:bg-primary-600 transition-all flex items-center space-x-2 text-lg font-semibold shadow-lg hover:shadow-2xl hover:shadow-primary-900/50 hover:scale-110 hover:-translate-y-1"
            >
              <Linkedin size={24} className="group-hover:rotate-12 transition-transform" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-dark-700 bg-dark-900/50 backdrop-blur-sm relative overflow-hidden">
        <WaveBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 relative z-10">
          <p className="hover:text-primary-400 transition-colors">&copy; 2026 Nino Simeonov. All rights reserved.</p>
        </div>
      </footer>
    </div>
    </>
  )
}

export default App
