import { useEffect, useRef } from "react"
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery"

const TAU = Math.PI * 2
const ACTIVE_CURSOR_CLASS = "gyro-cursor-active"
const DEFAULT_ANGLE = -Math.PI * 0.75
const MIN_DIRECTION_STEP_PX = 2.8
const FAST_STEP_PX = 7
const TURN_SNAP_RAD = 0.6
const IDLE_ACCUM_RESET_MS = 90
const OMEGA_RAD_PER_SEC = 36
const CURSOR_CLEAR_RADIUS = 40
const INTERACTIVE_SELECTOR =
  "a, button, summary, select, input, textarea, [role='button'], [role='link'], [tabindex]:not([tabindex='-1'])"

function normalizeAngle(angle) {
  let normalized = (angle + Math.PI) % TAU
  if (normalized < 0) normalized += TAU
  return normalized - Math.PI
}

function shortestAngleDiff(from, to) {
  return normalizeAngle(to - from)
}

function isInteractiveTarget(target) {
  if (!target || typeof target.closest !== "function") return false
  return Boolean(target.closest(INTERACTIVE_SELECTOR))
}

function setRootCursorHidden(hidden) {
  document.documentElement.classList.toggle(ACTIVE_CURSOR_CLASS, hidden)
}

function updateDirectionFromDelta(state, sdx, sdy, snapImmediate = false) {
  if (sdx === 0 && sdy === 0) return

  const now = performance.now()
  if (now - state.lastMoveTime > IDLE_ACCUM_RESET_MS) {
    state.accumDx = 0
    state.accumDy = 0
  } else if (state.accumDx * sdx + state.accumDy * sdy < 0) {
    // Reset residual accumulation immediately on sharp direction reversals
    state.accumDx = 0
    state.accumDy = 0
  }

  state.lastMoveTime = now
  state.accumDx += sdx
  state.accumDy += sdy
  if (!snapImmediate) {
    state.frameMoveDist += Math.hypot(sdx, sdy)
  }

  const accumDist = Math.hypot(state.accumDx, state.accumDy)
  if (accumDist < MIN_DIRECTION_STEP_PX) return

  const rawAngle = Math.atan2(state.accumDy, state.accumDx)
  if (!state.hasDirection || snapImmediate) {
    state.angle = rawAngle
    state.targetAngle = rawAngle
    state.angVel = 0
    state.hasDirection = true
  } else {
    const angleDiff = shortestAngleDiff(state.targetAngle, rawAngle)
    if (accumDist >= FAST_STEP_PX || Math.abs(angleDiff) >= TURN_SNAP_RAD) {
      state.targetAngle = rawAngle
    } else {
      state.targetAngle = normalizeAngle(state.targetAngle + angleDiff * 0.8)
    }
  }

  state.accumDx = 0
  state.accumDy = 0
}

