import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900">Welcome to Movie Watchlist</h1>
      <p className="mt-3 text-gray-600">Track and manage the movies you want to watch.</p>
      <button
        onClick={() => navigate('/about')}
        className="mt-4 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-700"
      >
        Learn More
      </button>
    </div>
  )
}

export default HomePage
