import React, { useEffect, useRef } from "react"

export default function SpaceBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener("resize", resizeCanvas)
    resizeCanvas()

    // 1. Starfield Setup with Dual Gravitational Mapping
    const stars = Array.from({ length: 150 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, radius: Math.random() * 1.2 + 0.1, opacity: Math.random() * 0.5 + 0.2, speedY: Math.random() * 0.08 + 0.02, twinkleSpeed: Math.random() * 0.04 + 0.008, twinklePhase: Math.random() * Math.PI }))

    // 2. Cosmic Comets
    const comets = Array.from({ length: 2 }, () => ({ x: Math.random() * (canvas.width * 0.3), y: -50, vx: Math.random() * 2 + 3, vy: Math.random() * 2 + 2, length: 100 }))

    // 3. Central System Planets
    const planets = [
      { radius: 95, speed: 0.007, angle: Math.random() * 10, size: 4, color: "#00d2ff", glow: "rgba(0, 210, 255, 0.4)", moons: [] },
      { radius: 145, speed: 0.004, angle: Math.random() * 10, size: 6, color: "#ff007f", glow: "rgba(255, 0, 127, 0.4)", moons: [{ orbitRadius: 12, speed: 0.04, angle: 0, size: 1.5, color: "#ffffff" }] },
      {
        radius: 215,
        speed: 0.0025,
        angle: Math.random() * 10,
        size: 8,
        color: "#7a22ff",
        glow: "rgba(122, 34, 255, 0.4)",
        moons: [
          { orbitRadius: 15, speed: 0.03, angle: 0, size: 2, color: "#a366ff" },
          { orbitRadius: 22, speed: -0.02, angle: Math.PI, size: 1.2, color: "#ffffff" },
        ],
      },
      { radius: 280, speed: 0.0018, angle: Math.random() * 10, size: 5, color: "#00ff41", glow: "rgba(0, 255, 65, 0.4)", moons: [] },
    ]

    // 4. Asteroid Field
    const asteroids = Array.from({ length: 80 }, () => ({ radius: Math.random() * 40 + 172, speed: Math.random() * 0.001 + 0.0006, angle: Math.random() * Math.PI * 2, size: Math.random() * 0.9 + 0.3, opacity: Math.random() * 0.4 + 0.1 }))

    // Nebulae Dust
    const nebulae = [
      { x: 0.15, y: 0.25, r: 190, color: "rgba(77, 0, 153, 0.04)" },
      { x: 0.85, y: 0.75, r: 230, color: "rgba(0, 210, 255, 0.03)" },
    ]

    let solarCoronaAngle = 0
    let sunPulseRadius = 25
    let sunPulseDir = 1
    let waveRadius = 0
    let waveAlpha = 0.3

    // 5. Trackers for Colliding Binary Black Holes
    let binaryAngle = 0
    const binarySpeed = 0.02
    const separationRadius = 35

    // 6. NEW: User-Interactive Mouse Spaceship Physics Node
    const mouseShip = {
      x: window.innerWidth * 0.2,
      y: window.innerHeight * 0.5,
      targetX: window.innerWidth * 0.2,
      targetY: window.innerHeight * 0.5,
      speed: 0.05, // Smooth inertia vector movement speed
      angle: 0,
    }

    const trackMousePosition = e => {
      mouseShip.targetX = e.clientX
      mouseShip.targetY = e.clientY
    }
    window.addEventListener("mousemove", trackMousePosition)

    const animateUltimateUniverse = () => {
      ctx.fillStyle = "#030308"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      const collisionSystemX = canvas.width * 0.82
      const collisionSystemY = canvas.height * 0.25

      binaryAngle += binarySpeed

      const bh1X = collisionSystemX + Math.cos(binaryAngle) * separationRadius
      const bh1Y = collisionSystemY + Math.sin(binaryAngle) * separationRadius

      const bh2X = collisionSystemX + Math.cos(binaryAngle + Math.PI) * separationRadius
      const bh2Y = collisionSystemY + Math.sin(binaryAngle + Math.PI) * separationRadius

      // ---- 1. DRAW NEBULA DUST ----
      nebulae.forEach(neb => {
        let grad = ctx.createRadialGradient(canvas.width * neb.x, canvas.height * neb.y, 10, canvas.width * neb.x, canvas.height * neb.y, neb.r)
        grad.addColorStop(0, neb.color)
        grad.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(canvas.width * neb.x, canvas.height * neb.y, neb.r, 0, Math.PI * 2)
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

        star.y += star.speedY

        if (star.y > canvas.height || dist1 < 8 || dist2 < 8) {
          star.x = Math.random() * canvas.width
          star.y = 0
        }

        star.twinklePhase += star.twinkleSpeed
        const liveOpacity = star.opacity + Math.sin(star.twinklePhase) * 0.2

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, Math.min(1, liveOpacity))})`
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

        if (c.x > canvas.width || c.y > canvas.height || c.x < -60 || c.y < -60) {
          c.x = Math.random() * (canvas.width * 0.3)
          c.y = -40
          c.vx = Math.random() * 2 + 3
          c.vy = Math.random() * 2 + 1.5
        }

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

      drawBlackHoleNode(bh1X, bh1Y, 1)
      drawBlackHoleNode(bh2X, bh2Y, -1)

      // ---- 5. SUPERNOVA SHOCKWAVE FROM CORES ----
      waveRadius += 1.2
      waveAlpha -= 0.0018
      if (waveAlpha <= 0) {
        waveRadius = 25
        waveAlpha = 0.35
      }
      ctx.beginPath()
      ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0, 210, 255, ${waveAlpha})`
      ctx.lineWidth = 1.5
      ctx.stroke()

      // ---- 6. SOLAR CORONA ----
      solarCoronaAngle += 0.0012
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(solarCoronaAngle)
      for (let i = 0; i < 4; i++) {
        ctx.beginPath()
        ctx.ellipse(0, 0, 30 + i * 5, 22 + i * 3, (i * Math.PI) / 4, 0, Math.PI * 2)
        ctx.strokeStyle = "rgba(255, 0, 127, 0.015)"
        ctx.lineWidth = 4
        ctx.stroke()
      }
      ctx.restore()

      // ---- 7. PULSING CENTER SUN CORE ----
      sunPulseRadius += 0.15 * sunPulseDir
      if (sunPulseRadius > 50 || sunPulseRadius < 30) sunPulseDir *= -1

      ctx.beginPath()
      ctx.arc(centerX, centerY, 20, 0, Math.PI * 2)
      ctx.fillStyle = "#ffffff"
      ctx.shadowBlur = sunPulseRadius
      ctx.shadowColor = "#00d2ff"
      ctx.fill()
      ctx.shadowBlur = 0

      // ---- 8. ASTEROID BELT CORE ----
      asteroids.forEach(ast => {
        ast.angle += ast.speed
        const astX = centerX + Math.cos(ast.angle) * ast.radius
        const astY = centerY + Math.sin(ast.angle) * ast.radius

        ctx.beginPath()
        ctx.arc(astX, astY, ast.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(175, 200, 255, ${ast.opacity})`
        ctx.fill()
      })

      // ---- 9. PLANET LAYERS WITH SUB-MOONS ----
      planets.forEach(planet => {
        planet.angle += planet.speed

        ctx.beginPath()
        ctx.arc(centerX, centerY, planet.radius, 0, Math.PI * 2)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.018)"
        ctx.lineWidth = 1
        ctx.stroke()

        const planetX = centerX + Math.cos(planet.angle) * planet.radius
        const planetY = centerY + Math.sin(planet.angle) * planet.radius

        ctx.beginPath()
        ctx.arc(planetX, planetY, planet.size, 0, Math.PI * 2)
        ctx.fillStyle = planet.color
        ctx.shadowBlur = 18
        ctx.shadowColor = planet.glow
        ctx.fill()
        ctx.shadowBlur = 0

        planet.moons.forEach(moon => {
          moon.angle += moon.speed
          const moonX = planetX + Math.cos(moon.angle) * moon.orbitRadius
          const moonY = planetY + Math.sin(moon.angle) * moon.orbitRadius

          ctx.beginPath()
          ctx.arc(moonX, moonY, moon.size, 0, Math.PI * 2)
          ctx.fillStyle = moon.color
          ctx.fill()
        })
      })

      // ---- 10. NEW FEATURE: MOUSE-INTERCEPTOR SPACESHIP TRACK ----
      const dxShip = mouseShip.targetX - mouseShip.x
      const dyShip = mouseShip.targetY - mouseShip.y
      const shipDist = Math.sqrt(dxShip * dxShip + dyShip * dyShip)

      // Settle into orbit around the system core if mouse goes idle/offscreen
      if (shipDist < 40) {
        mouseShip.targetX = centerX + Math.cos(binaryAngle * 0.4) * 340
        mouseShip.targetY = centerY + Math.sin(binaryAngle * 0.4) * 340
      }

      mouseShip.x += dxShip * mouseShip.speed
      mouseShip.y += dyShip * mouseShip.speed

      if (shipDist > 2) {
        mouseShip.angle = Math.atan2(dyShip, dxShip)
      }

      ctx.save()
      ctx.translate(mouseShip.x, mouseShip.y)
      ctx.rotate(mouseShip.angle)

      // Plasma Thruster Flame Flare
      let jetFlare = ctx.createLinearGradient(-12, 0, -32, 0)
      jetFlare.addColorStop(0, "rgba(255, 0, 127, 0.95)")
      jetFlare.addColorStop(1, "rgba(77, 0, 153, 0)")
      ctx.fillStyle = jetFlare
      ctx.beginPath()
      ctx.moveTo(-8, -2.5)
      ctx.lineTo(-24 - Math.random() * 10, 0)
      ctx.lineTo(-8, 2.5)
      ctx.fill()

      // Spaceship Hull Geometry (Arrow Fighter Profile)
      ctx.beginPath()
      ctx.moveTo(14, 0)
      ctx.lineTo(-9, -7)
      ctx.lineTo(-5, 0)
      ctx.lineTo(-9, 7)
      ctx.closePath()

      ctx.fillStyle = "#ffffff"
      ctx.shadowBlur = 12
      ctx.shadowColor = "#00d2ff"
      ctx.fill()

      // Cockpit Glow Line
      ctx.beginPath()
      ctx.moveTo(3, -1.5)
      ctx.lineTo(7, 0)
      ctx.lineTo(3, 1.5)
      ctx.fillStyle = "#00d2ff"
      ctx.fill()

      ctx.restore()
      ctx.shadowBlur = 0

      animationFrameId = requestAnimationFrame(animateUltimateUniverse)
    }

    animateUltimateUniverse()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", trackMousePosition)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />
}
