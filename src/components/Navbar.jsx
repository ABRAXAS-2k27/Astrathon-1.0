import { useState, useEffect, useRef, useCallback } from "react"
import { Sparkles, Orbit, Users, Calendar, Award, Mail, Menu, X, ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { Link, useLocation, useNavigate } from "react-router"

function getSectionScrollTarget(id) {
  if (id === "home") return 0
  if (id === "about") {
    const ascent = document.querySelector(".oa")
    if (!ascent) return null
    return Math.max(0, ascent.getBoundingClientRect().top + window.scrollY + ascent.offsetHeight - window.innerHeight)
  }
  const section = document.getElementById(id)
  if (!section) return null
  return Math.max(0, section.getBoundingClientRect().top + window.scrollY - 80)
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState("home")
  const [isInUniverse, setIsInUniverse] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const scrollFrameRef = useRef(0)
  const mobileMenuButtonRef = useRef(null)
  const initialHashHandledRef = useRef(false)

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
    if (initialHashHandledRef.current) return
    initialHashHandledRef.current = true

    const sectionId = location.hash.slice(1)
    if (!sectionId || sectionId === "home") return

    const target = getSectionScrollTarget(sectionId)
    if (target === null) return
    if (sectionId === "about") {
      const timeout = window.setTimeout(() => {
        const aboutTarget = getSectionScrollTarget(sectionId)
        if (aboutTarget !== null) window.scrollTo({ top: aboutTarget, behavior: "instant" })
      }, 100)
      return () => window.clearTimeout(timeout)
    }
    window.scrollTo({ top: target, behavior: "auto" })
  }, [location.hash])

  useEffect(() => {
    const handleScroll = () => {
      let transitionProgress = 0
      const transition = document.getElementById("comet-transition")
      if (transition) {
        const rect = transition.getBoundingClientRect()
        const scrollable = Math.max(1, transition.offsetHeight - window.innerHeight)
        transitionProgress = Math.min(1, Math.max(0, -rect.top / scrollable))
        setIsInUniverse(transitionProgress > 0.04)
      } else {
        setIsInUniverse(window.scrollY > window.innerHeight * 0.9)
      }

      const sections = ["about", "eligibility", "timeline", "tracks", "prizes", "sponsors", "contact"]
      const current = sections
        .filter(id => {
          const section = document.getElementById(id)
          const threshold = id === "about" ? window.innerHeight * 0.75 : window.innerHeight * 0.4
          return section?.getBoundingClientRect().top <= threshold
        })
        .pop()
      const activeSectionId = current ?? "home"
      const urlSectionId = current ?? (transitionProgress >= 0.72 ? "about" : "home")

      setActiveSection(activeSectionId)

      const hash = `#${urlSectionId}`
      if (window.location.hash !== hash) {
        navigate({
          pathname: location.pathname,
          search: location.search,
          hash,
        }, { replace: true })
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll)
    window.addEventListener("wheel", cancelProgrammaticScroll, { passive: true })
    window.addEventListener("touchstart", cancelProgrammaticScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      window.removeEventListener("wheel", cancelProgrammaticScroll)
      window.removeEventListener("touchstart", cancelProgrammaticScroll)
      cancelProgrammaticScroll()
    }
  }, [cancelProgrammaticScroll, location.pathname, location.search, navigate])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        mobileMenuButtonRef.current?.focus()
      }
    }

    const closeOnDesktopResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false)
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
    { href: "#about", id: "about", icon: Sparkles, label: "Mission" },
    { href: "#eligibility", id: "eligibility", icon: Users, label: "Eligibility" },
    { href: "#timeline", id: "timeline", icon: Calendar, label: "Timeline" },
    { href: "#tracks", id: "tracks", icon: Orbit, label: "Tracks" },
    { href: "#prizes", id: "prizes", icon: Award, label: "Prizes" },
    { href: "#sponsors", id: "sponsors", icon: Award, label: "Sponsors" },
    { href: "#contact", id: "contact", icon: Mail, label: "Organisers" },
  ]

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`pointer-events-auto fixed inset-x-0 top-0 z-50 font-heading transition-all duration-500 ${isInUniverse ? "pt-3" : "pt-0"}`}
    >
      <div className={`navbar-shell flex items-center justify-between ${isInUniverse ? "is-condensed mx-3 h-12 max-w-6xl rounded-full px-3 sm:mx-6 sm:px-5 lg:mx-auto" : "mx-auto h-16 max-w-7xl px-4 sm:px-6"}`}>
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className={`flex items-center gap-2.5 group pointer-events-auto transition-opacity duration-200 ${
            activeSection === "home" ? "text-white" : "text-white/80 hover:text-white"
          }`}
        >
          <span className={`inline-block select-none font-heading font-black uppercase tracking-widest transition-all duration-500 ${isInUniverse ? "text-[0.62rem] sm:text-xs" : "text-xs sm:text-sm"}`} style={{ animationDelay: "0.75s" }}>
            TEAM<span> ABRAXAS</span>
          </span>
        </a>

        {/* Desktop Stellar Menu Links */}
        <div className="hidden items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-wider lg:flex xl:gap-1.5 xl:text-xs">
          {links.map(({ href, id, icon: Icon, label }, index) => {
            const isActive = activeSection === id
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                aria-current={isActive ? "location" : undefined}
                className={`pointer-events-auto flex items-center gap-1.5 rounded-xl border px-2.5 py-2 transition-all duration-300 xl:px-3 ${
                  isActive
                    ? "text-white bg-white/5 border-white/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border-transparent hover:border-white/10"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 transition-colors ${isActive ? "text-starlight-blue" : "text-gray-400 group-hover:text-starlight-blue"}`} />
                <span className="inline-block font-heading animate-glitch-text" style={{ animationDelay: `${index * 1.5}s` }}>
                  {label}
                </span>
              </a>
            )
          })}
        </div>

        <Link
          to="/register"
          className="hidden items-center gap-1.5 rounded-xl border border-starlight-blue/60 bg-starlight-blue/15 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-starlight-blue hover:text-space-black lg:inline-flex xl:px-4 xl:text-xs"
        >
          Register <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <button
          ref={mobileMenuButtonRef}
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-starlight-blue/50 hover:text-starlight-blue lg:hidden"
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
          className="absolute left-4 right-4 top-full mt-2 max-h-[calc(100svh-5rem)] overflow-y-auto rounded-xl border border-white/10 bg-space-black/95 p-3 shadow-xl backdrop-blur-md lg:hidden"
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
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-starlight-blue/60 bg-starlight-blue/15 px-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-starlight-blue hover:text-space-black"
            >
              Register <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
