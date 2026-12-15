import { useEffect, useRef, useState } from "react"
import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"
import CustomCursor from "./components/CustomCursor"
import BlackHole from "./components/BlackHole"
import { Route, Routes } from "react-router"
import { Hero } from "./components/sections/Hero"
import { AboutUs } from "./components/sections/AboutUs"
import { CometTransition } from "./prototype/CometPrototype"
import { EventSections } from "./components/sections/EventSections"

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
    <div className="min-h-screen bg-space-black text-white selection:bg-starlight-blue selection:text-black relative overflow-x-clip scroll-smooth">
      {/* Dynamic Galactic Cosmic Void Background */}
      <BlackHole onExplode={handleExplode} />
      {/* Dynamic Galactic Cosmic Void Background */}
      <SpaceBackground active={cursorTrackerActive} />
      <CustomCursor active={cursorTrackerActive} />
      {showRoutes && (
        <>
          {/* Interstellar Navigation Hub */}
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <CometTransition
                    hero={<Hero active={showRoutes} />}
                    about={<AboutUs />}
                  />
                  <EventSections />
                </>
              }
            />
            {/* Main Framework Content Sections */}
          </Routes>
        </>
      )}
    </div>
  )
}

export default App
