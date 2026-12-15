import { useEffect, useRef } from "react"

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function makeRandom(seed) {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function createStars(width, height) {
  const smallScreen = width < 700
  const areaTarget = Math.round((width * height) / (smallScreen ? 2100 : 1850))
  const count = Math.min(smallScreen ? 650 : 1550, Math.max(smallScreen ? 240 : 520, areaTarget))
  const random = makeRandom(0xA57A7A)

  return Array.from({ length: count }, () => {
    const depthRoll = random()
    const depth = depthRoll < 0.7 ? 0 : depthRoll < 0.95 ? 1 : 2
    const radius = depth === 0
      ? 0.25 + random() * 0.55
      : depth === 1
        ? 0.45 + random() * 0.75
        : 0.8 + random() * 1.0
    const shade = depth === 0
      ? Math.round(160 + random() * 65)
      : depth === 1
        ? Math.round(190 + random() * 55)
        : Math.round(218 + random() * 37)

    return {
      x: random() * width,
      y: random() * height,
      depth,
      radius,
      shade,
      alpha: depth === 0 ? 0.24 + random() * 0.34 : depth === 1 ? 0.38 + random() * 0.38 : 0.56 + random() * 0.38,
      phase: random() * Math.PI * 2,
      phaseRate: 0.3 + random() * 1.7,
      layerSpeed: depth === 0 ? 0.46 : depth === 1 ? 0.82 : 1.2,
      streakScale: 0.45 + random() * 1.05,
      angle: (random() - 0.5) * 0.09,
    }
  })
}

function createComets() {
  const random = makeRandom(0xC04E7)
  return Array.from({ length: 6 }, (_, index) => ({
    start: 0.10 + index * 0.08 + random() * 0.02,
    duration: 0.105 + random() * 0.055,
    x: 0.12 + random() * 0.76,
    drift: (random() - 0.5) * 0.15,
    size: 1.2 + random() * 1.6,
    tail: 100 + random() * 140,
    alpha: 0.55 + random() * 0.3,
  }))
}

function createPlanetTexture() {
  const size = 512
  const tex = document.createElement("canvas")
  tex.width = size
  tex.height = size
  const tctx = tex.getContext("2d")
  const img = tctx.createImageData(size, size)
  const data = img.data
  const random = makeRandom(0x91A7E7)

  for (let y = 0; y < size; y++) {
    const ny = y / size
    const band =
      Math.sin(ny * Math.PI * 14) * 0.45 +
      Math.sin(ny * Math.PI * 31 + 1.3) * 0.3 +
      Math.cos(ny * Math.PI * 7 - 0.5) * 0.25

    for (let x = 0; x < size; x++) {
      const nx = x / size
      const idx = (y * size + x) * 4
      const grain = (random() - 0.5) * 24
      const swirl = Math.sin((nx * 6 + ny * 3 + band * 0.35) * Math.PI * 2) * 10
      const base = 16 + band * 9 + swirl + grain

      data[idx] = clamp(Math.round(base * 0.72), 4, 48)
      data[idx + 1] = clamp(Math.round(base * 0.95), 7, 68)
      data[idx + 2] = clamp(Math.round(base * 1.32), 12, 96)
      data[idx + 3] = 255
    }
  }

  tctx.putImageData(img, 0, 0)
  return tex
}

function drawCelestialBody(ctx, texture, width, height, progress) {
  const arrival = smoothstep(0.48, 0.90, progress)
  if (arrival <= 0.001) {
    return { centerX: width * 0.5, centerY: height * 2, radius: 0, visible: false }
  }

  const radius = width < 700 ? Math.max(width * 0.85, height * 0.55) : width * 0.84
  const centerX = width * 0.5
  const startCenterY = height + 40 + radius
  const targetCenterY = height * 0.68 + radius
  const centerY = startCenterY + (targetCenterY - startCenterY) * arrival
  const opacity = smoothstep(0.48, 0.66, progress)

  ctx.save()

  // 1. Wide, subtle atmospheric bloom above the top limb
  const outerGlow = ctx.createRadialGradient(
    centerX, centerY, radius * 0.985,
    centerX, centerY, radius * 1.12
  )
  outerGlow.addColorStop(0, `rgba(145, 200, 245, ${0.22 * opacity})`)
  outerGlow.addColorStop(0.35, `rgba(55, 110, 175, ${0.09 * opacity})`)
  outerGlow.addColorStop(1, "rgba(3, 3, 8, 0)")

  ctx.fillStyle = outerGlow
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius * 1.12, Math.PI * 1.15, Math.PI * 1.85)
  ctx.lineTo(centerX, centerY)
  ctx.closePath()
  ctx.fill()

  // 2. Clipped planet disc with procedural texture + dark-side terminator
  ctx.save()
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.clip()

  ctx.globalAlpha = opacity * 0.85
  ctx.drawImage(texture, centerX - radius, centerY - radius * 1.02, radius * 2, radius * 2)
  ctx.globalAlpha = 1

  // Terminator shadow blending seamlessly into #030308
  const terminator = ctx.createLinearGradient(
    centerX, centerY - radius,
    centerX, centerY - radius + height * 0.36
  )
  terminator.addColorStop(0, "rgba(18, 34, 56, 0.18)")
  terminator.addColorStop(0.22, "rgba(6, 12, 22, 0.72)")
  terminator.addColorStop(0.6, "rgba(3, 3, 8, 0.96)")
  terminator.addColorStop(1, "#030308")

  ctx.fillStyle = terminator
  ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2)
  ctx.restore()

  // 3. Thin, tight bluish-white atmospheric limb glow along the top sunlit edge
  ctx.save()
  ctx.globalCompositeOperation = "lighter"
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, Math.PI * 1.24, Math.PI * 1.76)
  ctx.strokeStyle = `rgba(170, 215, 255, ${0.42 * opacity})`
  ctx.lineWidth = 2.4
  ctx.shadowColor = "rgba(130, 195, 255, 0.75)"
  ctx.shadowBlur = 14
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, Math.PI * 1.3, Math.PI * 1.7)
  ctx.strokeStyle = `rgba(235, 247, 255, ${0.72 * opacity})`
  ctx.lineWidth = 0.9
  ctx.shadowBlur = 5
  ctx.stroke()
  ctx.restore()

  ctx.restore()

  return { centerX, centerY, radius, visible: true }
}

