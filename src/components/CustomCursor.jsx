import { useEffect, useRef } from "react"

export default function CustomCursor({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return

    const finePointer = window.matchMedia("(pointer: fine)")
    if (!finePointer.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let visible = true
    let frameId = 0

    const ship = {
      x: width * 0.2,
      y: height * 0.5,
      targetX: width * 0.2,
      targetY: height * 0.5,
      speed: 0.05,
      angle: 0,
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (e) => {
      visible = true
      ship.targetX = e.clientX
      ship.targetY = e.clientY
    }

    const onPointerLeave = () => {
      visible = false
    }

    const onPointerEnter = (e) => {
      visible = true
      ship.targetX = e.clientX
      ship.targetY = e.clientY
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      if (visible) {
        const dx = ship.targetX - ship.x
        const dy = ship.targetY - ship.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        ship.x += dx * ship.speed
        ship.y += dy * ship.speed

        if (dist > 2) {
          ship.angle = Math.atan2(dy, dx)
        }

        ctx.save()
        ctx.translate(ship.x, ship.y)
        ctx.rotate(ship.angle)

        const jetFlare = ctx.createLinearGradient(-12, 0, -32, 0)
        jetFlare.addColorStop(0, "rgba(255, 0, 127, 0.95)")
        jetFlare.addColorStop(1, "rgba(77, 0, 153, 0)")
        ctx.fillStyle = jetFlare
        ctx.beginPath()
        ctx.moveTo(-8, -2.5)
        ctx.lineTo(-24 - Math.random() * 10, 0)
        ctx.lineTo(-8, 2.5)
        ctx.fill()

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

        ctx.beginPath()
        ctx.moveTo(3, -1.5)
        ctx.lineTo(7, 0)
        ctx.lineTo(3, 1.5)
        ctx.fillStyle = "#00d2ff"
        ctx.fill()

        ctx.restore()
      }

      frameId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("pointerenter", onPointerEnter, { passive: true })
    frameId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("pointerenter", onPointerEnter)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[100]"
      aria-hidden="true"
    />
  )
}
