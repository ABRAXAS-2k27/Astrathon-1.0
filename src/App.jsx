import { useEffect, useRef, useState } from "react"
import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"
import CustomCursor from "./components/CustomCursor"
import BlackHole from "./components/BlackHole"
import { Route, Routes, useLocation } from "react-router"
import OrbitalAscent from "./components/sections/OrbitalAscent"
import AboutOrbit from "./components/sections/AboutOrbit"
import { EventSections } from "./components/sections/EventSections"
import RegistrationPage from "./components/RegistrationPage"

const BACKGROUND_EXCLUSION_EVENT = "astrathon:background-canvas-exclusion"

function App() {
  const location = useLocation()
  const isRegistrationPage = location.pathname === "/register"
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
      {!isRegistrationPage && <BlackHole onExplode={handleExplode} />}
      {/* Dynamic Galactic Cosmic Void Background */}
      {backgroundExclusions.size === 0 && <SpaceBackground active={cursorTrackerActive} />}
      {!isRegistrationPage && <CustomCursor active={cursorTrackerActive} />}
      {(showRoutes || isRegistrationPage) && (
        <>
          {/* Interstellar Navigation Hub */}
          {!isRegistrationPage && <Navbar />}
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <OrbitalAscent />
                  <AboutOrbit />
                  <EventSections />
                </>
              }
            />
            <Route path="/register" element={<RegistrationPage />} />
            {/* Main Framework Content Sections */}
          </Routes>
        </>
      )}
    </div>
  )
}

export default App