function createShipAssets(ctx) {
  const auraGradient = ctx.createRadialGradient(-9, 0, 1, -9, 0, 20)
  auraGradient.addColorStop(0, "rgba(0, 210, 255, 0.22)")
  auraGradient.addColorStop(0.55, "rgba(0, 210, 255, 0.06)")
  auraGradient.addColorStop(1, "rgba(0, 210, 255, 0)")

  const hoverAuraGradient = ctx.createRadialGradient(-9, 0, 1, -9, 0, 22)
  hoverAuraGradient.addColorStop(0, "rgba(0, 210, 255, 0.34)")
  hoverAuraGradient.addColorStop(0.55, "rgba(77, 0, 153, 0.14)")
  hoverAuraGradient.addColorStop(1, "rgba(0, 210, 255, 0)")

  const hullGradient = ctx.createLinearGradient(0, 0, -20, 0)
  hullGradient.addColorStop(0, "#ffffff")
  hullGradient.addColorStop(0.55, "#eefbff")
  hullGradient.addColorStop(1, "#b8f2ff")

  const flameOuterGradient = ctx.createLinearGradient(0, 0, -18, 0)
  flameOuterGradient.addColorStop(0, "rgba(255, 0, 127, 0.92)")
  flameOuterGradient.addColorStop(0.45, "rgba(77, 0, 153, 0.72)")
  flameOuterGradient.addColorStop(1, "rgba(77, 0, 153, 0)")

  const flameCoreGradient = ctx.createLinearGradient(0, 0, -11, 0)
  flameCoreGradient.addColorStop(0, "rgba(255, 255, 255, 0.95)")
  flameCoreGradient.addColorStop(0.45, "rgba(255, 0, 127, 0.85)")
  flameCoreGradient.addColorStop(1, "rgba(255, 0, 127, 0)")

  const hullPath = new Path2D()
  hullPath.moveTo(0, 0)
  hullPath.lineTo(-8, -3.1)
  hullPath.lineTo(-19.5, -8.2)
  hullPath.lineTo(-15.5, -2.6)
  hullPath.lineTo(-14.4, -1.6)
  hullPath.lineTo(-14.4, 1.6)
  hullPath.lineTo(-15.5, 2.6)
  hullPath.lineTo(-19.5, 8.2)
  hullPath.lineTo(-8, 3.1)
  hullPath.closePath()

  const recessPath = new Path2D()
  recessPath.moveTo(-4.4, 0)
  recessPath.lineTo(-13.8, -3.0)
  recessPath.lineTo(-12.5, 0)
  recessPath.lineTo(-13.8, 3.0)
  recessPath.closePath()

  const canopyPath = new Path2D()
  canopyPath.moveTo(-4.2, 0)
  canopyPath.lineTo(-9.2, -1.45)
  canopyPath.lineTo(-7.8, 0)
  canopyPath.lineTo(-9.2, 1.45)
  canopyPath.closePath()

  const wingAccentPath = new Path2D()
  wingAccentPath.moveTo(-9.5, -3.6)
  wingAccentPath.lineTo(-17.8, -7.3)
  wingAccentPath.moveTo(-9.5, 3.6)
  wingAccentPath.lineTo(-17.8, 7.3)

  const flameOuterPath = new Path2D()
  flameOuterPath.moveTo(0, -2.0)
  flameOuterPath.quadraticCurveTo(-8, -2.2, -18, 0)
  flameOuterPath.quadraticCurveTo(-8, 2.2, 0, 2.0)
  flameOuterPath.closePath()

  const flameCorePath = new Path2D()
  flameCorePath.moveTo(0, -0.95)
  flameCorePath.quadraticCurveTo(-5, -0.9, -11, 0)
  flameCorePath.quadraticCurveTo(-5, 0.9, 0, 0.95)
  flameCorePath.closePath()

  return {
    auraGradient,
    hoverAuraGradient,
    hullGradient,
    flameOuterGradient,
    flameCoreGradient,
    hullPath,
    recessPath,
    canopyPath,
    wingAccentPath,
    flameOuterPath,
    flameCorePath,
  }
}

function drawShip(ctx, state, assets) {
  ctx.save()
  ctx.translate(state.x, state.y)
  ctx.rotate(state.angle)

  // Subtle cyan halo without shadowBlur overhead
  ctx.globalAlpha = 0.72 + state.thrust * 0.2 + state.hoverBoost * 0.28
  ctx.fillStyle = state.hoverBoost > 0.35 ? assets.hoverAuraGradient : assets.auraGradient
  ctx.beginPath()
  ctx.arc(-9, 0, 20, 0, TAU)
  ctx.fill()

  // Speed-reactive pink/purple propulsion jet
  const flameScaleX = 0.36 + state.thrust * 0.68
  const flameScaleY = 0.8 + state.thrust * 0.35
  ctx.save()
  ctx.translate(-14.2, 0)
  ctx.scale(flameScaleX, flameScaleY)
  ctx.globalAlpha = 0.78 + state.thrust * 0.22
  ctx.fillStyle = assets.flameOuterGradient
  ctx.fill(assets.flameOuterPath)
  ctx.fillStyle = assets.flameCoreGradient
  ctx.fill(assets.flameCorePath)
  ctx.restore()

  // Dark outer contour keeps the white tip sharp over light UI elements
  ctx.globalAlpha = 1
  ctx.lineJoin = "miter"
  ctx.miterLimit = 6
  ctx.lineWidth = 1.6
  ctx.strokeStyle = "rgba(3, 3, 8, 0.85)"
  ctx.stroke(assets.hullPath)

  // Primary swept arrow hull
  ctx.fillStyle = assets.hullGradient
  ctx.fill(assets.hullPath)

  // Starlight Blue edge highlight
  ctx.lineWidth = 0.85
  ctx.strokeStyle = state.hoverBoost > 0.35 ? "rgba(0, 210, 255, 0.98)" : "rgba(0, 210, 255, 0.68)"
  ctx.stroke(assets.hullPath)

  // Space Black avionics bay & Starlight Blue cockpit/wing accents
  ctx.fillStyle = "#030308"
  ctx.fill(assets.recessPath)

  ctx.fillStyle = "#00d2ff"
  ctx.fill(assets.canopyPath)

  ctx.lineWidth = 0.9
  ctx.strokeStyle = "rgba(0, 210, 255, 0.85)"
  ctx.stroke(assets.wingAccentPath)

  ctx.restore()
}

