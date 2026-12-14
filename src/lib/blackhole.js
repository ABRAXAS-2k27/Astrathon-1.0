import { createBlackHole2D } from "./blackhole-2d.js"
import { createBlackHoleGL } from "./blackhole-gl.js"



/**
 * Ray-marched WebGL rendering when the GPU supports it,
 * otherwise uses Canvas 2D particles.
 *
 * Both renderers return the same handle, so the component
 * does not need to know which renderer is being used.
 */
export function createBlackHole(canvas, size, options) {
  try {
    return createBlackHoleGL(canvas, size, options) ?? createBlackHole2D(canvas, size)
  } catch (error) {
    console.warn("BlackHole: rendering unavailable", error)

    return { setHovered() {}, setExploding() {}, setReducedMotion() {}, setActive() {}, destroy() {} }
  }
}
