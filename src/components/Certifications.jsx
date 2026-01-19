import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react'

const Certifications = () => {
  const certificates = [
    {
      id: 1,
      title: 'SQL (Basic)',
      issuer: 'HackerRank',
      date: 'January 2024',
      credentialId: '3293760AEC37',
      verifyUrl: 'https://www.hackerrank.com/certificates/3293760aec37',
      description: 'Demonstrates proficiency in basic SQL queries, data manipulation, and database fundamentals.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 2,
      title: 'ISTQB® Certified Tester, Foundation Level',
      issuer: 'ISTQB / SEETB',
      date: 'November 2020',
      credentialId: '20-CTFL-2128-SEETB',
      verifyUrl: 'https://drive.google.com/file/d/1p9ZJMGPdSIOb7LkdNjFN48h4sswGc9lB/view',
      description: 'Foundation level certification covering testing fundamentals, SDLC, static testing, test techniques, test management, and tool support.',
      color: 'from-red-500 to-rose-500'
    },
    {
      id: 3,
      title: 'QA Complete',
      issuer: 'Pragmatic IT Learning & Outsourcing Center',
      date: 'December 2019',
      credentialId: '12019338',
      verifyUrl: 'https://drive.google.com/file/d/1L-VrPmHz6P0oFKhHuV-qfSUuGakwvrH_/view',
      description: 'Advanced QA training covering automation, Selenium, databases, code review, SDLC, CI/CD, testing types, Git, REST APIs, Jenkins, and mobile testing.',
      color: 'from-purple-500 to-violet-500'
    },
    {
      id: 4,
      title: 'Alpha QA Track',
      issuer: 'Telerik Academy',
      date: 'December 2019',
      credentialId: 'TA-ALPHA-2019',
      verifyUrl: 'https://drive.google.com/file/d/1l9ViDO3-w6pGVoFUAR-SOm8sRTTljYxZ/view',
      description: 'Comprehensive QA training covering Java, OOP, Selenium WebDriver, API testing, Appium, UI testing, and test process fundamentals.',
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {certificates.map((cert, index) => (
        <div
          key={cert.id}
          className="group relative bg-dark-700/50 backdrop-blur-sm rounded-xl p-6 border border-primary-900/20 hover:border-primary-600 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-900/30 hover:-translate-y-2 animate-fade-in-up"
          style={{ animationDelay: `${index * 200}ms` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${cert.color} rounded-lg shadow-lg`}>
                <Award size={32} className="text-white" />
              </div>
              <CheckCircle size={24} className="text-green-400" />
            </div>

            <h3 className="text-xl font-bold mb-2 text-gray-100 group-hover:text-primary-400 transition-colors">
              {cert.title}
            </h3>

            <div className="space-y-2 mb-4">
              <p className="text-gray-300 font-semibold">{cert.issuer}</p>
              <div className="flex items-center text-gray-400 text-sm">
                <Calendar size={16} className="mr-2" />
                <span>{cert.date}</span>
              </div>
              <p className="text-xs text-gray-500 font-mono">ID: {cert.credentialId}</p>
            </div>

            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {cert.description}
            </p>

            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors text-sm font-semibold group/link"
            >
              <span>Verify Credential</span>
              <ExternalLink size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Certifications