export default function CustomCursor({ active }) {
  const canvasRef = useRef(null)
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)")
  const reducedMotion = usePrefersReducedMotion()
  const enabled = Boolean(active && finePointer && !reducedMotion)

  const stateRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    prevRawX: 0,
    prevRawY: 0,
    accumDx: 0,
    accumDy: 0,
    angle: DEFAULT_ANGLE,
    targetAngle: DEFAULT_ANGLE,
    angVel: 0,
    thrust: 0,
    frameMoveDist: 0,
    hoverBoost: 0,
    targetHoverBoost: 0,
    visible: false,
    hasPointer: false,
    hasDirection: false,
    isTouchMode: false,
    lastMoveTime: 0,
    lastFrameTime: 0,
    frameId: 0,
    width: 0,
    height: 0,
    dpr: 1,
    drawnX: 0,
    drawnY: 0,
    hasDrawn: false,
  })

  // Passively capture pointer position prior to activation so the ship appears
  // right at the user's cursor when the black hole collapses.
  useEffect(() => {
    if (active || !finePointer || reducedMotion) return

    const onPreActivePointer = (e) => {
      const state = stateRef.current
      if (e.pointerType === "touch") {
        state.isTouchMode = true
        state.hasPointer = false
        return
      }
      state.isTouchMode = false
      const nx = e.clientX
      const ny = e.clientY

      if (state.hasPointer) {
        updateDirectionFromDelta(state, nx - state.prevRawX, ny - state.prevRawY, true)
      }

      state.x = nx
      state.y = ny
      state.targetX = nx
      state.targetY = ny
      state.prevRawX = nx
      state.prevRawY = ny
      state.targetHoverBoost = isInteractiveTarget(e.target) ? 1 : 0
      state.hoverBoost = state.targetHoverBoost
      state.hasPointer = true
    }

    window.addEventListener("pointermove", onPreActivePointer, { passive: true })
    window.addEventListener("pointerdown", onPreActivePointer, { passive: true })

    return () => {
      window.removeEventListener("pointermove", onPreActivePointer)
      window.removeEventListener("pointerdown", onPreActivePointer)
    }
  }, [active, finePointer, reducedMotion])

  useEffect(() => {
    if (!enabled) {
      setRootCursorHidden(false)
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const state = stateRef.current
    const assets = createShipAssets(ctx)
    const rootEl = document.documentElement

    const clearLastShip = () => {
      if (!state.hasDrawn) return
      ctx.clearRect(
        state.drawnX - CURSOR_CLEAR_RADIUS,
        state.drawnY - CURSOR_CLEAR_RADIUS,
        CURSOR_CLEAR_RADIUS * 2,
        CURSOR_CLEAR_RADIUS * 2,
      )
      state.hasDrawn = false
    }

    const drawCurrentShip = () => {
      drawShip(ctx, state, assets)
      state.drawnX = state.x
      state.drawnY = state.y
      state.hasDrawn = true
    }

    const stopLoop = () => {
      if (state.frameId) {
        cancelAnimationFrame(state.frameId)
        state.frameId = 0
      }
      state.lastFrameTime = 0
    }

    const resize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
      const backingWidth = Math.round(nextWidth * nextDpr)
      const backingHeight = Math.round(nextHeight * nextDpr)

      if (
        backingWidth !== canvas.width ||
        backingHeight !== canvas.height ||
        nextDpr !== state.dpr
      ) {
        canvas.width = backingWidth
        canvas.height = backingHeight
        state.width = nextWidth
        state.height = nextHeight
        state.dpr = nextDpr
      } else {
        state.width = nextWidth
        state.height = nextHeight
      }

      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0)
      ctx.clearRect(0, 0, state.width, state.height)
      state.hasDrawn = false
      if (state.visible && !state.isTouchMode) {
        drawCurrentShip()
      }
    }

    const tick = (now) => {
      const rawDt = state.lastFrameTime ? (now - state.lastFrameTime) / 1000 : 1 / 60
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05)
      state.lastFrameTime = now

      clearLastShip()
      state.x = state.targetX
      state.y = state.targetY

      // Smooth speed-reactive thrust without random jitter
      const instSpeed = state.frameMoveDist / dt
      state.frameMoveDist = 0
      const targetThrust = Math.min(1, instSpeed / 1400)
      const thrustRate = targetThrust > state.thrust ? 20 : 11
      state.thrust += (targetThrust - state.thrust) * (1 - Math.exp(-thrustRate * dt))
      if (state.thrust < 0.002 && targetThrust === 0) state.thrust = 0

      // Smooth interactive hover boost
      state.hoverBoost += (state.targetHoverBoost - state.hoverBoost) * (1 - Math.exp(-16 * dt))
      if (Math.abs(state.targetHoverBoost - state.hoverBoost) < 0.005) {
        state.hoverBoost = state.targetHoverBoost
      }

      // Critically damped angular spring along the shortest arc
      let angleSettled = true
      const diffFromTarget = shortestAngleDiff(state.targetAngle, state.angle)
      if (Math.abs(diffFromTarget) > 0.001 || Math.abs(state.angVel) > 0.005) {
        const exp = Math.exp(-OMEGA_RAD_PER_SEC * dt)
        const temp = (state.angVel + OMEGA_RAD_PER_SEC * diffFromTarget) * dt
        state.angVel = (state.angVel - OMEGA_RAD_PER_SEC * temp) * exp
        state.angle = normalizeAngle(state.targetAngle + (diffFromTarget + temp) * exp)
        angleSettled = false
      } else {
        state.angle = state.targetAngle
        state.angVel = 0
      }

      if (state.visible && !state.isTouchMode) {
        drawCurrentShip()
      }

      const needsMoreFrames =
        state.visible &&
        !state.isTouchMode &&
        (!angleSettled || state.thrust > 0 || state.hoverBoost !== state.targetHoverBoost)

      if (needsMoreFrames) {
        state.frameId = requestAnimationFrame(tick)
      } else {
        state.frameId = 0
        state.lastFrameTime = 0
      }
    }

    const scheduleFrame = () => {
      if (!state.frameId) {
        state.frameId = requestAnimationFrame(tick)
      }
    }

    const hideCursor = () => {
      state.visible = false
      state.accumDx = 0
      state.accumDy = 0
      state.frameMoveDist = 0
      state.thrust = 0
      state.angVel = 0
      stopLoop()
      clearLastShip()
      setRootCursorHidden(false)
    }

    const syncPointerPosition = (e, resetTrail) => {
      const nx = e.clientX
      const ny = e.clientY

      state.targetHoverBoost = isInteractiveTarget(e.target) ? 1 : 0

      if (resetTrail || !state.visible || !state.hasPointer) {
        state.x = nx
        state.y = ny
        state.targetX = nx
        state.targetY = ny
        state.prevRawX = nx
        state.prevRawY = ny
        state.accumDx = 0
        state.accumDy = 0
        state.frameMoveDist = 0
        state.visible = true
        state.hasPointer = true
        setRootCursorHidden(true)
        scheduleFrame()
        return
      }

      const sdx = nx - state.prevRawX
      const sdy = ny - state.prevRawY
      state.prevRawX = nx
      state.prevRawY = ny
      state.targetX = nx
      state.targetY = ny

      updateDirectionFromDelta(state, sdx, sdy, false)

      scheduleFrame()
    }

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") {
        state.isTouchMode = true
        hideCursor()
        return
      }
      if (state.isTouchMode) {
        state.isTouchMode = false
        syncPointerPosition(e, true)
        return
      }
      syncPointerPosition(e, false)
    }

    const onPointerDown = (e) => {
      if (e.pointerType === "touch") {
        state.isTouchMode = true
        hideCursor()
        return
      }
      if (state.isTouchMode) {
        state.isTouchMode = false
        syncPointerPosition(e, true)
        return
      }
      state.targetHoverBoost = isInteractiveTarget(e.target) ? 1 : 0
      if (!state.visible) {
        syncPointerPosition(e, true)
      } else {
        scheduleFrame()
      }
    }

    const onPointerEnter = (e) => {
      if (e.pointerType === "touch") {
        state.isTouchMode = true
        hideCursor()
        return
      }
      state.isTouchMode = false
      syncPointerPosition(e, true)
    }

    const onPointerLeave = (e) => {
      if (e.target === rootEl) {
        hideCursor()
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        hideCursor()
      }
    }

    resize()

    if (state.hasPointer && !state.isTouchMode && !document.hidden) {
      state.visible = true
      setRootCursorHidden(true)
      drawCurrentShip()
    } else {
      setRootCursorHidden(false)
    }

    window.addEventListener("resize", resize, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("blur", hideCursor)
    rootEl.addEventListener("pointerenter", onPointerEnter, { passive: true })
    rootEl.addEventListener("pointerleave", onPointerLeave)
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("blur", hideCursor)
      rootEl.removeEventListener("pointerenter", onPointerEnter)
      rootEl.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      stopLoop()
      ctx.clearRect(0, 0, state.width, state.height)
      setRootCursorHidden(false)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
      aria-hidden="true"
    />
  )
}
