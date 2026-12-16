import { useEffect, useRef } from "react"

export default function EventPanel({ event, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const handleKeyDown = keyEvent => {
      if (keyEvent.key === "Escape") {
        keyEvent.preventDefault()
        onClose()
        return
      }
      if (keyEvent.key !== "Tab" || !panelRef.current) return
      const focusable = [...panelRef.current.querySelectorAll("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")]
      if (focusable.length === 0) {
        keyEvent.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!panelRef.current.contains(document.activeElement)) {
        keyEvent.preventDefault()
        const target = keyEvent.shiftKey ? last : first
        target.focus()
      } else if (keyEvent.shiftKey && document.activeElement === first) {
        keyEvent.preventDefault()
        last.focus()
      } else if (!keyEvent.shiftKey && document.activeElement === last) {
        keyEvent.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  return (
    <div
      className="solar-event-backdrop"
      onClick={clickEvent => { if (clickEvent.target === clickEvent.currentTarget) onClose() }}
    >
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="solar-event-title"
        className="solar-event-panel"
      >
        <button ref={closeRef} type="button" className="solar-event-close" aria-label="Close event details" onClick={onClose}>
          ×
        </button>
        <p className="solar-event-date">{event.date}</p>
        <h2 id="solar-event-title" className="solar-event-panel-title">{event.title}</h2>
        {event.time && <p className="solar-event-time">{event.time}</p>}
        <p className="solar-event-description">{event.description}</p>
      </section>
    </div>
  )
}
