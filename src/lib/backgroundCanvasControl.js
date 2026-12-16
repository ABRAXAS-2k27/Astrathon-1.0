export function setBackgroundCanvasExcluded(source, excluded) {
  window.dispatchEvent(new CustomEvent("astrathon:background-canvas-exclusion", {
    detail: { source, excluded },
  }))
}

