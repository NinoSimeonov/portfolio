import { useState, useEffect } from 'react'
import { Bug, CheckCircle, XCircle, Trophy } from 'lucide-react'

const BugHuntGame = () => {
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [gameState, setGameState] = useState('idle') // idle, playing, won, lost
  const [bugs, setBugs] = useState([])

  const codeSnippets = [
    {
      code: `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
      bugLine: 2,
      bug: 'Array index out of bounds',
      fix: 'Should be i < items.length (not <=)'
    },
    {
      code: `if (user.age = 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}`,
      bugLine: 0,
      bug: 'Assignment instead of comparison',
      fix: 'Should be == or === (not =)'
    },
    {
      code: `const users = ['Alice', 'Bob'];
const lastUser = users[users.length];
console.log(lastUser);`,
      bugLine: 1,
      bug: 'Off-by-one error',
      fix: 'Should be users[users.length - 1]'
    }
  ]

  const [currentSnippet, setCurrentSnippet] = useState(codeSnippets[0])

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setAttempts(0)
    setCurrentSnippet(codeSnippets[Math.floor(Math.random() * codeSnippets.length)])
  }

  const checkLine = (lineIndex) => {
    if (gameState !== 'playing') return

    setAttempts(prev => prev + 1)

    if (lineIndex === currentSnippet.bugLine) {
      setScore(prev => prev + 10)
      setGameState('won')
    } else if (attempts >= 2) {
      setGameState('lost')
    }
  }

  const nextRound = () => {
    setCurrentSnippet(codeSnippets[Math.floor(Math.random() * codeSnippets.length)])
    setGameState('playing')
    setAttempts(0)
  }

  return (
    <div className="bg-dark-700/50 backdrop-blur-sm rounded-xl border border-primary-900/30 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Bug size={32} className="text-primary-400" />
          <h3 className="text-2xl font-bold text-gradient">Bug Hunt Challenge</h3>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-gradient">{score}</p>
            <p className="text-xs text-gray-500">Score</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-400">{3 - attempts}</p>
            <p className="text-xs text-gray-500">Attempts</p>
          </div>
        </div>
      </div>

      {gameState === 'idle' && (
        <div className="text-center py-12 space-y-4">
          <Bug size={64} className="mx-auto text-primary-400 animate-bounce" />
          <h4 className="text-xl font-semibold text-gray-300">
            Can you find the bug in the code?
          </h4>
          <p className="text-gray-400">
            Click on the line that contains the bug. You have 3 attempts!
          </p>
          <button
            onClick={startGame}
            className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all text-lg font-semibold shadow-lg hover:shadow-2xl hover:scale-105"
          >
            Start Challenge
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="space-y-4">
          <div className="bg-dark-800 rounded-lg p-4 font-mono text-sm overflow-x-auto">
            {currentSnippet.code.split('\n').map((line, index) => (
              <div
                key={index}
                onClick={() => checkLine(index)}
                className={`px-4 py-2 cursor-pointer hover:bg-primary-900/20 transition-colors rounded ${
                  attempts > 0 && index === currentSnippet.bugLine ? 'bg-red-900/30' : ''
                }`}
              >
                <span className="text-gray-500 select-none mr-4">{index + 1}</span>
                <span className="text-gray-300">{line}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm">
            👆 Click the line with the bug
          </p>
        </div>
      )}

      {gameState === 'won' && (
        <div className="text-center py-8 space-y-4 animate-scale-in">
          <CheckCircle size={64} className="mx-auto text-green-400" />
          <h4 className="text-2xl font-bold text-green-400">🎉 Bug Found!</h4>
          <div className="bg-dark-800 rounded-lg p-4 text-left space-y-2">
            <p className="text-gray-400">
              <strong className="text-primary-400">Bug:</strong> {currentSnippet.bug}
            </p>
            <p className="text-gray-400">
              <strong className="text-primary-400">Fix:</strong> {currentSnippet.fix}
            </p>
          </div>
          <button
            onClick={nextRound}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all font-semibold shadow-lg hover:scale-105"
          >
            Next Challenge
          </button>
        </div>
      )}

      {gameState === 'lost' && (
        <div className="text-center py-8 space-y-4 animate-scale-in">
          <XCircle size={64} className="mx-auto text-red-400" />
          <h4 className="text-2xl font-bold text-red-400">Bug Escaped!</h4>
          <div className="bg-dark-800 rounded-lg p-4 text-left space-y-2">
            <p className="text-gray-400">
              <strong className="text-primary-400">Bug was on line:</strong> {currentSnippet.bugLine + 1}
            </p>
            <p className="text-gray-400">
              <strong className="text-primary-400">Issue:</strong> {currentSnippet.bug}
            </p>
            <p className="text-gray-400">
              <strong className="text-primary-400">Fix:</strong> {currentSnippet.fix}
            </p>
          </div>
          <button
            onClick={startGame}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-semibold shadow-lg hover:scale-105"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}

export default BugHuntGame
