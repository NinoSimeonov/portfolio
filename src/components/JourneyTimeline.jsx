import { Rocket, Target, Star, TrendingUp } from 'lucide-react'

const JourneyTimeline = () => {
  const milestones = [
    {
      year: '2020',
      title: 'QA Journey Begins',
      company: 'Haemimont AD',
      description: 'Started professional QA career, learned fundamentals of testing, automation, and Agile methodologies.',
      icon: Rocket,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      year: '2020-2022',
      title: 'Became a Mentor',
      company: 'Telerik Academy',
      description: 'Shared knowledge with 50+ aspiring QA engineers, teaching Java, Selenium, and best practices.',
      icon: Star,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      year: '2021-2025',
      title: 'Mastering Automation',
      company: 'CleverPine',
      description: 'Built complex automation frameworks, API testing suites, and integrated CI/CD pipelines.',
      icon: Target,
      color: 'from-green-500 to-emerald-500'
    },
    {
      year: '2025-Present',
      title: 'Mobile Testing Expert',
      company: 'Nuvolo & CleverPine',
      description: 'Specialized in iOS/Android automation using Appium and Bellatrix framework. Leading QA initiatives.',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-600 via-primary-500 to-primary-400 opacity-30" />

      <div className="space-y-12">
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon
          const isEven = index % 2 === 0

          return (
            <div
              key={index}
              className={`relative flex items-center ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col`}
            >
              {/* Content Card */}
              <div
                className={`w-full md:w-5/12 group animate-slide-in-${isEven ? 'left' : 'right'}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`p-6 bg-gradient-to-br ${milestone.color} rounded-xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 cursor-pointer`}>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white/80 text-sm font-semibold mb-1">
                        {milestone.year}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {milestone.title}
                      </h3>
                      <p className="text-white/90 font-semibold mb-2">
                        {milestone.company}
                      </p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Circle */}
              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-dark-900 rounded-full border-4 border-primary-600 items-center justify-center z-10 group-hover:scale-125 transition-transform pulse-glow">
                <div className={`w-8 h-8 bg-gradient-to-br ${milestone.color} rounded-full`} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default JourneyTimeline
