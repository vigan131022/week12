import useCounter from '../hooks/useCounter'

function AboutPage() {
  const { count, increment, decrement } = useCounter()

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900">About</h1>
      <p className="mt-3 text-gray-600">Movie Watchlist helps you keep track of films you plan to watch.</p>
      <div className="mt-4 flex items-center gap-4">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-700"
        >
          Decrement
        </button>
        <span>{count}</span>
        <button
          onClick={increment}
          className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-700"
        >
          Increment
        </button>
      </div>
    </div>
  )
}

export default AboutPage
