import MissionTimeline from "./MissionTimeline"
import { timelineEvents } from "@/data/timelineEvents"
import "./MissionTimeline.css"

export function TimelineSection() {
  return <MissionTimeline events={timelineEvents} />
}
