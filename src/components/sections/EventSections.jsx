import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, Atom, Orbit, Sparkles, Telescope } from "lucide-react"
import {
  mission,
  participationSection,
  participationSteps,
  timelinePhases,
  timelineSection,
  tracks,
  tracksSection,
} from "@/data/event"

const trackIcons = {
  quantum: Atom,
  cosmos: Orbit,
  energy: Telescope,
  "open-innovation": Sparkles,
}

function SectionKicker({ children, number }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-starlight-blue">
      <span className="h-px w-8 bg-starlight-blue/70" />
      {number && <span>{number} /</span>}
      <span>{children}</span>
    </div>
  )
}

export function EventSections() {
  const revealRootRef = useRef(null)
  const [selectedTrack, setSelectedTrack] = useState(0)
  const activeTrack = tracks[selectedTrack]
  const ActiveTrackIcon = trackIcons[activeTrack.id]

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
      <section id="mission" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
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
            <span className="absolute bottom-5 left-5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
              {mission.imageCaption}
            </span>
          </div>
        </div>
      </section>

      <section id="tracks" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionKicker number={tracksSection.number}>{tracksSection.kicker}</SectionKicker>
              <h2 className="mt-6 font-heading text-[clamp(2rem,5vw,4.2rem)] font-semibold tracking-tight">{tracksSection.title}</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/55">
              {tracksSection.intro}
            </p>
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
                  <span className="font-mono text-xs text-starlight-blue/80">0{index + 1}</span>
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
                <p className="mt-7 font-mono text-xs tracking-[0.18em] text-starlight-blue">0{selectedTrack + 1} / TRACK</p>
                <h3 className="mt-3 font-heading text-2xl font-semibold leading-snug">{activeTrack.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">{activeTrack.focus}</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5">
                {activeTrack.tags.map(tag => (
                  <span key={tag} className="font-mono text-[0.65rem] uppercase tracking-wider text-white/45">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="protocol" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionKicker number={participationSection.number}>{participationSection.kicker}</SectionKicker>
          <div className="mt-6 grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <h2 className="font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight">{participationSection.title}</h2>
            <p className="max-w-lg pb-2 text-sm leading-7 text-white/60 sm:text-base">
              {participationSection.intro}
            </p>
          </div>
          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {participationSteps.map(({ title, description }, index) => (
              <article key={title} className="bg-space-black p-7 sm:p-9">
                <span className="font-mono text-xs tracking-[0.18em] text-starlight-blue">0{index + 1} / {participationSection.stageLabel}</span>
                <h3 className="mt-8 font-heading text-xl font-medium sm:text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{description}</p>
              </article>
            ))}
          </div>
          <a href="#protocol" className="mt-8 inline-flex items-center gap-2 border border-starlight-blue/50 px-5 py-3 text-sm text-white transition-colors hover:bg-starlight-blue hover:text-space-black">
            {participationSection.registerLabel} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="timeline" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionKicker number={timelineSection.number}>{timelineSection.kicker}</SectionKicker>
          <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-semibold tracking-tight">{timelineSection.title}</h2>
            <p className="max-w-sm text-sm leading-7 text-white/55">
              {timelineSection.intro}
            </p>
          </div>
          <ol className="relative mt-14 space-y-0 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-starlight-blue/30 sm:before:left-[2.4rem]">
            {timelinePhases.map((phase, index) => (
              <li key={phase.label} className="relative grid grid-cols-[2.5rem_1fr] gap-4 py-5 sm:grid-cols-[5rem_1fr] sm:gap-8">
                <span className="z-10 flex h-9 w-9 items-center justify-center border border-starlight-blue/50 bg-space-black font-mono text-[0.6rem] text-starlight-blue sm:ml-2 sm:h-12 sm:w-12 sm:text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <article className="border border-white/10 bg-white/[0.025] p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-starlight-blue">
                    <span>{phase.label}</span>
                    <span className="border border-white/15 px-2 py-1 text-white/40">{timelineSection.statusLabel}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-medium sm:text-xl">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">{phase.description}</p>
                  <p className="mt-3 font-mono text-[0.65rem] leading-5 text-white/35">{phase.location}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
