import React, { useState, useEffect } from "react"
import { Shield, Database, Cpu, Mail, Globe2 } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    { href: "#home", icon: Cpu, label: "Home" },
    { href: "#schedule", icon: Shield, label: "Schedule" },
    { href: "#sponsors", icon: Database, label: "Sponsors" },
    { href: "#contact", icon: Mail, label: "Contact" },
  ]
  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      // FIXED: Stripped away bg-space-black/90, border lines, and backdrop-blur filters entirely
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent border-none">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* UPDATED: Brand Logo renamed to your name with a premium star core design */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-full border border-starlight-blue/30 flex items-center justify-center relative shadow-[0_0_10px_rgba(0,210,255,0.2)]">
            <div className="absolute inset-0.5 rounded-full border border-dashed border-supernova-pink/30 animate-spin" style={{ animationDuration: "20s" }} />
            <Globe2 className="w-3.5 h-3.5 text-starlight-blue animate-pulse" />
          </div>
          <span className="font-[Orbitron] font-black tracking-widest text-sm text-white uppercase select-none">
            VISHAL<span className="text-starlight-blue">_BAGHEL</span>
          </span>
        </a>

        {/* Desktop Stellar Menu Links */}
        <div className="hidden md:flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              // Keeping background modifications localized strictly inside the target hover capsule pill box
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300">
              <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-starlight-blue transition-colors" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Right System Signal Node */}
        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono tracking-widest text-supernova-pink bg-supernova-pink/5 border border-supernova-pink/20 px-2.5 py-1 rounded-full uppercase animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-supernova-pink animate-ping" />
          Signal: Active
        </div>
      </div>
    </motion.nav>
  )
}
