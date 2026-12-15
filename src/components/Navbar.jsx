import { useState, useEffect, useRef, useCallback } from "react"
import { Sparkles, Calendar, Handshake, Award, MessageSquare } from "lucide-react"
import { motion } from "framer-motion"

function getAboutScrollTarget() {
  const section = document.getElementById("comet-transition")
  if (!section) return 0
  const top = section.getBoundingClientRect().top + window.scrollY
  return Math.max(0, top + section.offsetHeight - window.innerHeight)
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const scrollFrameRef = useRef(0)

  const cancelProgrammaticScroll = useCallback(() => {
    if (scrollFrameRef.current) {
      cancelAnimationFrame(scrollFrameRef.current)
      scrollFrameRef.current = 0
    }
  }, [])

  const scrollToY = useCallback((targetY) => {
    cancelProgrammaticScroll()

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) {
      window.scrollTo({ top: targetY, behavior: "auto" })
      return
    }

    const startY = window.scrollY
    const delta = targetY - startY
    if (Math.abs(delta) < 2) return

    const duration = 850
    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      window.scrollTo(0, startY + delta * easeInOutCubic(t))
      if (t < 1) {
        scrollFrameRef.current = requestAnimationFrame(step)
      } else {
        scrollFrameRef.current = 0
      }
    }

    scrollFrameRef.current = requestAnimationFrame(step)
  }, [cancelProgrammaticScroll])

  useEffect(() => {
    const handleScroll = () => {
      const aboutTarget = getAboutScrollTarget()
      if (aboutTarget > 0 && window.scrollY >= aboutTarget - window.innerHeight * 0.25) {
        setActiveSection("about")
      } else {
        setActiveSection("home")
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("wheel", cancelProgrammaticScroll, { passive: true })
    window.addEventListener("touchstart", cancelProgrammaticScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("wheel", cancelProgrammaticScroll)
      window.removeEventListener("touchstart", cancelProgrammaticScroll)
      cancelProgrammaticScroll()
    }
  }, [cancelProgrammaticScroll])

  const handleNavClick = (e, href) => {
    if (href === "#home") {
      e.preventDefault()
      scrollToY(0)
    } else if (href === "#about") {
      e.preventDefault()
      scrollToY(getAboutScrollTarget())
    }
  }

  const links = [
    { href: "#about", id: "about", icon: Sparkles, label: "About" },
    { href: "#timeline", id: "timeline", icon: Calendar, label: "Timeline" },
    { href: "#sponsors", id: "sponsors", icon: Handshake, label: "Sponsors" },
    { href: "#prizes", id: "prizes", icon: Award, label: "Prizes" },
    { href: "#faq", id: "faq", icon: MessageSquare, label: "FAQ" },
  ]

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-auto transition-all duration-300 bg-transparent border-none font-heading"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className={`flex items-center gap-2.5 group pointer-events-auto transition-opacity duration-200 ${
            activeSection === "home" ? "text-white" : "text-white/80 hover:text-white"
          }`}
        >
          <span className="inline-block font-black tracking-widest text-sm uppercase select-none font-heading animate-glitch-text" style={{ animationDelay: "0.75s" }}>
            TEAM<span> ABRAXAS</span>
          </span>
        </a>

        {/* Desktop Stellar Menu Links */}
        <div className="hidden md:flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
          {links.map(({ href, id, icon: Icon, label }, index) => {
            const isActive = activeSection === id
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className={`pointer-events-auto flex items-center gap-1.5 px-4 py-2 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "text-white bg-white/5 border-white/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border-transparent hover:border-white/10"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 transition-colors ${isActive ? "text-starlight-blue" : "text-gray-400 group-hover:text-starlight-blue"}`} />
                <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: `${index * 1.5}s` }}>
                  {label}
                </span>
              </a>
            )
          })}
          <a
            href="#register"
            className="pointer-events-auto flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
          >
            <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: "1.5s" }}>
              Register
            </span>
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
