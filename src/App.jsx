import Navbar from "./components/Navbar"
import SpaceBackground from "./components/SpaceBackground"

function App() {
  return (
    <div className="min-h-screen bg-space-black text-white selection:bg-starlight-blue selection:text-black relative overflow-x-hidden scroll-smooth">
      {/* Dynamic Galactic Cosmic Void Background */}
      <SpaceBackground />

      {/* Interstellar Navigation Hub */}
      <Navbar />

      {/* Main Framework Content Sections */}
    </div>
  )
} 

export default App
