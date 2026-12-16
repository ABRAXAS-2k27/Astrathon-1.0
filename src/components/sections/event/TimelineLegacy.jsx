import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { timelineSection } from "@/data/event"
import { legacyTimelinePhases as timelinePhases } from "@/data/timelineEvents"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function TimelineLegacy() {
  const trackRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 65%"],
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.25 })

  const updateSpotlight = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`)
  }

  return (
    <EventSection id="timeline">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionKicker number={timelineSection.number}>{timelineSection.kicker}</SectionKicker>
          <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-semibold tracking-tight">{timelineSection.title}</h2>
            <p className="max-w-sm text-sm leading-7 text-white/55">{timelineSection.intro}</p>
          </div>
        </motion.div>
        <div ref={trackRef} className="relative mt-14">
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="pointer-events-none absolute bottom-8 left-[1.15rem] top-8 z-[1] w-px bg-gradient-to-b from-cyan-400/40 via-cyan-400 to-sky-200 sm:left-[2.4rem]"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-200 shadow-[0_0_12px_4px_rgba(56,189,248,0.8)]" />
          </motion.div>
          <ol className="relative space-y-0 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-starlight-blue/30 sm:before:left-[2.4rem]">
          {timelinePhases.map((phase, index) => (
            <motion.li
              key={phase.date}
              className="relative grid grid-cols-[2.5rem_1fr] gap-4 py-5 sm:grid-cols-[5rem_1fr] sm:gap-8"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.span
                initial={prefersReducedMotion ? false : { scale: 0.92, borderColor: "rgba(125, 211, 252, 0.5)" }}
                whileInView={{ scale: 1, borderColor: "rgb(34, 211, 238)", boxShadow: "0 0 18px rgba(56, 189, 248, 0.32)" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="z-10 flex h-9 w-9 items-center justify-center border border-starlight-blue/50 bg-space-black font-heading text-[0.6rem] text-starlight-blue sm:ml-2 sm:h-12 sm:w-12 sm:text-xs"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={updateSpotlight}
                style={{ backgroundImage: "radial-gradient(240px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56, 189, 248, 0.08), transparent 70%)" }}
                className="border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-cyan-400/45 sm:p-7"
              >
                <p className="font-heading text-[0.65rem] uppercase tracking-[0.14em] text-starlight-blue">{phase.date}</p>
                <h3 className="mt-3 font-heading text-lg font-medium sm:text-xl">{phase.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{phase.description}</p>
              </motion.article>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </EventSection>
  )
}
