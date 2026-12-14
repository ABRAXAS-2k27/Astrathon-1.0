import { useEffect, useRef, useState } from "react"
import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"
import BlackHole from "./components/BlackHole"
import { Route, Routes } from "react-router"
import {Hero} from "./components/sections/Hero"

function App() {
  const [showRoutes, setShowRoutes] = useState(false)
  const [cursorTrackerActive, setCursorTrackerActive] = useState(false)
  const revealTimeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current)
    }
  }, [])

  const handleExplode = () => {
    setCursorTrackerActive(true)
    revealTimeoutRef.current = setTimeout(() => setShowRoutes(true), 500)
  }

  return (
    <div className="min-h-screen bg-space-black text-white selection:bg-starlight-blue selection:text-black relative overflow-x-hidden scroll-smooth">
      {/* Dynamic Galactic Cosmic Void Background */}
      <BlackHole onExplode={handleExplode} />
      {/* Dynamic Galactic Cosmic Void Background */}
      <SpaceBackground active={cursorTrackerActive} />
      {showRoutes && (
        <>
          {/* Interstellar Navigation Hub */}
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero active={showRoutes} />} />
            {/* Main Framework Content Sections */}
          </Routes>
        </>
      )}
    </div>
  )
}

export default App
