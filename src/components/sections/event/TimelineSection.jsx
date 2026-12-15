import { timelinePhases, timelineSection } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function TimelineSection() {
  return (
    <EventSection id="timeline">
      <div className="mx-auto max-w-5xl">
        <SectionKicker number={timelineSection.number}>{timelineSection.kicker}</SectionKicker>
        <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-semibold tracking-tight">{timelineSection.title}</h2>
          <p className="max-w-sm text-sm leading-7 text-white/55">{timelineSection.intro}</p>
        </div>
        <ol className="relative mt-14 space-y-0 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-starlight-blue/30 sm:before:left-[2.4rem]">
          {timelinePhases.map((phase, index) => (
            <li key={phase.date} className="relative grid grid-cols-[2.5rem_1fr] gap-4 py-5 sm:grid-cols-[5rem_1fr] sm:gap-8">
              <span className="z-10 flex h-9 w-9 items-center justify-center border border-starlight-blue/50 bg-space-black font-heading text-[0.6rem] text-starlight-blue sm:ml-2 sm:h-12 sm:w-12 sm:text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              <article className="border border-white/10 bg-white/[0.025] p-5 sm:p-7">
                <p className="font-heading text-[0.65rem] uppercase tracking-[0.14em] text-starlight-blue">{phase.date}</p>
                <h3 className="mt-3 font-heading text-lg font-medium sm:text-xl">{phase.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{phase.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </EventSection>
  )
}
