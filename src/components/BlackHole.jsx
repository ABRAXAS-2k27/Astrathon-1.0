import { useCallback, useEffect, useRef, useState } from "react"
import { useIsCompact, usePrefersReducedMotion } from "@/hooks/useMediaQuery"
import { createBlackHole } from "@/lib/blackhole"
import { Fullscreen } from "lucide-react"

export default function BlackHole({ onExplode }) {
  const canvasRef = useRef(null)
  const handleRef = useRef(null)
  const timeoutRef = useRef(null)

  const compact = useIsCompact()
  const reducedMotion = usePrefersReducedMotion()

  const [visible, setVisible] = useState(true)
  const [exploding, setExploding] = useState(false)

  const size = compact ? screen : 600

  // Initialize the black hole renderer
  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    const handle = createBlackHole(canvas, size, { compact })

    handleRef.current = handle

    handle.setReducedMotion(reducedMotion)

    return () => {
      handle.destroy()
      handleRef.current = null
    }
  }, [size, compact])

  // Handle visibility and reduced motion
  useEffect(() => {
    handleRef.current?.setActive(visible)
    handleRef.current?.setReducedMotion(reducedMotion)
  }, [visible, reducedMotion])

  // Clean up timeout
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleExplode = useCallback(() => {
    if (exploding || !visible) return

    setExploding(true)

    handleRef.current?.setExploding(true)

    onExplode?.()

    // Hide the black hole after its collapse animation
    timeoutRef.current = setTimeout(() => {
      setVisible(false)
    }, 1100)
  }, [exploding, onExplode, visible])

  // Automatically collapse the black hole if it is not clicked.
  useEffect(() => {
    if (!visible || exploding) return

    const autoCollapseTimeout = setTimeout(handleExplode, 3000)
    return () => clearTimeout(autoCollapseTimeout)
  }, [exploding, handleExplode, visible])

  if (!visible) return null

  return (
    <button type="button" onClick={handleExplode} onMouseEnter={() => handleRef.current?.setHovered(true)} onMouseLeave={() => handleRef.current?.setHovered(false)} aria-label="Collapse black hole" disabled={exploding} className="black-hole-screen">
      <canvas ref={canvasRef} className="black-hole-canvas" />
    </button>
  )
}
