import { ArrowUpRight, Users } from "lucide-react"
import { Link } from "react-router"
import { eligiblePrograms, eligibilitySection, expectedTurnout } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function EligibilitySection() {
  return (
    <EventSection id="eligibility">
      <div className="mx-auto max-w-7xl">
        <SectionKicker number={eligibilitySection.number}>{eligibilitySection.kicker}</SectionKicker>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h2 className="font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight">{eligibilitySection.title}</h2>
          <div>
            <p className="text-sm leading-7 text-white/60 sm:text-base">{eligibilitySection.intro}</p>
            <p className="mt-3 font-heading text-sm text-starlight-blue">{eligibilitySection.registration}</p>
            <Link
              to="/register"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-starlight-blue/60 bg-starlight-blue/15 px-5 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-starlight-blue hover:text-space-black"
            >
              Register <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {eligiblePrograms.map(program => (
            <span key={program} className="border border-white/15 px-4 py-2 font-heading text-xs text-white/75">{program}</span>
          ))}
        </div>

        <div className="mt-14">
          <p className="mb-4 font-heading text-[0.65rem] uppercase tracking-[0.16em] text-white/40">Expected turnout</p>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {expectedTurnout.map(({ value, label }) => (
              <article key={label} className="bg-space-black p-6 sm:p-8">
                <Users className="h-5 w-5 text-starlight-blue" aria-hidden="true" />
                <p className="mt-5 font-heading text-3xl font-semibold text-white sm:text-4xl">{value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-white/45">{label}</p>
              </article>
            ))}
          </div>
        </div>
        <a href="#timeline" className="mt-8 inline-flex items-center gap-2 border border-starlight-blue/50 px-5 py-3 text-sm text-white transition-colors hover:bg-starlight-blue hover:text-space-black">
          {eligibilitySection.linkLabel} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </EventSection>
  )
}
