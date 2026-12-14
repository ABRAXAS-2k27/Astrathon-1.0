import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"
import  BlackHole  from "./components/BlackHole"
import { Route, Routes } from "react-router"
import Hero from "./components/sections/Hero"

function App() {
  return (
    <div className="min-h-screen bg-space-black text-white selection:bg-starlight-blue selection:text-black relative overflow-x-hidden scroll-smooth">
      {/* Dynamic Galactic Cosmic Void Background */}
      <BlackHole />
      {/* Dynamic Galactic Cosmic Void Background */}
      <SpaceBackground />
      {/* Interstellar Navigation Hub */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        {/* Main Framework Content Sections */}
      </Routes>
    </div>
  )
} 

export default App