function drawHorizonSweep(ctx, horizon, progress, intensity) {
  if (!horizon?.visible || intensity <= 0.015) return

  const travel = clamp((progress - 0.38) / 0.25)
  const angle = Math.PI * (1.28 + travel * 0.44)
  const start = angle - 0.11
  const end = angle + 0.11

  ctx.save()
  ctx.lineCap = "round"
  ctx.globalAlpha = intensity * 0.34
  ctx.beginPath()
  ctx.arc(horizon.centerX, horizon.centerY, horizon.radius, start, end)
  ctx.strokeStyle = "rgba(173, 207, 234, 0.55)"
  ctx.lineWidth = 5
  ctx.shadowColor = "rgba(150, 193, 224, 0.36)"
  ctx.shadowBlur = 12
  ctx.stroke()

  ctx.globalAlpha = intensity * 0.62
  ctx.beginPath()
  ctx.arc(horizon.centerX, horizon.centerY, horizon.radius, start, end)
  ctx.strokeStyle = "rgba(224, 239, 251, 0.82)"
  ctx.lineWidth = 1.1
  ctx.shadowBlur = 5
  ctx.stroke()
  ctx.restore()
}

function drawStar(ctx, star, progress, travel, streakIntensity, peak, width, height, horizon, parallaxX, parallaxY) {
  const depthOffset = star.depth === 0 ? 6 : star.depth === 1 ? 14 : 26
  const y = ((star.y + travel * star.layerSpeed + parallaxY * depthOffset) % height + height) % height
  const xWobble = Math.sin(star.phase + progress * star.phaseRate) * (1.5 + peak * 5) * star.angle * 8
  const x = ((star.x + xWobble + parallaxX * depthOffset) % width + width) % width
  const insideDisc = horizon?.visible && ((x - horizon.centerX) ** 2 + (y - horizon.centerY) ** 2 < horizon.radius ** 2)
  if (star.depth < 2 && insideDisc) return

  const twinkle = 0.9 + Math.sin(star.phase + progress * star.phaseRate) * (star.depth === 0 ? 0.04 : 0.09)
  const alpha = Math.min(0.98, star.alpha * twinkle * (1 + streakIntensity * 0.28 + peak * 0.16))
  const tail = (star.radius * 1.7 + streakIntensity * (18 + star.depth * 24 + peak * 72)) * star.streakScale
  const color = `rgb(${star.shade}, ${Math.min(255, star.shade + 5)}, 255)`

  if (tail > 3) {
    ctx.globalAlpha = alpha * (0.38 + streakIntensity * 0.25)
    ctx.lineWidth = star.depth === 2 ? 1.15 : star.depth === 1 ? 0.8 : 0.55
    ctx.beginPath()
    ctx.moveTo(x - Math.sin(star.angle) * tail, y - tail)
    ctx.lineTo(x, y)
    ctx.strokeStyle = color
    ctx.stroke()
  }

  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, star.radius * (1 + peak * 0.12), 0, Math.PI * 2)
  ctx.fill()
}

