import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery"
import { timelineEvents } from "@/data/timelineEvents"
import { timelineSection } from "@/data/event"
import { getEventStatus, getISTDateParts } from "@/lib/timelineDate"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"
import "./SolarTimeline.css"

const EventPanel = lazy(() => import("./EventPanel"))
const SolarOrbitLayout = lazy(() => import("./SolarOrbitLayout"))

class SolarSceneErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error("Solar timeline scene failed:", error, info)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function MobileEventList({ events, statuses, onOpen, buttonRefs }) {
  if (events.length === 0) return <p className="solar-empty">No events yet</p>
  return (
    <ol className="solar-mobile-list">
      {events.map((event, index) => (
        <li key={`${event.date}-${event.title}`}>
          <button
            ref={buttonRefs[index]}
            type="button"
            className={`solar-mobile-event solar-status-${statuses[index]}`}
            aria-label={`${event.title}, ${event.date}`}
            onClick={clickEvent => onOpen(event, clickEvent.currentTarget)}
          >
            <span className="solar-mobile-orb" aria-hidden="true" />
            <span className="solar-mobile-event-copy">
              <span className="solar-event-date">{event.date}</span>
              <span className="solar-event-title">{event.title}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

export default function SolarTimeline({ events = timelineEvents }) {
  const isMobile = useMediaQuery("(max-width: 767px)")
  const reducedMotion = usePrefersReducedMotion()
  const [today, setToday] = useState(() => getISTDateParts())
  const [activeEvent, setActiveEvent] = useState(null)
  const returnFocusRef = useRef(null)
  const orderedEvents = useMemo(() => [...events].sort((first, second) => first.date.localeCompare(second.date)), [events])
  const buttonRefs = useMemo(() => orderedEvents.map(() => ({ current: null })), [orderedEvents])
  const planetRefs = useMemo(() => orderedEvents.map(() => ({ current: null })), [orderedEvents])
  const statuses = useMemo(() => orderedEvents.map(event => getEventStatus(event.date, today)), [orderedEvents, today])

  useEffect(() => {
    const timer = window.setInterval(() => setToday(getISTDateParts()), 60000)
    return () => window.clearInterval(timer)
  }, [])

  const openEvent = useCallback((event, trigger) => {
    returnFocusRef.current = trigger
    setActiveEvent(event)
  }, [])
  const closeEvent = useCallback(() => {
    setActiveEvent(null)
    requestAnimationFrame(() => {
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus()
    })
  }, [])

  return (
    <EventSection id="timeline">
      <div className="mx-auto max-w-5xl">
        <SectionKicker number={timelineSection.number}>{timelineSection.kicker}</SectionKicker>
        <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-semibold tracking-tight">{timelineSection.title}</h2>
          <p className="max-w-sm text-sm leading-7 text-white/75">{timelineSection.intro}</p>
        </div>
        {orderedEvents.length === 0 ? (
          <p className="solar-empty mt-10">No events yet</p>
        ) : isMobile ? (
          <MobileEventList events={orderedEvents} statuses={statuses} onOpen={openEvent} buttonRefs={buttonRefs} />
        ) : (
          <SolarSceneErrorBoundary fallback={<MobileEventList events={orderedEvents} statuses={statuses} onOpen={openEvent} buttonRefs={buttonRefs} />}>
            <Suspense fallback={<MobileEventList events={orderedEvents} statuses={statuses} onOpen={openEvent} buttonRefs={buttonRefs} />}>
              <SolarOrbitLayout events={orderedEvents} statuses={statuses} onOpen={openEvent} buttonRefs={buttonRefs} planetRefs={planetRefs} reducedMotion={reducedMotion} />
            </Suspense>
          </SolarSceneErrorBoundary>
        )}
      </div>
      {activeEvent && (
        <Suspense fallback={null}>
          <EventPanel event={activeEvent} onClose={closeEvent} />
        </Suspense>
      )}
    </EventSection>
  )
}
