import { useEffect, useId, useRef, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import {
  championPrizes,
  contactSection,
  prizeSection,
  wavePrizeCategories,
} from "@/data/event"
import {
  BronzePlanetoidCelestial,
  CelestialRotator,
  ExoplanetCelestial,
  MiniPlanetIcon,
  QuantumCoreCelestial,
} from "./PrizeCelestials"

function IndianCountUp({ to = 250000 }) {
  const ref = useRef(null)
  const textRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView || !textRef.current) return undefined
    if (shouldReduceMotion) {
      textRef.current.textContent = `₹${to.toLocaleString("en-IN")}+`
      return undefined
    }

    const controls = animate(0, to, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: latest => {
        if (textRef.current) {
          textRef.current.textContent = `₹${Math.round(latest).toLocaleString("en-IN")}+`
        }
      },
    })

    return () => controls.stop()
  }, [isInView, shouldReduceMotion, to])

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span ref={textRef}>
        {shouldReduceMotion ? `₹${to.toLocaleString("en-IN")}+` : "₹0+"}
      </span>
    </span>
  )
}

function HeroOrbitalRings() {
  const uid = useId().replace(/:/g, "")
  const shouldReduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 540 520"
      className="pointer-events-none absolute -left-16 -top-12 h-[120%] w-[135%] overflow-visible opacity-85"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-orbit-a`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${uid}-orbit-b`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.22" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Tilted elliptical orbit 1 (~ -17deg) */}
      <g transform="rotate(-17 260 255)">
        <path
          id={`${uid}-path-1`}
          d="M 28,255 A 232,96 0 1,1 492,255 A 232,96 0 1,1 28,255"
          fill="none"
          stroke={`url(#${uid}-orbit-a)`}
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        {!shouldReduceMotion && (
          <circle r="2.8" fill="#7dd3fc" filter={`url(#${uid}-glow)`}>
            <animateMotion dur="22s" repeatCount="indefinite">
              <mpath href={`#${uid}-path-1`} />
            </animateMotion>
          </circle>
        )}
      </g>

      {/* Tilted elliptical orbit 2 (~ +16deg) */}
      <g transform="rotate(16 265 265)">
        <path
          id={`${uid}-path-2`}
          d="M 48,265 A 218,86 0 1,0 482,265 A 218,86 0 1,0 48,265"
          fill="none"
          stroke={`url(#${uid}-orbit-b)`}
          strokeWidth="0.9"
        />
        {!shouldReduceMotion && (
          <>
            <circle r="2.4" fill="#c4b5fd" filter={`url(#${uid}-glow)`}>
              <animateMotion dur="28s" repeatCount="indefinite">
                <mpath href={`#${uid}-path-2`} />
              </animateMotion>
            </circle>
            <circle r="1.8" fill="#fcd34d" opacity="0.85">
              <animateMotion dur="28s" begin="-14s" repeatCount="indefinite">
                <mpath href={`#${uid}-path-2`} />
              </animateMotion>
            </circle>
          </>
        )}
      </g>
    </svg>
  )
}

