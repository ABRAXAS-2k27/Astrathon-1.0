import { Award } from "lucide-react"
import { prizeCategories, prizeSection } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function PrizesSection() {
  return (
    <EventSection id="prizes">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionKicker number={prizeSection.number}>{prizeSection.kicker}</SectionKicker>
          <h2 className="mt-6 font-heading text-[clamp(2rem,5vw,4.2rem)] font-semibold leading-tight tracking-tight">{prizeSection.title}</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">{prizeSection.intro}</p>
          <div className="mt-8 flex items-center gap-3 border border-white/10 bg-white/[0.025] p-5 text-sm leading-6 text-white/60">
            <Award className="h-5 w-5 shrink-0 text-starlight-blue" aria-hidden="true" />
            Sponsor a prize category and put your brand on the award.
          </div>
        </div>
        <ol className="border-t border-starlight-blue/50">
          {prizeCategories.map((category, index) => (
            <li key={category} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-white/15 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-6">
              <span className="font-heading text-xs text-starlight-blue">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-sm leading-6 text-white/80 sm:text-base">{category}</span>
            </li>
          ))}
        </ol>
      </div>
    </EventSection>
  )
}
