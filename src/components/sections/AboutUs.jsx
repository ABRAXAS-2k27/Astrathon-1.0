import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery"
import { setBackgroundCanvasExcluded } from "@/lib/backgroundCanvasControl"

const SpaceBackground = lazy(() => import("../about/SpaceBackground").catch(() => ({ default: () => null })))

const ASTRATHON_ABOUT = "Astrathon is a 24-hour physics-based hackathon by Team Abraxas, NIT Hamirpur. Students build working solutions to real-world problems rooted in physics, using AI, software, hardware, simulations or any other technology. Researchers, academic experts and industry mentors guide the teams, and an expert jury judges the final demos."
const ABRAXAS_ABOUT = "Team Abraxas is the departmental club of the Department of Physics and Photonic Science, NIT Hamirpur. We take physics beyond the classroom through workshops, hands-on projects and technical events, and we help students turn scientific ideas into real-world solutions."
const STATS = [
  ["400+", "Registrations"],
  ["250+", "Participants"],
  ["60+", "Project Submissions"],
]

export function AboutUs() {
  const sectionRef = useRef(null)
  const [backgroundVisible, setBackgroundVisible] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => {
      setBackgroundVisible(entry.isIntersecting)
      setBackgroundCanvasExcluded("about", entry.isIntersecting)
    })
    observer.observe(section)
    return () => {
      observer.disconnect()
      setBackgroundCanvasExcluded("about", false)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Astrathon and Team Abraxas"
      className="relative isolate w-full overflow-hidden bg-space-black px-6 py-12 text-white sm:px-12 sm:py-16 md:px-20"
    >
      {backgroundVisible && (
        <Suspense fallback={null}>
          <SpaceBackground reducedMotion={prefersReducedMotion} />
        </Suspense>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(3,3,8,0.8)_0%,rgba(3,3,8,0.94)_72%,#030308_100%)]" />
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <article>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">About Astrathon</h2>
            <p className="mt-5 text-sm leading-7 text-white sm:text-base sm:leading-8">{ASTRATHON_ABOUT}</p>
          </article>
          <article>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">About Team Abraxas</h2>
            <p className="mt-5 text-sm leading-7 text-white sm:text-base sm:leading-8">{ABRAXAS_ABOUT}</p>
          </article>
        </div>
        <dl className="mt-12 grid grid-cols-1 border-y border-white/20 sm:grid-cols-3">
          {STATS.map(([value, label]) => (
            <div key={label} className="border-b border-white/20 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
              <dt className="font-heading text-3xl font-semibold text-starlight-blue">{value}</dt>
              <dd className="mt-2 text-sm leading-6 text-white">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
