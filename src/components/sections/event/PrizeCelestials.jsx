import { useId, useRef } from "react"
import { motion, useAnimationFrame, useReducedMotion } from "motion/react"

/**
 * Smoothly drives continuous 360deg rotation with spring-like velocity acceleration
 * when hovered/active, avoiding phase jumps on speed changes.
 */
export function CelestialRotator({
  baseSpeed = 20,
  boosted = false,
  boostMultiplier = 3.6,
  scaleOnBoost = 1.15,
  magneticX = 0,
  magneticY = 0,
  className = "",
  children,
}) {
  const spinRef = useRef(null)
  const angleRef = useRef(0)
  const speedRef = useRef(baseSpeed)
  const shouldReduceMotion = useReducedMotion()

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || !spinRef.current) return
    const targetSpeed = boosted ? baseSpeed * boostMultiplier : baseSpeed
    const dt = Math.min(delta, 50) / 1000
    speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 6)
    angleRef.current = (angleRef.current + speedRef.current * dt) % 360
    spinRef.current.style.transform = `rotate(${angleRef.current.toFixed(2)}deg)`
  })

  return (
    <motion.div
      animate={{
        scale: boosted ? scaleOnBoost : 1,
      }}
      style={{
        x: magneticX,
        y: magneticY,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.8 }}
      className={`relative flex items-center justify-center will-change-transform ${className}`}
    >
      <div ref={spinRef} className="flex items-center justify-center will-change-transform">
        {children}
      </div>
    </motion.div>
  )
}

/**
 * 1st Place — Dual-axis 3D-style Quantum Atom / Celestial Core.
 */
