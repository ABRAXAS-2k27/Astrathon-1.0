import { FRAGMENT_SHADER, VERTEX_SHADER } from "./blackhole.glsl"

const COLLAPSE_MS = 1100;
const HOVER_EASE = 6;
const BASE_SPEED = 0.85;

const SLOW_MS = 24;
const FAST_MS = 17.5;
const MIN_SCALE = 0.3;
const ADJUST_EVERY = 24;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

function compile(gl, type, source) {
  const shader = gl.createShader(type);

  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("BlackHole shader:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

/**
 * Returns null when WebGL with highp fragment floats is unavailable.
 */
export function createBlackHoleGL(canvas, size, { compact }) {
  const attributes = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "high-performance" }

  const gl = canvas.getContext("webgl2", attributes) ?? canvas.getContext("webgl", attributes)

  if (!gl) return null

  const precision = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)

  if (!precision || precision.precision === 0) return null

  const steps = compact ? 64 : 88

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)

  const fragment = compile(gl, gl.FRAGMENT_SHADER, `#define STEPS ${steps}\n${FRAGMENT_SHADER}`)

  const program = gl.createProgram()

  if (!vertex || !fragment || !program) return null

  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("BlackHole program:", gl.getProgramInfoLog(program))
    return null
  }

  gl.useProgram(program)

  // One triangle covers the clip-space square.
  const buffer = gl.createBuffer()

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)

  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

  const aPosition = gl.getAttribLocation(program, "aPosition")

  gl.enableVertexAttribArray(aPosition)

  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

  const uniforms = { resolution: gl.getUniformLocation(program, "uResolution"), phase: gl.getUniformLocation(program, "uPhase"), time: gl.getUniformLocation(program, "uTime"), hover: gl.getUniformLocation(program, "uHover"), collapse: gl.getUniformLocation(program, "uCollapse") }

  gl.disable(gl.DEPTH_TEST)
  gl.disable(gl.BLEND)
  gl.clearColor(0, 0, 0, 0)
  // Fullscreen responsive resolution
  let targetScale = 1
  let scale = 0.7

  let viewportWidth = window.innerWidth
  let viewportHeight = window.innerHeight

  const applyScale = () => {
    const pxWidth = Math.max(64, Math.round(viewportWidth * scale))
    const pxHeight = Math.max(64, Math.round(viewportHeight * scale))

    canvas.width = pxWidth
    canvas.height = pxHeight

    gl.viewport(0, 0, pxWidth, pxHeight)

    gl.uniform2f(uniforms.resolution, pxWidth, pxHeight)
  }

  const resize = () => {
    viewportWidth = window.innerWidth
    viewportHeight = window.innerHeight

    const dpr = window.devicePixelRatio || 1

    targetScale = compact ? clamp(dpr, 1, 2.5) : clamp(dpr, 1, 1.5)

    scale = targetScale * 0.7

    canvas.style.width = "100vw"
    canvas.style.height = "100vh"

    applyScale()
  }

  resize()

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(document.documentElement)

  // State
  let hovered = false
  let hover = 0
  let exploding = false
  let collapseStart = 0
  let reducedMotion = false
  let phase = 0
  let elapsed = 0
  let last = 0
  let frameId = null
  let frameInterval = 0
  let sinceAdjust = 0
  let lost = false
  let active = true

  const draw = now => {
    const dt = last === 0 ? 0 : clamp((now - last) / 1000, 0, 0.05)

    last = now
    elapsed += dt

    hover += (Number(hovered) - hover) * clamp(dt * HOVER_EASE, 0, 1)

    const collapse = exploding ? clamp((now - collapseStart) / COLLAPSE_MS, 0, 1) : 0

    const surge = easeOutCubic(clamp(collapse / 0.5, 0, 1))

    if (!reducedMotion) {
      phase += dt * BASE_SPEED * (1 + 0.8 * hover + 10 * surge)
    }

    gl.uniform1f(uniforms.phase, phase)
    gl.uniform1f(uniforms.time, elapsed)
    gl.uniform1f(uniforms.hover, hover)
    gl.uniform1f(uniforms.collapse, collapse)

    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  // Adaptive resolution
  const adapt = interval => {
    if (interval <= 0) return

    frameInterval = frameInterval === 0 ? interval : frameInterval * 0.85 + interval * 0.15

    sinceAdjust += 1

    if (sinceAdjust < ADJUST_EVERY) return

    sinceAdjust = 0

    if (frameInterval > SLOW_MS && scale > MIN_SCALE) {
      scale = Math.max(MIN_SCALE, scale * 0.8)
      applyScale()
    } else if (frameInterval < FAST_MS && scale < targetScale) {
      scale = Math.min(targetScale, scale * 1.2)
      applyScale()
    }
  }

  const step = now => {
    const interval = last === 0 ? 0 : now - last

    draw(now)
    adapt(interval)

    frameId = requestAnimationFrame(step)
  }

  const play = () => {
    if (frameId !== null || lost || !active) return

    last = 0

    if (reducedMotion && !exploding) {
      draw(performance.now())
      return
    }

    frameId = requestAnimationFrame(step)
  }

  const pause = () => {
    if (frameId === null) return

    cancelAnimationFrame(frameId)
    frameId = null
  }

  const onVisibilityChange = () => {
    if (document.hidden) pause()
    else play()
  }

  const onContextLost = event => {
    event.preventDefault()
    lost = true
    pause()
  }

  canvas.addEventListener("webglcontextlost", onContextLost)

  document.addEventListener("visibilitychange", onVisibilityChange)

  play()

  return {
    setHovered(value) {
      hovered = value

      if (reducedMotion && !exploding) {
        draw(performance.now())
      }
    },

    setExploding(value) {
      if (exploding === value) return

      exploding = value
      collapseStart = performance.now()

      pause()
      play()
    },

    setReducedMotion(value) {
      if (reducedMotion === value) return

      reducedMotion = value

      pause()
      play()
    },

    setActive(value) {
      if (active === value) return

      active = value

      if (value) play()
      else pause()
    },

    destroy() {
      pause()

      canvas.removeEventListener("webglcontextlost", onContextLost)
      resizeObserver.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)

      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)

      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
  }
}