function ChampionNode({ prize, index, parallaxX, parallaxY, activeId, setActiveId }) {
  const isCenter = prize.position === "center"
  const isHovered = activeId === prize.id
  const depth = isCenter ? 14 : index === 0 ? 9 : 11
  const x = useTransform(parallaxX, v => v * depth)
  const y = useTransform(parallaxY, v => v * (depth * 0.7))

  const renderCelestial = () => {
    if (prize.celestial === "quantum-core") return <QuantumCoreCelestial active={isHovered} />
    if (prize.celestial === "exoplanet") return <ExoplanetCelestial active={isHovered} />
    return <BronzePlanetoidCelestial active={isHovered} />
  }

  return (
    <motion.div
      style={{ x, y }}
      className={`relative flex flex-col items-center text-center ${
        isCenter
          ? "order-1 sm:order-2 sm:-translate-y-7 z-20"
          : prize.position === "left"
            ? "order-2 sm:order-1 sm:translate-y-4 z-10"
            : "order-3 sm:order-3 sm:translate-y-5 z-10"
      }`}
    >
      <button
        type="button"
        onMouseEnter={() => setActiveId(prize.id)}
        onMouseLeave={() => setActiveId(current => (current === prize.id ? null : current))}
        onFocus={() => setActiveId(prize.id)}
        onBlur={() => setActiveId(current => (current === prize.id ? null : current))}
        onClick={() => setActiveId(current => (current === prize.id ? null : prize.id))}
        className="group relative flex flex-col items-center focus:outline-none"
        aria-label={`${prize.rank} — ${prize.amount}. ${prize.perks}`}
      >
        <CelestialRotator
          baseSpeed={prize.baseSpeed}
          boosted={isHovered}
          boostMultiplier={3.8}
          scaleOnBoost={1.15}
        >
          {renderCelestial()}
        </CelestialRotator>

        {/* Floating dark glass pill */}
        <motion.div
          animate={{
            borderColor: isHovered
              ? isCenter
                ? "rgba(253,224,71,0.55)"
                : "rgba(56,189,248,0.5)"
              : isCenter
                ? "rgba(56,189,248,0.35)"
                : "rgba(255,255,255,0.14)",
            boxShadow: isHovered
              ? isCenter
                ? "0 0 28px rgba(56,189,248,0.28), 0 0 18px rgba(251,191,36,0.22)"
                : "0 0 22px rgba(56,189,248,0.2)"
              : isCenter
                ? "0 0 22px rgba(56,189,248,0.16), 0 0 14px rgba(251,191,36,0.1)"
                : "0 6px 20px rgba(0,0,0,0.3)",
          }}
          transition={{ duration: 0.28 }}
          className="mt-2 inline-flex items-center gap-2 rounded-full border bg-[#050712]/70 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="font-body text-[0.68rem] font-medium tracking-[0.12em] text-white/90 sm:text-xs">
            {prize.rank} <span className="text-white/35">—</span>{" "}
            <span className={isCenter ? "text-amber-200" : "text-cyan-200"}>{prize.amount}</span>
          </span>
        </motion.div>

        {/* Floating Perks Tooltip / Sub-caption */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="pointer-events-none absolute -bottom-11 left-1/2 z-30 w-max max-w-[15rem] -translate-x-1/2 rounded-full border border-cyan-400/30 bg-[#050816]/90 px-3.5 py-1.5 text-center font-body text-[0.62rem] tracking-[0.06em] text-cyan-100/90 shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              {prize.perks}
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  )
}

function ChampionsOrbitalArc() {
  const uid = useId().replace(/:/g, "")
  const shouldReduceMotion = useReducedMotion()
  const [hoveredId, setHoveredId] = useState(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 18 })
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 18 })
  const arcRotateX = useTransform(parallaxY, v => -v * 4)
  const arcRotateY = useTransform(parallaxX, v => v * 4)

  const handlePointerMove = event => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2
    const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2
    rawX.set(nx)
    rawY.set(ny)
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
    setHoveredId(null)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative pb-6"
      style={{ perspective: "900px" }}
    >
      {/* Top Tier Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-xs tracking-[0.22em] text-[#38bdf8]">
          01 // OVERALL CHAMPIONS
        </span>
        <span className="font-body text-[0.65rem] uppercase tracking-[0.18em] text-white/40">
          Hover or tap node for perks
        </span>
      </div>

      {/* Curved SVG Trajectory Arc behind the 3 celestial bodies */}
      <motion.div
        style={shouldReduceMotion ? undefined : { rotateX: arcRotateX, rotateY: arcRotateY }}
        className="relative pt-4 sm:pt-8"
      >
        <svg
          viewBox="0 0 640 190"
          className="pointer-events-none absolute inset-x-0 top-2 hidden h-48 w-full overflow-visible sm:block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-arc-grad`} x1="0%" y1="100%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
              <stop offset="25%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#fde68a" stopOpacity="0.65" />
              <stop offset="75%" stopColor="#a78bfa" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.08" />
            </linearGradient>
            <filter id={`${uid}-arc-glow`} x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer faint orbital guide */}
          <path
            d="M 18 158 Q 320 -18 622 158"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />

          {/* Primary luminous trajectory arc */}
          <path
            id={`${uid}-arc-main`}
            d="M 32 146 Q 320 4 608 146"
            fill="none"
            stroke={`url(#${uid}-arc-grad)`}
            strokeWidth="1.4"
          />

          {/* Traveling photon along trajectory */}
          {!shouldReduceMotion && (
            <circle r="2.6" fill="#e0f2fe" filter={`url(#${uid}-arc-glow)`}>
              <animateMotion dur="7s" repeatCount="indefinite">
                <mpath href={`#${uid}-arc-main`} />
              </animateMotion>
            </circle>
          )}
        </svg>

        {/* Three Celestial Nodes */}
        <div className="relative z-10 grid grid-cols-1 items-center justify-items-center gap-9 sm:grid-cols-3 sm:gap-4">
          {championPrizes.map((prize, index) => (
            <ChampionNode
              key={prize.id}
              prize={prize}
              index={index}
              parallaxX={parallaxX}
              parallaxY={parallaxY}
              activeId={hoveredId}
              setActiveId={setHoveredId}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function SinusoidalWaveLine({ active, accent, secondary }) {
  const uid = useId().replace(/:/g, "")
  const shouldReduceMotion = useReducedMotion()

  // Seamless repeating 2-cycle sine path across 1200px so translateX(-600px) loops cleanly
  const wavePath =
    "M 0 12 Q 75 2 150 12 T 300 12 T 450 12 T 600 12 T 750 12 T 900 12 T 1050 12 T 1200 12"

  return (
    <div className="pointer-events-none relative h-6 w-full overflow-hidden">
      <svg
        viewBox="0 0 600 24"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-wave-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="22%" stopColor={accent} stopOpacity={active ? "0.9" : "0.45"} />
            <stop offset="52%" stopColor={secondary} stopOpacity={active ? "1" : "0.55"} />
            <stop offset="82%" stopColor={accent} stopOpacity={active ? "0.85" : "0.45"} />
            <stop offset="100%" stopColor={secondary} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Resting subtle sinusoidal filament */}
        <motion.path
          d={wavePath}
          fill="none"
          stroke={active ? `url(#${uid}-wave-grad)` : "rgba(255,255,255,0.65)"}
          strokeWidth={active ? 1.6 : 1}
          initial={false}
          animate={{
            opacity: active ? 0.95 : 0.15,
            scaleY: active ? (shouldReduceMotion ? 1.25 : [1, 1.42, 0.92, 1.28, 1]) : 0.8,
            x: active && !shouldReduceMotion ? [0, -300] : 0,
          }}
          transition={{
            opacity: { duration: 0.35 },
            scaleY: active && !shouldReduceMotion
              ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.35 },
            x: active && !shouldReduceMotion
              ? { duration: 3.4, repeat: Infinity, ease: "linear" }
              : { duration: 0.35 },
          }}
          style={{ transformOrigin: "50% 50%" }}
        />

        {/* Secondary harmonic ripple on active */}
        {active && (
          <motion.path
            d={wavePath}
            fill="none"
            stroke={`url(#${uid}-wave-grad)`}
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.25, 0.65, 0.25],
              x: shouldReduceMotion ? 0 : [-300, 0],
              scaleY: shouldReduceMotion ? 1 : [0.7, 1.2, 0.7],
            }}
            transition={{
              opacity: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 4.5, repeat: Infinity, ease: "linear" },
              scaleY: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ transformOrigin: "50% 50%" }}
          />
        )}
      </svg>
    </div>
  )
}

