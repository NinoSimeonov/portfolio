import { useState, useEffect } from 'react'

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsVisible(false)
            onLoadingComplete()
          }, 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(interval)
  }, [onLoadingComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center transition-opacity duration-500"
         style={{ opacity: progress >= 100 ? 0 : 1 }}>
      <div className="text-center">
        <div className="text-6xl font-bold mb-8">
          <span className="text-gradient glow-effect">NS</span>
        </div>
        
        <div className="w-64 h-1 bg-dark-700 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-300 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        
        <p className="text-primary-400 mt-4 font-mono">
          {Math.floor(Math.min(progress, 100))}%
        </p>
      </div>
    </div>
  )
}

export default LoadingScreen
