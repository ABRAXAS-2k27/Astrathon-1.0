import { useLayoutEffect, useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { tracks, tracksSection } from "@/data/event"
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

gsap.registerPlugin(ScrollTrigger)

const trackThemes = {
  quantum: { hue: 190, secondary: 265, accent: "#38bdf8" },
  cosmos: { hue: 265, secondary: 315, accent: "#a78bfa" },
  energy: { hue: 150, secondary: 185, accent: "#2dd4bf" },
  "open-innovation": { hue: 32, secondary: 340, accent: "#f59e0b" },
}

export function TracksSection() {
  const cardsRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          ".track-card",
          {
            autoAlpha: 0,
            y: 56,
            rotateX: -12,
            transformPerspective: 1000,
            transformOrigin: "top center",
          },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 78%",
              once: true,
            },
          },
        )
      }

      const cards = cardsRef.current?.querySelectorAll(".track-card") ?? []
      cards.forEach((card) => {
        if (reducedMotion) {
          card.classList.add("is-planet-lit")
          return
        }

        ScrollTrigger.create({
          trigger: card,
          start: "top 72%",
          end: "bottom 28%",
          toggleClass: { targets: card, className: "is-planet-lit" },
        })
      })
    }, cardsRef)

    return () => context.revert()
  }, [reducedMotion])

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

        <div ref={cardsRef} className="mt-12 grid gap-5 sm:grid-cols-2">
          {tracks.map(({ id, name, focus, example, tags }, index) => {
            const theme = trackThemes[id]

            return (
              <article
                key={id}
                aria-labelledby={`track-${id}`}
                className={`track-card track-card--${id} group relative flex flex-col overflow-hidden border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-starlight-blue/45 hover:bg-white/[0.045] sm:p-8`}
                style={{
                  "--track-hue": theme.hue,
                  "--track-secondary-hue": theme.secondary,
                  "--track-accent": theme.accent,
                }}
              >
                <div
                  aria-hidden="true"
                  className="track-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="track-planet" aria-hidden="true" />
                    <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.16em] text-starlight-blue">
                      0{index + 1} / TRACK
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 id={`track-${id}`} className="mt-7 font-heading text-xl font-semibold leading-snug sm:text-2xl">
                    {name}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-white/60">{focus}</p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-heading text-[0.6rem] uppercase tracking-[0.15em] text-starlight-blue">Example</p>
                    <p className="mt-2 text-sm leading-6 text-white/45">{example}</p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <li key={tag} className="border border-white/10 px-2.5 py-1 font-heading text-[0.6rem] uppercase tracking-wider text-white/45">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </EventSection>
  )
}