function WaveformPrizeRow({ item, isActive, onActivate }) {
  const shouldReduceMotion = useReducedMotion()
  const planetBoxRef = useRef(null)
  const rawMagX = useMotionValue(0)
  const rawMagY = useMotionValue(0)
  const magX = useSpring(rawMagX, { stiffness: 220, damping: 18 })
  const magY = useSpring(rawMagY, { stiffness: 220, damping: 18 })

  const handleRowPointerMove = event => {
    if (shouldReduceMotion || !planetBoxRef.current) return
    const rect = planetBoxRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = event.clientX - cx
    const dy = event.clientY - cy
    const dist = Math.hypot(dx, dy)
    const maxRadius = 220
    if (dist < maxRadius) {
      const pull = (1 - dist / maxRadius) * 10
      rawMagX.set((dx / Math.max(dist, 1)) * pull)
      rawMagY.set((dy / Math.max(dist, 1)) * pull)
    } else {
      rawMagX.set(0)
      rawMagY.set(0)
    }
  }

  const handleRowPointerLeave = () => {
    rawMagX.set(0)
    rawMagY.set(0)
  }

  return (
    <div
      onMouseEnter={() => onActivate(item.id)}
      onPointerMove={handleRowPointerMove}
      onPointerLeave={handleRowPointerLeave}
      className="relative"
    >
      {/* Top fluid sinusoidal separator */}
      <SinusoidalWaveLine active={isActive} accent={item.accent} secondary={item.secondary} />

      <div className="relative py-2">
        {/* Shared fluid aurora ribbon highlight (zero hard box edges) */}
        {isActive && (
          <motion.div
            layoutId="prizes-aurora-wave"
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="pointer-events-none absolute -inset-x-4 inset-y-0 rounded-full opacity-90 blur-xl"
            style={{
              background: `radial-gradient(ellipse 75% 90% at 38% 50%, ${item.accent}24 0%, ${item.secondary}16 48%, transparent 82%)`,
            }}
          />
        )}

        <button
          type="button"
          onClick={() => onActivate(item.id)}
          onFocus={() => onActivate(item.id)}
          aria-expanded={isActive}
          className="group relative z-10 flex w-full items-center justify-between gap-4 py-2 text-left focus:outline-none"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span
                className="font-body text-xs tracking-[0.2em] transition-colors duration-300"
                style={{ color: isActive ? item.accent : "rgba(56,189,248,0.6)" }}
              >
                {item.id} //
              </span>
              <h3
                className={`font-heading text-base font-medium leading-snug transition-colors duration-300 sm:text-lg ${
                  isActive ? "text-white" : "text-white/75 group-hover:text-white"
                }`}
              >
                {item.title}
              </h3>
            </div>

            {/* Smoothly expanding telemetry details without hard borders */}
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-2.5 pl-0 sm:pl-12">
                    <p
                      className="font-body text-[0.7rem] tracking-[0.16em] uppercase"
                      style={{ color: item.accent }}
                    >
                      {item.amount} // {item.tag} • {item.sponsorNote}
                    </p>
                    <p className="mt-1.5 max-w-xl font-body text-xs leading-6 text-white/65 sm:text-[0.8rem]">
                      {item.focus}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right-aligned interactive mini-planet */}
          <div ref={planetBoxRef} className="relative flex shrink-0 items-center justify-center pl-2">
            <motion.div
              animate={{
                opacity: isActive ? 0.75 : 0.12,
                scale: isActive ? 1.35 : 0.9,
              }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-0 rounded-full blur-md"
              style={{
                background: `radial-gradient(circle, ${item.accent}88 0%, transparent 72%)`,
              }}
            />
            <CelestialRotator
              baseSpeed={item.baseSpeed}
              boosted={isActive}
              boostMultiplier={3.2}
              scaleOnBoost={1.18}
              magneticX={magX}
              magneticY={magY}
            >
              <MiniPlanetIcon type={item.planet} active={isActive} />
            </CelestialRotator>
          </div>
        </button>
      </div>
    </div>
  )
}