export function QuantumCoreCelestial({ active = false }) {
  const uid = useId().replace(/:/g, "")
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32" style={{ perspective: "600px" }}>
      {/* Radial core aura */}
      <motion.div
        animate={{
          opacity: active ? 0.95 : 0.6,
          scale: active ? 1.25 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-full blur-xl"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(251,191,36,0.22) 45%, rgba(167,139,250,0.12) 70%, transparent 100%)",
        }}
      />

      {/* Secondary tilted 3D orbital ring */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { rotateX: [68, 68], rotateY: [-28, -28], rotateZ: [0, 360] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: active ? 4.5 : 9, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute h-24 w-24 rounded-full border border-amber-300/45 shadow-[0_0_14px_rgba(251,191,36,0.25)] sm:h-28 sm:w-28"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_10px_#fcd34d]" />
      </motion.div>

      {/* Primary tilted 3D orbital ring */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { rotateX: [62, 62], rotateY: [34, 34], rotateZ: [360, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: active ? 3.8 : 7.5, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute h-24 w-24 rounded-full border border-cyan-300/55 shadow-[0_0_16px_rgba(56,189,248,0.3)] sm:h-28 sm:w-28"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#38bdf8]" />
      </motion.div>

      {/* Equatorial Quantum SVG Core */}
      <svg viewBox="0 0 120 120" className="relative h-24 w-24 overflow-visible sm:h-28 sm:w-28" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-core`} cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#bae6fd" />
            <stop offset="62%" stopColor="#38bdf8" />
            <stop offset="88%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>
          <linearGradient id={`${uid}-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <ellipse
          cx="60"
          cy="60"
          rx="52"
          ry="18"
          transform="rotate(-14 60 60)"
          fill="none"
          stroke={`url(#${uid}-ring)`}
          strokeWidth="1.4"
          strokeDasharray="4 4"
          opacity={active ? 0.95 : 0.65}
        />
        <circle cx="60" cy="60" r="21" fill={`url(#${uid}-core)`} />
        <circle cx="60" cy="60" r="24" fill="none" stroke="#bae6fd" strokeOpacity={active ? 0.55 : 0.25} strokeWidth="0.9" />
        {/* Orbiting quantum particles */}
        <circle cx="12" cy="70" r="2.6" fill="#38bdf8" />
        <circle cx="107" cy="49" r="2.3" fill="#fde68a" />
      </svg>
    </div>
  )
}

/**
 * 2nd Place — Translucent Ringed Exoplanet.
 */
export function ExoplanetCelestial({ active = false }) {
  const uid = useId().replace(/:/g, "")

  return (
    <div className="relative flex h-22 w-22 items-center justify-center sm:h-24 sm:w-24">
      <motion.div
        animate={{ opacity: active ? 0.85 : 0.45, scale: active ? 1.2 : 1 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-1 rounded-full blur-lg"
        style={{
          background: "radial-gradient(circle, rgba(125,211,252,0.4) 0%, rgba(167,139,250,0.2) 60%, transparent 100%)",
        }}
      />
      <svg viewBox="0 0 100 100" className="relative h-20 w-20 overflow-visible sm:h-24 sm:w-24" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-sphere`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#7dd3fc" stopOpacity="0.72" />
            <stop offset="75%" stopColor="#6366f1" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.85" />
          </radialGradient>
          <linearGradient id={`${uid}-exo-ring`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Back arc of ring */}
        <path
          d="M 10 50 A 40 12 -18 0 1 90 50"
          fill="none"
          stroke={`url(#${uid}-exo-ring)`}
          strokeWidth="2.2"
          opacity="0.45"
        />
        {/* Translucent sphere */}
        <circle cx="50" cy="50" r="22" fill={`url(#${uid}-sphere)`} stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M 32 45 Q 50 38 68 46" fill="none" stroke="#e0f2fe" strokeOpacity="0.25" strokeWidth="1.2" />
        <path d="M 34 56 Q 50 51 66 57" fill="none" stroke="#c4b5fd" strokeOpacity="0.22" strokeWidth="1" />
        {/* Front arc of ring */}
        <path
          d="M 10 50 A 40 12 -18 0 0 90 50"
          fill="none"
          stroke={`url(#${uid}-exo-ring)`}
          strokeWidth="2.4"
          opacity={active ? 1 : 0.8}
        />
        <circle cx="84" cy="36" r="2.5" fill="#e0f2fe" />
      </svg>
    </div>
  )
}

/**
 * 3rd Place — Bronze / Amber-tinted Ringed Planetoid.
 */
export function BronzePlanetoidCelestial({ active = false }) {
  const uid = useId().replace(/:/g, "")

  return (
    <div className="relative flex h-20 w-20 items-center justify-center sm:h-22 sm:w-22">
      <motion.div
        animate={{ opacity: active ? 0.85 : 0.42, scale: active ? 1.2 : 1 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-1 rounded-full blur-lg"
        style={{
          background: "radial-gradient(circle, rgba(245,158,11,0.38) 0%, rgba(180,83,9,0.2) 60%, transparent 100%)",
        }}
      />
      <svg viewBox="0 0 100 100" className="relative h-20 w-20 overflow-visible sm:h-22 sm:w-22" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-bronze`} cx="34%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="38%" stopColor="#f59e0b" />
            <stop offset="76%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#271206" />
          </radialGradient>
          <linearGradient id={`${uid}-amber-ring`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#fde68a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d="M 12 50 A 38 11 16 0 1 88 50" fill="none" stroke={`url(#${uid}-amber-ring)`} strokeWidth="1.8" opacity="0.4" />
        <circle cx="50" cy="50" r="19" fill={`url(#${uid}-bronze)`} stroke="#fcd34d" strokeOpacity="0.4" strokeWidth="0.9" />
        <circle cx="43" cy="44" r="3.2" fill="#78350f" opacity="0.35" />
        <circle cx="57" cy="55" r="2.1" fill="#78350f" opacity="0.3" />
        <path
          d="M 12 50 A 38 11 16 0 0 88 50"
          fill="none"
          stroke={`url(#${uid}-amber-ring)`}
          strokeWidth="2.2"
          opacity={active ? 1 : 0.78}
        />
        <circle cx="17" cy="39" r="2" fill="#fde68a" />
      </svg>
    </div>
  )
}

/**
 * Distinct custom SVG celestial body for each waveform category row (02 - 08).
 */
export function MiniPlanetIcon({ type, active = false }) {
  const uid = useId().replace(/:/g, "")
  const ringOpacity = active ? 0.95 : 0.6

  switch (type) {
    case "quantum":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-q`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#312e81" />
            </radialGradient>
          </defs>
          <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(30 24 24)" fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity={ringOpacity} />
          <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(-30 24 24)" fill="none" stroke="#a78bfa" strokeWidth="1.2" opacity={ringOpacity} />
          <circle cx="24" cy="24" r="6.5" fill={`url(#${uid}-q)`} />
          <circle cx="40" cy="32" r="1.8" fill="#7dd3fc" />
          <circle cx="8" cy="16" r="1.6" fill="#c4b5fd" />
        </svg>
      )

    case "cosmos":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-c`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e9d5ff" />
              <stop offset="45%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
          </defs>
          <path d="M 5 24 A 19 6 -22 0 1 43 24" fill="none" stroke="#c4b5fd" strokeWidth="1.4" opacity="0.35" />
          <circle cx="24" cy="24" r="10.5" fill={`url(#${uid}-c)`} />
          <path d="M 5 24 A 19 6 -22 0 0 43 24" fill="none" stroke="#a78bfa" strokeWidth="1.8" opacity={ringOpacity} />
          <circle cx="38" cy="14" r="1.7" fill="#38bdf8" />
        </svg>
      )

    case "energy":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-e`} cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="45%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#042f2e" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="16" fill="none" stroke="#2dd4bf" strokeOpacity={active ? 0.5 : 0.2} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="24" cy="24" r="11" fill={`url(#${uid}-e)`} stroke="#5eead4" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M 15 21 Q 24 17 33 22" fill="none" stroke="#ccfbf1" strokeOpacity="0.5" strokeWidth="1.1" />
          <path d="M 16 28 Q 24 31 32 26" fill="none" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.1" />
          <circle cx="38" cy="18" r="1.8" fill="#5eead4" />
        </svg>
      )

    case "physics":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-p`} cx="38%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#172554" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="18" fill="none" stroke="#60a5fa" strokeWidth="1.1" opacity={ringOpacity} />
          <ellipse cx="24" cy="24" rx="18" ry="8" transform="rotate(48 24 24)" fill="none" stroke="#f59e0b" strokeWidth="1.2" opacity={ringOpacity} />
          <ellipse cx="24" cy="24" rx="18" ry="8" transform="rotate(-48 24 24)" fill="none" stroke="#38bdf8" strokeWidth="1.1" opacity={ringOpacity} />
          <circle cx="24" cy="24" r="5.5" fill={`url(#${uid}-p)`} />
        </svg>
      )

    case "beginner":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-b1`} cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="60%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
            <radialGradient id={`${uid}-b2`} cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="60%" stopColor="#c4b5fd" />
              <stop offset="100%" stopColor="#312e81" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="15" fill="none" stroke="#7dd3fc" strokeOpacity={active ? 0.55 : 0.22} strokeDasharray="2.5 3.5" strokeWidth="1" />
          <circle cx="16" cy="20" r="6.8" fill={`url(#${uid}-b1)`} />
          <circle cx="32" cy="29" r="5" fill={`url(#${uid}-b2)`} />
          <circle cx="24" cy="24" r="1.3" fill="#ffffff" opacity="0.7" />
        </svg>
      )

    case "all-girls":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-ag`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="38%" stopColor="#f472b6" />
              <stop offset="80%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="16" fill="none" stroke="#f472b6" strokeOpacity={active ? 0.65 : 0.28} strokeWidth="1.1" />
          <path d="M 24 6 L 26.8 21.2 L 42 24 L 26.8 26.8 L 24 42 L 21.2 26.8 L 6 24 L 21.2 21.2 Z" fill="#f9a8d4" opacity={active ? 0.9 : 0.65} />
          <circle cx="24" cy="24" r="7.5" fill={`url(#${uid}-ag)`} />
        </svg>
      )

    case "postgraduate":
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10 overflow-visible sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-pg`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="42%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#4338ca" />
            </radialGradient>
          </defs>
          {/* Relativistic polar jets */}
          <line x1="10" y1="38" x2="38" y2="10" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" opacity={active ? 0.9 : 0.5} />
          <ellipse cx="24" cy="24" rx="16" ry="5.5" transform="rotate(45 24 24)" fill="none" stroke="#818cf8" strokeWidth="1.5" opacity={ringOpacity} />
          <circle cx="24" cy="24" r="7" fill={`url(#${uid}-pg)`} />
          <circle cx="38" cy="10" r="1.8" fill="#bae6fd" />
          <circle cx="10" cy="38" r="1.8" fill="#bae6fd" />
        </svg>
      )
  }
}
