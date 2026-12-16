import MissionTimeline from "./MissionTimeline"
import { timelineEvents } from "@/data/timelineEvents"
import "./MissionTimeline.css"

export function TimelineSection() {
  return (
    <section id="timeline" aria-label="Event timeline">
      <MissionTimeline events={timelineEvents} />
    </section>
  )
}
