import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved || 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-50 p-4 bg-primary-600 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 hover:rotate-180 group pulse-glow"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={24} className="text-white group-hover:text-yellow-300 transition-colors" />
      ) : (
        <Moon size={24} className="text-white group-hover:text-blue-300 transition-colors" />
      )}
    </button>
  )
}

export default ThemeToggle
