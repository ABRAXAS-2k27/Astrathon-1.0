import { useEffect, useRef } from "react"

export default function SpaceBackground({ active = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    let animationFrameId
    const root = canvas.parentElement
    let stars = []
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    let targetParallaxX = 0
    let targetParallaxY = 0
    let currentParallaxX = 0
    let currentParallaxY = 0
    let previousFrameTime = 0
    let worldWidth = window.innerWidth
    let worldHeight = window.innerHeight
    const starCountForArea = area => Math.min(4200, Math.max(220, Math.round(2000 * area / (1920 * 1080))))

    const createStar = (x, y) => {
      const depthRoll = Math.random()
      const depth = depthRoll < 0.7 ? 0 : depthRoll < 0.95 ? 1 : 2
      const driftAngle = Math.random() * Math.PI * 2
      const driftSpeed = depth === 0
        ? 1 + Math.random()
        : depth === 1
          ? 7 + Math.random() * 6
          : 18 + Math.random() * 12

      const variation = Math.random()
      const baseRadius = variation < 0.9
        ? Math.random() * 0.45 + 0.4
        : variation < 0.99
          ? Math.random() * 0.3 + 0.85
          : Math.random() * 0.3 + 1.15
      const radius = baseRadius * (depth === 0 ? 0.82 : depth === 1 ? 1 : 1.2)
      const opacity = depth === 0
        ? 0.5 + Math.random() * 0.15
        : depth === 1
          ? 0.68 + Math.random() * 0.14
          : 0.89 + Math.random() * 0.04
      const shade = depth === 0
        ? Math.round(210 + Math.random() * 45)
        : depth === 1
          ? Math.round(215 + Math.random() * 40)
          : Math.round(235 + Math.random() * 20)
      const twinkleAmplitude = depth === 0 ? 0.012 : depth === 1 ? 0.025 : 0.02
      const twinkleSpeed = depth === 0
        ? 0.006 + Math.random() * 0.014
        : depth === 1
          ? 0.012 + Math.random() * 0.03
          : 0.018 + Math.random() * 0.035

      return {
        x,
        y,
        radius,
        opacity,
        shade,
        depth,
        parallaxStrength: depth === 0 ? 7 : depth === 1 ? 22 : 45,
        velocityX: Math.cos(driftAngle) * driftSpeed,
        velocityY: Math.sin(driftAngle) * driftSpeed,
        driftPhase: Math.random() * Math.PI * 2,
        driftPhaseSpeed: 0.15 + Math.random() * 0.45,
        driftWobble: driftSpeed * (0.04 + Math.random() * 0.06),
        twinkleSpeed,
        twinkleAmplitude,
        twinklePhase: Math.random() * Math.PI,
      }
    }

    const generateStars = () => {
      const count = starCountForArea(worldWidth * worldHeight)
      const columns = Math.ceil(Math.sqrt(count * worldWidth / worldHeight))
      const rows = Math.ceil(count / columns)
      const cellWidth = worldWidth / columns
      const cellHeight = worldHeight / rows
      const nextStars = []

      for (let index = 0; index < count; index++) {
        const column = index % columns
        const row = Math.floor(index / columns)
        nextStars.push(createStar(
          (column + 0.12 + Math.random() * 0.76) * cellWidth,
          (row + 0.12 + Math.random() * 0.76) * cellHeight,
        ))
      }

      for (let index = nextStars.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1))
        const currentStar = nextStars[index]
        nextStars[index] = nextStars[swapIndex]
        nextStars[swapIndex] = currentStar
      }
      stars = nextStars
    }

    const resizeCanvas = () => {
      worldWidth = window.innerWidth
      worldHeight = Math.max(window.innerHeight, root?.scrollHeight ?? document.documentElement.scrollHeight)
      canvas.width = worldWidth
      canvas.height = window.innerHeight

      generateStars()
    }

    const scheduleFrame = () => {
      if (!document.hidden && !animationFrameId) {
        animationFrameId = requestAnimationFrame(animateUltimateUniverse)
      }
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
        previousFrameTime = 0
      } else {
        scheduleFrame()
      }
    }

    const updatePointerTarget = event => {
      if (!finePointer.matches || reducedMotion.matches) return
      targetParallaxX = ((event.clientX / window.innerWidth) - 0.5) * 2
      targetParallaxY = ((event.clientY / window.innerHeight) - 0.5) * 2
    }
    const resetPointerTarget = () => {
      targetParallaxX = 0
      targetParallaxY = 0
    }

    window.addEventListener("resize", resizeCanvas)
    document.addEventListener("visibilitychange", onVisibilityChange)
    window.addEventListener("pointermove", updatePointerTarget, { passive: true })
    window.addEventListener("pointerleave", resetPointerTarget)
    const resizeObserver = new ResizeObserver(resizeCanvas)
    if (root) resizeObserver.observe(root)
    resizeCanvas()

    // 2. Cosmic Comets
    const comets = Array.from({ length: 2 }, () => ({ x: Math.random() * (worldWidth * 0.3), y: -50, vx: Math.random() * 2 + 3, vy: Math.random() * 2 + 2, length: 100 }))

    

    // 4. Asteroid Field
    const asteroids = Array.from({ length: 80 }, () => ({ radius: Math.random() * 40 + 172, speed: Math.random() * 0.001 + 0.0006, angle: Math.random() * Math.PI * 2, size: Math.random() * 0.9 + 0.3, opacity: Math.random() * 0.4 + 0.1 }))

    // Nebulae Dust
    const nebulae = [
      { x: 0.15, y: 0.25, r: 190, color: "rgba(77, 0, 153, 0.04)" },
      { x: 0.85, y: 0.75, r: 230, color: "rgba(0, 210, 255, 0.03)" },
    ]

    
    // 5. Trackers for Colliding Binary Black Holes
    let binaryAngle = 0
    const binarySpeed = 0.02
    const separationRadius = 35

    const animateUltimateUniverse = time => {
      animationFrameId = 0
      const deltaSeconds = previousFrameTime
        ? Math.min((time - previousFrameTime) / 1000, 0.05)
        : 1 / 60
      previousFrameTime = time
      const movementScale = reducedMotion.matches ? 0.08 : 1
      const parallaxScale = reducedMotion.matches || !finePointer.matches ? 0 : 1
      currentParallaxX += (targetParallaxX * parallaxScale - currentParallaxX) * 0.055
      currentParallaxY += (targetParallaxY * parallaxScale - currentParallaxY) * 0.055

      ctx.fillStyle = "#030308"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      const scrollY = window.scrollY
      const visibleTop = scrollY
      const visibleBottom = scrollY + canvas.height
      ctx.save()
      ctx.translate(0, -scrollY)

      const centerX = worldWidth / 2
      const centerY = worldHeight / 2

      const collisionSystemX = worldWidth * 0.82
      const collisionSystemY = worldHeight * 0.25

      binaryAngle += binarySpeed

      const bh1X = collisionSystemX + Math.cos(binaryAngle) * separationRadius
      const bh1Y = collisionSystemY + Math.sin(binaryAngle) * separationRadius

      const bh2X = collisionSystemX + Math.cos(binaryAngle + Math.PI) * separationRadius
      const bh2Y = collisionSystemY + Math.sin(binaryAngle + Math.PI) * separationRadius

      // ---- 1. DRAW NEBULA DUST ----
      nebulae.forEach(neb => {
        const nebulaX = worldWidth * neb.x
        const nebulaY = worldHeight * neb.y
        if (nebulaY + neb.r < visibleTop || nebulaY - neb.r > visibleBottom) return
        let grad = ctx.createRadialGradient(nebulaX, nebulaY, 10, nebulaX, nebulaY, neb.r)
        grad.addColorStop(0, neb.color)
        grad.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(nebulaX, nebulaY, neb.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // ---- 2. STARFIELD PARALLAX DRIFT MAPPED TO DUAL SINGULARITY GRAVITY ----
      stars.forEach(star => {
        const dx1 = bh1X - star.x
        const dy1 = bh1Y - star.y
        const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1)

        const dx2 = bh2X - star.x
        const dy2 = bh2Y - star.y
        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)

        if (dist1 < 160) {
          const pull = (160 - dist1) * 0.012
          star.x += (dx1 / dist1) * pull
          star.y += (dy1 / dist1) * pull
        }
        if (dist2 < 160) {
          const pull = (160 - dist2) * 0.012
          star.x += (dx2 / dist2) * pull
          star.y += (dy2 / dist2) * pull
        }

        star.driftPhase += star.driftPhaseSpeed * deltaSeconds
        star.x += (star.velocityX + Math.cos(star.driftPhase) * star.driftWobble) * deltaSeconds * movementScale
        star.y += (star.velocityY + Math.sin(star.driftPhase) * star.driftWobble) * deltaSeconds * movementScale

        if (dist1 < 8 || dist2 < 8) {
          star.x = Math.random() * worldWidth
          star.y = 0
        }

        if (star.x < -star.radius) star.x += worldWidth + star.radius * 2
        else if (star.x > worldWidth + star.radius) star.x -= worldWidth + star.radius * 2
        if (star.y < -star.radius) star.y += worldHeight + star.radius * 2
        else if (star.y > worldHeight + star.radius) star.y -= worldHeight + star.radius * 2

        star.twinklePhase += star.twinkleSpeed
        const liveOpacity = star.opacity + Math.sin(star.twinklePhase) * star.twinkleAmplitude
        let drawX = star.x + currentParallaxX * star.parallaxStrength
        let drawY = star.y + currentParallaxY * star.parallaxStrength
        if (drawX < 0) drawX += worldWidth
        else if (drawX > worldWidth) drawX -= worldWidth
        if (drawY < 0) drawY += worldHeight
        else if (drawY > worldHeight) drawY -= worldHeight
        if (drawY + star.radius < visibleTop || drawY - star.radius > visibleBottom) return

        ctx.beginPath()
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${star.shade}, ${star.shade}, ${star.shade}, ${Math.max(0.3, Math.min(0.95, liveOpacity))})`
        ctx.fill()
      })

      // ---- 3. GRAVITY SLINGSHOT COMETS ----
      comets.forEach(c => {
        const dx = centerX - c.x
        const dy = centerY - c.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 380) {
          const force = (380 - distance) * 0.00018
          c.vx += (dx / distance) * force
          c.vy += (dy / distance) * force
        }

        c.x += c.vx
        c.y += c.vy

        if (c.x > worldWidth || c.y > worldHeight || c.x < -60 || c.y < -60) {
          c.x = Math.random() * (worldWidth * 0.3)
          c.y = -40
          c.vx = Math.random() * 2 + 3
          c.vy = Math.random() * 2 + 1.5
        }

        if (c.y + c.vy * 15 < visibleTop || c.y - c.vy * 15 > visibleBottom) return
        let tailGlow = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * 15, c.y - c.vy * 15)
        tailGlow.addColorStop(0, "rgba(0, 210, 255, 0.45)")
        tailGlow.addColorStop(1, "rgba(255, 0, 127, 0)")

        ctx.beginPath()
        ctx.moveTo(c.x, c.y)
        ctx.lineTo(c.x - c.vx * 15, c.y - c.vy * 15)
        ctx.strokeStyle = tailGlow
        ctx.lineWidth = 2
        ctx.stroke()
      })

      // ---- 4. RENDER INDIVIDUAL COLLIDING BLACK HOLES ----
      const drawBlackHoleNode = (x, y, rotationOffset) => {
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(binaryAngle * rotationOffset)

        for (let i = 3; i > 0; i--) {
          ctx.beginPath()
          ctx.ellipse(0, 0, i * 9, i * 3.5, (i * Math.PI) / 6, 0, Math.PI * 2)
          ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 0, 127, 0.2)" : "rgba(77, 0, 153, 0.25)"
          ctx.lineWidth = 3
          ctx.shadowBlur = 12
          ctx.shadowColor = "#ff007f"
          ctx.stroke()
        }

        ctx.shadowBlur = 0
        ctx.beginPath()
        ctx.arc(0, 0, 8, 0, Math.PI * 2)
        ctx.fillStyle = "#000000"
        ctx.fill()
        ctx.restore()
      }

      if (collisionSystemY + separationRadius + 40 >= visibleTop && collisionSystemY - separationRadius - 40 <= visibleBottom) {
        drawBlackHoleNode(bh1X, bh1Y, 1)
        drawBlackHoleNode(bh2X, bh2Y, -1)
      }


     

      // ---- 8. ASTEROID BELT CORE ----
      asteroids.forEach(ast => {
        ast.angle += ast.speed
        const astX = centerX + Math.cos(ast.angle) * ast.radius
        const astY = centerY + Math.sin(ast.angle) * ast.radius
        if (astY + ast.size < visibleTop || astY - ast.size > visibleBottom) return

        ctx.beginPath()
        ctx.arc(astX, astY, ast.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(175, 200, 255, ${ast.opacity})`
        ctx.fill()
      })

     

      ctx.restore()
      scheduleFrame()
    }

    scheduleFrame()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("pointermove", updatePointerTarget)
      window.removeEventListener("pointerleave", resetPointerTarget)
      resizeObserver.disconnect()
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 block h-screen w-full pointer-events-none z-0" />
}