export function PrizesSection() {
  const pillOrbitId = useId().replace(/:/g, "")
  const shouldReduceMotion = useReducedMotion()
  const [activeWaveId, setActiveWaveId] = useState("02")
  const [ctaHovered, setCtaHovered] = useState(false)

  const sponsorMailto = `mailto:${contactSection.emails[0]}?subject=Astrathon%202027%20Category%20Sponsorship`

  return (
    <section
      id="prizes"
      className="event-section-transition relative scroll-mt-24 overflow-x-clip px-6 py-24 sm:px-10 md:py-32"
    >
      {/* Subtle ambient deep-space nebula accent (transparent edges, preserves starfield) */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(167,139,250,0.08) 45%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
        {/* LEFT COLUMN: Hero & Orbital Prize Pool */}
        <div className="relative lg:sticky lg:top-28">
          <HeroOrbitalRings />

          <div className="relative z-10">
            {/* Monospace eyebrow */}
            <div className="flex items-center gap-3 font-body text-xs uppercase tracking-[0.22em] text-[#38bdf8]">
              <span className="h-px w-8 bg-[#38bdf8]/70" />
              <span>
                {prizeSection.number} // {prizeSection.kicker}
              </span>
            </div>

            {/* Editorial Display Heading */}
            <h2 className="mt-6 font-heading text-[clamp(2rem,4.3vw,3.7rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Celebrate every kind of{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#a78bfa] bg-clip-text text-transparent">
                breakthrough.
              </span>
            </h2>

            <p className="mt-5 max-w-md font-body text-sm leading-7 text-white/60">
              {prizeSection.intro}
            </p>

            {/* Floating Orbital Prize Pool Pill */}
            <div className="relative mt-10 inline-flex items-center justify-center">
              {/* Faint glowing orbital ring encircling the pill */}
              <svg
                viewBox="0 0 340 150"
                className="pointer-events-none absolute -inset-x-8 -inset-y-5 h-[calc(100%+2.5rem)] w-[calc(100%+4rem)] overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`${pillOrbitId}-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-7 170 75)">
                  <path
                    id={`${pillOrbitId}-path`}
                    d="M 12,75 A 158,56 0 1,1 328,75 A 158,56 0 1,1 12,75"
                    fill="none"
                    stroke={`url(#${pillOrbitId}-ring)`}
                    strokeWidth="1"
                  />
                  {!shouldReduceMotion && (
                    <circle r="2.6" fill="#38bdf8">
                      <animateMotion dur="11s" repeatCount="indefinite">
                        <mpath href={`#${pillOrbitId}-path`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              </svg>

              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="relative flex flex-col items-center rounded-full border border-white/15 bg-white/[0.03] px-10 py-5 text-center shadow-[0_0_45px_rgba(56,189,248,0.12),inset_0_0_24px_rgba(167,139,250,0.08)] backdrop-blur-md"
              >
                <span className="font-heading text-[clamp(1.75rem,3vw,2.45rem)] font-semibold tracking-tight text-white">
                  <IndianCountUp to={prizeSection.totalPool} />
                </span>
                <span className="mt-1 font-body text-[0.68rem] uppercase tracking-[0.28em] text-[#38bdf8]/85">
                  {prizeSection.totalPoolLabel}
                </span>
              </motion.div>
            </div>

            {/* Pill-shaped CTA button with expanding warm amber/cyan hover aura */}
            <div className="mt-10">
              <motion.a
                href={sponsorMailto}
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                onFocus={() => setCtaHovered(true)}
                onBlur={() => setCtaHovered(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group relative inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/[0.035] px-7 py-3.5 font-body text-xs uppercase tracking-[0.18em] text-white backdrop-blur-md transition-colors duration-300 hover:border-amber-300/45"
              >
                {/* Warm amber/cyan expanding hover aura */}
                <motion.span
                  aria-hidden="true"
                  animate={{
                    opacity: ctaHovered ? 0.85 : 0.25,
                    scale: ctaHovered ? 1.18 : 0.96,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="pointer-events-none absolute -inset-2 -z-10 rounded-full blur-xl"
                  style={{
                    background:
                      "linear-gradient(115deg, rgba(245,158,11,0.45) 0%, rgba(56,189,248,0.42) 55%, rgba(167,139,250,0.3) 100%)",
                  }}
                />
                <Sparkles className="h-3.5 w-3.5 text-amber-300 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
                <span>Sponsor a Category</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Overall Champions Orbital Arc + Waveform Track Prizes */}
        <div className="relative z-10 flex flex-col gap-12">
          <ChampionsOrbitalArc />

          {/* 02 to 08 Interactive Waveforms */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-body text-[0.68rem] uppercase tracking-[0.22em] text-white/45">
                Track & Special Waveforms
              </span>
              <span className="font-body text-[0.65rem] tracking-[0.16em] text-[#38bdf8]/75">
                02 — 08
              </span>
            </div>

            <div className="flex flex-col">
              {wavePrizeCategories.map(item => (
                <WaveformPrizeRow
                  key={item.id}
                  item={item}
                  isActive={activeWaveId === item.id}
                  onActivate={setActiveWaveId}
                />
              ))}
              {/* Closing subtle sinusoidal tail */}
              <SinusoidalWaveLine active={false} accent="#38bdf8" secondary="#a78bfa" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
