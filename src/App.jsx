import { useState } from "react"
import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"
import BlackHole from "./components/BlackHole"
import { Route, Routes } from "react-router"
import Hero from "./components/sections/Hero"

function App() {
  const [showRoutes, setShowRoutes] = useState(false)

  return (
    <div className="min-h-screen bg-space-black text-white selection:bg-starlight-blue selection:text-black relative overflow-x-hidden scroll-smooth">
      {/* Dynamic Galactic Cosmic Void Background */}
      <BlackHole onExplode={() => setShowRoutes(true)} />
      {/* Dynamic Galactic Cosmic Void Background */}
      <SpaceBackground />
      {showRoutes && (
        <>
          {/* Interstellar Navigation Hub */}
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero />} />
            {/* Main Framework Content Sections */}
          </Routes>
        </>
      )}
    </div>
  )
}

export default App
