import { ArrowDown } from "lucide-react"
import { mission } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function MissionSection() {
  return (
    <EventSection id="mission">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="max-w-2xl">
          <SectionKicker number={mission.number}>{mission.kicker}</SectionKicker>
          <h2 className="mt-7 font-heading text-[clamp(2.4rem,6.5vw,5.8rem)] font-semibold leading-[1.05] tracking-tight">
            {mission.title}
          </h2>
          {mission.paragraphs.map(paragraph => (
            <p key={paragraph} className="mt-5 max-w-xl text-base leading-8 text-white/65 sm:text-lg">{paragraph}</p>
          ))}
          <a href="#tracks" className="mt-8 inline-flex items-center gap-2 text-sm text-starlight-blue transition-colors hover:text-white">
            Explore the tracks <ArrowDown className="h-4 w-4" />
          </a>
        </div>
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-white/[0.02] md:min-h-[32rem]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(0,210,255,0.12),transparent_58%)]" />
          <img
            src="/assets/celestial-horizon-isolated.png"
            alt=""
            aria-hidden="true"
            className="relative w-[min(90%,30rem)] opacity-75 mix-blend-screen"
          />
          <span className="absolute bottom-5 left-5 font-heading text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
            {mission.imageCaption}
          </span>
        </div>
      </div>
    </EventSection>
  )
}
