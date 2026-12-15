import { useState } from "react"
import { ArrowUpRight, Atom, Orbit, Sparkles, Telescope } from "lucide-react"
import { tracks, tracksSection } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

const trackIcons = {
  quantum: Atom,
  cosmos: Orbit,
  energy: Telescope,
  "open-innovation": Sparkles,
}

export function TracksSection() {
  const [selectedTrack, setSelectedTrack] = useState(0)
  const activeTrack = tracks[selectedTrack]
  const ActiveTrackIcon = trackIcons[activeTrack.id]

  return (
    <EventSection id="tracks">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionKicker number={tracksSection.number}>{tracksSection.kicker}</SectionKicker>
            <h2 className="mt-6 font-heading text-[clamp(2rem,5vw,4.2rem)] font-semibold tracking-tight">{tracksSection.title}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">{tracksSection.intro}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="border-t border-starlight-blue/60">
            {tracks.map(({ id, name }, index) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedTrack(index)}
                aria-pressed={selectedTrack === index}
                className={`grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-white/15 py-6 text-left transition-colors sm:gap-6 sm:py-8 ${
                  selectedTrack === index ? "text-white" : "text-white/55 hover:text-white"
                }`}
              >
                <span className="font-heading text-xs text-starlight-blue/80">0{index + 1}</span>
                <span className="font-heading text-lg font-medium sm:text-2xl">{name}</span>
                <ArrowUpRight className={`h-5 w-5 transition-transform ${selectedTrack === index ? "translate-x-1 text-starlight-blue" : ""}`} />
              </button>
            ))}
          </div>

          <div className="flex min-h-72 flex-col justify-between border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <div>
              <div className="flex h-12 w-12 items-center justify-center border border-starlight-blue/35 text-starlight-blue">
                <ActiveTrackIcon className="h-6 w-6" />
              </div>
              <p className="mt-7 font-heading text-xs tracking-[0.18em] text-starlight-blue">0{selectedTrack + 1} / TRACK</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold leading-snug">{activeTrack.name}</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">{activeTrack.focus}</p>
              <p className="mt-5 border-l border-starlight-blue/50 pl-4 text-sm leading-6 text-white/45">
                <span className="font-heading text-[0.6rem] uppercase tracking-[0.15em] text-starlight-blue">Example</span>
                <br />
                {activeTrack.example}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5">
              {activeTrack.tags.map(tag => (
                <span key={tag} className="font-heading text-[0.65rem] uppercase tracking-wider text-white/45">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </EventSection>
  )
}
