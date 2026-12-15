import { ArrowUpRight } from "lucide-react"
import { contactSection, sponsorBenefits, sponsorSection, sponsorTiers } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function SponsorsSection() {
  return (
    <EventSection id="sponsors">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionKicker number={sponsorSection.number}>{sponsorSection.kicker}</SectionKicker>
            <h2 className="mt-6 max-w-3xl font-heading text-[clamp(2rem,5vw,4.2rem)] font-semibold leading-tight tracking-tight">{sponsorSection.title}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">{sponsorSection.intro}</p>
        </div>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {sponsorBenefits.map(({ title, description }, index) => (
            <article key={title} className="bg-space-black p-6 sm:p-8">
              <span className="font-heading text-xs text-starlight-blue">0{index + 1} / BENEFIT</span>
              <h3 className="mt-5 font-heading text-lg font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-px border border-starlight-blue/25 bg-starlight-blue/25 md:grid-cols-2">
          <p className="bg-space-black p-6 text-sm leading-7 text-white/70 sm:p-8">{sponsorSection.trackOffer}</p>
          <p className="bg-space-black p-6 text-sm leading-7 text-white/70 sm:p-8">{sponsorSection.prizeOffer}</p>
        </div>

        <div className="mt-12">
          <h3 className="font-heading text-xs uppercase tracking-[0.18em] text-white/45">Sponsorship tiers</h3>
          <div className="mt-4 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {sponsorTiers.map((tier, index) => (
              <article key={tier} className="bg-space-black p-6 sm:p-7">
                <span className="font-heading text-xs text-starlight-blue">0{index + 1} / PARTNERSHIP</span>
                <h4 className="mt-5 font-heading text-lg font-medium">{tier}</h4>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-white/45">Contact the Astrathon team for package and contribution details.</p>
        </div>
        <a href={`mailto:${contactSection.emails[0]}?subject=Astrathon%202027%20Sponsorship`} className="mt-8 inline-flex items-center gap-2 border border-starlight-blue/50 px-5 py-3 text-sm text-white transition-colors hover:bg-starlight-blue hover:text-space-black">
          {sponsorSection.linkLabel} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </EventSection>
  )
}
