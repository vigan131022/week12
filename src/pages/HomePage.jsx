import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ThemeContext } from '../context/ThemeContext'

function HomePage() {
  const navigate = useNavigate()
  const { theme, setTheme } = useContext(ThemeContext)

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900">Welcome to Movie Watchlist</h1>
      <p className="mt-3 text-gray-600">Track and manage the movies you want to watch.</p>
      <p className="mt-2 text-sm text-gray-500">Current theme: {theme}</p>
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => navigate('/about')}
          className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-700"
        >
          Learn More
        </button>
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="px-4 py-2 border border-gray-900 rounded hover:bg-gray-100"
        >
          Toggle Theme
        </button>
      </div>
    </div>
  )
}

export default HomePage
