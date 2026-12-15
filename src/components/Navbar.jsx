import { useState, useEffect, useRef, useCallback } from "react"
import { Sparkles, Orbit, Users, Calendar, Award, Mail, Menu, X } from "lucide-react"
import { motion } from "framer-motion"

function getSectionScrollTarget(id) {
  if (id === "home") return 0
  const section = document.getElementById(id)
  if (!section) return null
  return Math.max(0, section.getBoundingClientRect().top + window.scrollY - 80)
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const scrollFrameRef = useRef(0)
  const mobileMenuButtonRef = useRef(null)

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
      const sections = ["mission", "tracks", "eligibility", "timeline", "sponsors", "prizes", "contact"]
      const current = sections
        .filter(id => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .pop()
      setActiveSection(current ?? "home")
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

  useEffect(() => {
    if (!mobileMenuOpen) return

    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        mobileMenuButtonRef.current?.focus()
      }
    }

    const closeOnDesktopResize = () => {
      if (window.innerWidth >= 1280) setMobileMenuOpen(false)
    }

    window.addEventListener("keydown", closeOnEscape)
    window.addEventListener("resize", closeOnDesktopResize)
    return () => {
      window.removeEventListener("keydown", closeOnEscape)
      window.removeEventListener("resize", closeOnDesktopResize)
    }
  }, [mobileMenuOpen])

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const target = getSectionScrollTarget(href.slice(1))
      if (target !== null) scrollToY(target)
    }
  }

  const links = [
    { href: "#mission", id: "mission", icon: Sparkles, label: "Mission" },
    { href: "#tracks", id: "tracks", icon: Orbit, label: "Tracks" },
    { href: "#eligibility", id: "eligibility", icon: Users, label: "Eligibility" },
    { href: "#timeline", id: "timeline", icon: Calendar, label: "Timeline" },
    { href: "#sponsors", id: "sponsors", icon: Award, label: "Sponsors" },
    { href: "#prizes", id: "prizes", icon: Award, label: "Prizes" },
    { href: "#contact", id: "contact", icon: Mail, label: "Contact" },
  ]

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-auto transition-all duration-300 bg-transparent border-none font-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className={`flex items-center gap-2.5 group pointer-events-auto transition-opacity duration-200 ${
            activeSection === "home" ? "text-white" : "text-white/80 hover:text-white"
          }`}
        >
          <span className="inline-block font-black tracking-widest text-xs sm:text-sm uppercase select-none font-heading animate-glitch-text" style={{ animationDelay: "0.75s" }}>
            TEAM<span> ABRAXAS</span>
          </span>
        </a>

        {/* Desktop Stellar Menu Links */}
        <div className="hidden xl:flex items-center gap-2 text-xs tracking-wider uppercase font-semibold">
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
            href="#timeline"
            onClick={(e) => handleNavClick(e, "#timeline")}
            className="pointer-events-auto flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
          >
            <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: "1.5s" }}>
              Key dates
            </span>
          </a>
        </div>

        <button
          ref={mobileMenuButtonRef}
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-starlight-blue/50 hover:text-starlight-blue xl:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen(open => !open)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute left-4 right-4 top-full mt-2 rounded-xl border border-white/10 bg-space-black/95 p-3 shadow-xl backdrop-blur-md xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map(({ href, id, icon: Icon, label }) => {
              const isActive = activeSection === id
              return (
                <a
                  key={id}
                  href={href}
                  onClick={event => {
                    handleNavClick(event, href)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-starlight-blue" : "text-white/50"}`} />
                  {label}
                </a>
              )
            })}
            <a
              href="#timeline"
              onClick={event => {
                handleNavClick(event, "#timeline")
                setMobileMenuOpen(false)
              }}
              className="mt-1 flex min-h-11 items-center justify-center rounded-lg border border-starlight-blue/40 px-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-starlight-blue hover:text-space-black"
            >
              Key dates
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
