import { useEffect, useRef } from "react"
import { ContactSection } from "./event/ContactSection"
import { EligibilitySection } from "./event/EligibilitySection"
import { EventFooter } from "./event/EventFooter"
import { MissionSection } from "./event/MissionSection"
import { PrizesSection } from "./event/PrizesSection"
import { SponsorsSection } from "./event/SponsorsSection"
import { TimelineSection } from "./event/TimelineSection"
import { TracksSection } from "./event/TracksSection"

export function EventSections() {
  const revealRootRef = useRef(null)

  useEffect(() => {
    const root = revealRootRef.current
    if (!root) return

    const sections = root.querySelectorAll(".event-section-transition")
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting)
      })
    }, {
      threshold: 0,
      rootMargin: "0px 0px -12% 0px",
    })

    root.classList.add("event-reveal-ready")
    sections.forEach(section => observer.observe(section))

    return () => {
      observer.disconnect()
      root.classList.remove("event-reveal-ready")
    }
  }, [])

  return (
    <div ref={revealRootRef} className="relative z-20 text-white">
      <MissionSection />
      <TracksSection />
      <EligibilitySection />
      <TimelineSection />
      <SponsorsSection />
      <PrizesSection />
      <ContactSection />
      <EventFooter />
    </div>
  )
}
