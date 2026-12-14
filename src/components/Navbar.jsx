import { useState, useEffect } from "react"
import { Sparkles, Calendar, Handshake, Award, MessageSquare } from "lucide-react"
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
    { href: "#about", icon: Sparkles, label: "About" },
    { href: "#timeline", icon: Calendar, label: "Timeline" },
    { href: "#sponsors", icon: Handshake, label: "Sponsors" },
    { href: "#prizes", icon: Award, label: "Prizes" },
    { href: "#faq", icon: MessageSquare, label: "FAQ" },
  ]
  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      // FIXED: Stripped away bg-space-black/90, border lines, and backdrop-blur filters entirely
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent border-none font-heading">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* UPDATED: Brand Logo renamed to your name with a premium star core design */}
        <a href="#home" className="flex items-center gap-2.5 group ">
          <span className="inline-block font-black tracking-widest text-sm uppercase select-none font-heading animate-glitch-text" style={{ animationDelay: "0.75s" }}>
            TEAM<span> ABRAXAS</span>
          </span>
        </a>

        {/* Desktop Stellar Menu Links */}
        <div className="hidden md:flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
          {links.map(({ href, icon: Icon, label }, index) => (
            <a
              key={label}
              href={href}
              // Keeping background modifications localized strictly inside the target hover capsule pill box
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 ">
              <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-starlight-blue transition-colors" />
              <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: `${index * 1.5}s` }}>
                {label}
              </span>
            </a>
          ))}
          <a
            href="#register"
            // Keeping background modifications localized strictly inside the target hover capsule pill box
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border hover:border-white/10 transition-all duration-300  ">
            
            <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: `${1 * 1.5}s` }}>
              Register
            </span>
          </a>
          
        </div>
      </div>
    </motion.nav>
  )
}
