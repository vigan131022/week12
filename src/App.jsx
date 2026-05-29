import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import MoviesPage from './pages/MoviesPage'
import TeamPage from './pages/TeamPage'
import TeamMemberPage from './pages/TeamMemberPage'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:name" element={<TeamMemberPage />} />
        {/* TODO: add a wildcard route that handles unknown paths */}
      </Routes>
    </>
  )
}

export default App
