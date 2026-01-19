import { useState } from 'react'

const DraggableSkills = () => {
  const skills = [
    { id: 1, name: 'Java', level: 95, color: 'from-orange-500 to-red-500' },
    { id: 2, name: 'Selenium', level: 90, color: 'from-green-500 to-emerald-500' },
    { id: 3, name: 'Appium', level: 85, color: 'from-purple-500 to-pink-500' },
    { id: 4, name: 'API Testing', level: 90, color: 'from-blue-500 to-cyan-500' },
    { id: 5, name: 'TestNG', level: 88, color: 'from-yellow-500 to-orange-500' },
    { id: 6, name: 'JMeter', level: 80, color: 'from-red-500 to-pink-500' },
  ]

  const [positions, setPositions] = useState({})
  const [dragging, setDragging] = useState(null)

  const handleDragStart = (e, id) => {
    setDragging(id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = (e, id) => {
    setDragging(null)
  }

  return (
    <div className="relative min-h-[400px] p-8 bg-dark-700/30 backdrop-blur-sm rounded-xl border border-primary-900/30">
      <p className="text-center text-gray-400 mb-8 text-sm">
        🎮 Drag the skill cards around to explore!
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            draggable
            onDragStart={(e) => handleDragStart(e, skill.id)}
            onDragEnd={(e) => handleDragEnd(e, skill.id)}
            className={`group cursor-move p-6 bg-gradient-to-br ${skill.color} rounded-lg shadow-xl hover:shadow-2xl transition-all hover:scale-110 ${
              dragging === skill.id ? 'opacity-50 scale-95' : 'opacity-100'
            }`}
            style={{
              transform: positions[skill.id] ? `translate(${positions[skill.id].x}px, ${positions[skill.id].y}px)` : 'none'
            }}
          >
            <h3 className="text-xl font-bold text-white mb-3">{skill.name}</h3>
            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-1000"
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <p className="text-white/80 text-sm mt-2 font-semibold">{skill.level}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DraggableSkills