function drawComet(ctx, comet, progress, width, height, intensity) {
  const local = clamp((progress - comet.start) / comet.duration)
  if (local <= 0 || local >= 1) return

  const eased = smoothstep(0, 1, local)
  const x = width * (comet.x + comet.drift * (eased - 0.5))
  const y = height * (-0.16 + eased * 1.32)
  const tail = comet.tail * (0.5 + intensity * 0.9)
  const tilt = comet.drift * width * 0.16

  ctx.save()
  ctx.globalAlpha = comet.alpha * (0.55 + intensity * 0.45)
  ctx.lineCap = "round"
  ctx.lineWidth = comet.size
  ctx.shadowColor = "rgba(190, 225, 255, 0.72)"
  ctx.shadowBlur = 10 + intensity * 10
  const trail = ctx.createLinearGradient(x - tilt, y - tail, x, y)
  trail.addColorStop(0, "rgba(155, 205, 255, 0)")
  trail.addColorStop(0.7, "rgba(185, 220, 255, 0.3)")
  trail.addColorStop(1, "rgba(255, 255, 255, 0.92)")
  ctx.strokeStyle = trail
  ctx.beginPath()
  ctx.moveTo(x - tilt, y - tail)
  ctx.lineTo(x, y)
  ctx.stroke()

  ctx.shadowBlur = 14 + intensity * 8
  ctx.fillStyle = "#f5fbff"
  ctx.beginPath()
  ctx.arc(x, y, comet.size * 1.35, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function CometTransition({ hero, about, children }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const heroRef = useRef(null)
  const arrivalRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const heroEl = heroRef.current
    const arrival = arrivalRef.current
    if (!section || !canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    const comets = createComets()
    const planetTexture = createPlanetTexture()
    let stars = []
    let width = 0
    let height = 0
    let pixelRatio = 1
    let progress = 0
    let targetParallaxX = 0
    let targetParallaxY = 0
    let parallaxX = 0
    let parallaxY = 0
    let visible = false
    let frameId = 0

    const updateProgress = () => {
      const rect = section.getBoundingClientRect()
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight)
      progress = clamp(-rect.top / scrollable, 0, 1)
    }

    const draw = () => {
      frameId = 0
      if (!visible || document.hidden || width <= 0 || height <= 0) return

      const p = Number.isFinite(progress) ? progress : 0
      const acceleration = smoothstep(0.0, 0.25, p)
      const arrivalFade = smoothstep(0.62, 0.86, p)
      const motionFactor = reducedMotion.matches ? 0.025 : 1
      const streakIntensity = acceleration * (1 - arrivalFade) * motionFactor
      const peak = smoothstep(0.28, 0.55, p) * (1 - smoothstep(0.64, 0.82, p)) * motionFactor
      const sweep = reducedMotion.matches ? 0 : Math.exp(-Math.pow((p - 0.66) / 0.05, 2))
      const travel = height * (0.12 * p + 5.2 * Math.pow(acceleration, 2.25)) * motionFactor

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      ctx.fillStyle = "#030308"
      ctx.fillRect(0, 0, width, height)

      if (reducedMotion.matches) {
        parallaxX = 0
        parallaxY = 0
      } else {
        parallaxX += (targetParallaxX - parallaxX) * 0.08
        parallaxY += (targetParallaxY - parallaxY) * 0.08
      }

      const horizon = drawCelestialBody(ctx, planetTexture, width, height, p)
      for (const star of stars) drawStar(ctx, star, p, travel, streakIntensity, peak, width, height, horizon, parallaxX, parallaxY)
      ctx.globalAlpha = 1

      const cometIntensity = Math.max(streakIntensity, peak)
      if (!reducedMotion.matches) {
        for (const comet of comets) drawComet(ctx, comet, p, width, height, cometIntensity)
      }
      drawHorizonSweep(ctx, horizon, p, sweep)

      const canvasOpacity = smoothstep(0.0, 0.15, p)
      canvas.style.opacity = `${canvasOpacity}`

      if (heroEl) {
        const heroFade = smoothstep(0.0, 0.18, p)
        heroEl.style.opacity = `${1 - heroFade}`
        heroEl.style.transform = `scale(${1 - 0.04 * heroFade})`
        heroEl.style.pointerEvents = p > 0.12 ? "none" : "auto"
      }

      const aboutProgress = smoothstep(0.62, 0.88, p)
      if (arrival) {
        arrival.style.opacity = `${aboutProgress}`
        arrival.style.transform = `translateY(${16 * (1 - aboutProgress)}px)`
        arrival.style.pointerEvents = p > 0.72 ? "auto" : "none"
        arrival.setAttribute("aria-hidden", aboutProgress > 0.05 ? "false" : "true")
      }

      if (!reducedMotion.matches && (Math.abs(targetParallaxX - parallaxX) > 0.001 || Math.abs(targetParallaxY - parallaxY) > 0.001)) {
        scheduleDraw()
      }
    }

    const scheduleDraw = () => {
      if (!frameId && visible && !document.hidden) frameId = requestAnimationFrame(draw)
    }
    const onScroll = () => {
      updateProgress()
      scheduleDraw()
    }
    const onResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      stars = createStars(width, height)
      updateProgress()
      scheduleDraw()
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (frameId) cancelAnimationFrame(frameId)
        frameId = 0
      } else scheduleDraw()
    }
    const onMotionPreferenceChange = () => scheduleDraw()
    const updatePointerTarget = event => {
      if (!finePointer.matches || reducedMotion.matches) return
      targetParallaxX = ((event.clientX / window.innerWidth) - 0.5) * 2
      targetParallaxY = ((event.clientY / window.innerHeight) - 0.5) * 2
      scheduleDraw()
    }
    const resetPointerTarget = () => {
      targetParallaxX = 0
      targetParallaxY = 0
      scheduleDraw()
    }

    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false
      updateProgress()
      if (visible) scheduleDraw()
      else if (frameId) {
        cancelAnimationFrame(frameId)
        frameId = 0
      }
    })
    observer.observe(section)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    window.addEventListener("pointermove", updatePointerTarget, { passive: true })
    window.addEventListener("pointerleave", resetPointerTarget)
    document.addEventListener("visibilitychange", onVisibilityChange)
    reducedMotion.addEventListener("change", onMotionPreferenceChange)
    onResize()

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", updatePointerTarget)
      window.removeEventListener("pointerleave", resetPointerTarget)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      reducedMotion.removeEventListener("change", onMotionPreferenceChange)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  const aboutContent = about ?? children

  return (
    <section id="comet-transition" ref={sectionRef} className="comet-sequence relative z-20 h-[240svh] bg-transparent" aria-label="Scroll-driven comet transition">
      <div className="comet-sticky sticky top-0 w-full h-[100svh] overflow-hidden bg-transparent">
        <canvas ref={canvasRef} className="comet-canvas absolute inset-0 block w-full h-full z-10 pointer-events-none" aria-hidden="true" />
        {hero && (
          <div ref={heroRef} className="absolute inset-0 z-20">
            {hero}
          </div>
        )}
        <div
          ref={arrivalRef}
          className={aboutContent ? "absolute inset-0 z-30 flex items-center justify-center opacity-0 pointer-events-none" : "arrival-label z-30"}
          aria-hidden="true"
        >
          {aboutContent ?? "ABOUT ABRAXAS"}
        </div>
      </div>
    </section>
  )
}

