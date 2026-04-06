import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import LandingPage from './pages/LandingPage'
import ChatPage from './pages/ChatPage'
import CopingLibrary from './pages/CopingLibrary'

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme-preference')
    if (saved) {
      return saved === 'dark'
    }
    // Default dark
    return true
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme-preference', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme-preference', 'light')
    }
  }, [darkMode])

  const toggleTheme = () => setDarkMode(!darkMode)

  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors duration-300">
        <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
          <div className="font-bold text-xl tracking-tight text-[var(--text-color)]">
            <Link to="/">MindEase</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/coping" className="text-sm font-medium hover:opacity-75 transition-opacity">
              Coping Library
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[var(--border-color)] transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} className="text-amber-300" /> : <Moon size={20} />}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/coping" element={<CopingLibrary />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
