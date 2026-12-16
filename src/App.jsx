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

const BACKGROUND_EXCLUSION_EVENT = "astrathon:background-canvas-exclusion"

function App() {
  const [showRoutes, setShowRoutes] = useState(false)
  const [cursorTrackerActive, setCursorTrackerActive] = useState(false)
  const [backgroundExclusions, setBackgroundExclusions] = useState(() => new Set())
  const revealTimeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    const updateBackgroundExclusions = event => {
      setBackgroundExclusions(current => {
        const next = new Set(current)
        if (event.detail.excluded) next.add(event.detail.source)
        else next.delete(event.detail.source)
        return next
      })
    }
    window.addEventListener(BACKGROUND_EXCLUSION_EVENT, updateBackgroundExclusions)
    return () => window.removeEventListener(BACKGROUND_EXCLUSION_EVENT, updateBackgroundExclusions)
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
      {backgroundExclusions.size === 0 && <SpaceBackground active={cursorTrackerActive} />}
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