export default function CometPrototype() {
  const enterUniverse = () => {
    const transition = document.getElementById("comet-transition")
    const about = document.getElementById("about")
    if (!transition && !about) return

    const destination = about
      ? about.getBoundingClientRect().top + window.scrollY
      : transition.getBoundingClientRect().top + window.scrollY + transition.offsetHeight - window.innerHeight
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: Math.max(0, destination), behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <main className="comet-prototype">
      <section className="prototype-hero" aria-label="Astrathon 2027">
        <div className="prototype-kicker">TEAM ABRAXAS · NIT HAMIRPUR</div>
        <h1>ASTRATHON 2027</h1>
        <p>Beyond the Boundaries of Possibility</p>
        <button type="button" className="prototype-enter-button" onClick={enterUniverse}>
          Scroll to enter the universe <span aria-hidden="true">↓</span>
        </button>
      </section>

      <CometTransition />

      <section id="about" className="prototype-arrival" aria-label="About Astrathon">
        <div className="prototype-kicker">ABOUT ASTRATHON</div>
        <h2>PHYSICS, PUT TO WORK.</h2>
        <p className="prototype-description">Astrathon is a 24-hour physics-based hackathon by Team Abraxas, NIT Hamirpur. Students build working solutions to real-world problems rooted in physics.</p>
        <p className="prototype-description">Teams can use AI, software, hardware, simulations, or any other technology. Researchers, academic experts, and industry mentors guide the teams, and an expert jury judges the final demos.</p>
      </section>
    </main>
  )
}
