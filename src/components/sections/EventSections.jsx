import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, Atom, Award, Mail, Orbit, Phone, Sparkles, Telescope, Users } from "lucide-react"
import AbraxasLogo from "@/assets/brand-marks/AbraxasMark.png"
import NimbusLogo from "@/assets/brand-marks/NimbusMark.png"
import {
  contactSection,
  eligibilitySection,
  eligiblePrograms,
  expectedTurnout,
  mission,
  prizeCategories,
  prizeSection,
  sponsorBenefits,
  sponsorSection,
  sponsorTiers,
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
    <div className="flex items-center gap-3 font-heading text-xs uppercase tracking-[0.2em] text-starlight-blue">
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
            <span className="absolute bottom-5 left-5 font-heading text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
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
      </section>

      <section id="eligibility" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionKicker number={eligibilitySection.number}>{eligibilitySection.kicker}</SectionKicker>
          <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h2 className="font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight">{eligibilitySection.title}</h2>
            <div>
              <p className="text-sm leading-7 text-white/60 sm:text-base">{eligibilitySection.intro}</p>
              <p className="mt-3 font-heading text-sm text-starlight-blue">{eligibilitySection.registration}</p>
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
      </section>

      <section id="timeline" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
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
      </section>

      <section id="sponsors" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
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
      </section>

      <section id="prizes" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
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
      </section>

      <section id="contact" className="event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionKicker>{contactSection.kicker}</SectionKicker>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
            <div>
              <h2 className="max-w-3xl font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight">{contactSection.title}</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">{contactSection.intro}</p>
              <div className="mt-8 flex flex-col items-start gap-3">
                {contactSection.emails.map(email => (
                  <a key={email} href={`mailto:${email}`} className="inline-flex items-center gap-3 text-sm text-starlight-blue transition-colors hover:text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />{email}
                  </a>
                ))}
                <a href={contactSection.website} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-sm text-white/75 transition-colors hover:border-starlight-blue/50 hover:text-white">
                  astrathon.vercel.app <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {contactSection.coordinators.map(person => (
                <article key={person.name} className="bg-space-black p-6">
                  <p className="font-heading text-lg font-medium">{person.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-white/40">{person.role}</p>
                  <a href={`tel:${person.phone.replaceAll("-", "")}`} className="mt-5 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-starlight-blue">
                    <Phone className="h-4 w-4" aria-hidden="true" />{person.phone}
                  </a>
                </article>
              ))}
              <article className="bg-space-black p-6 sm:col-span-2">
                <p className="font-heading text-lg font-medium">{contactSection.faculty.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-white/40">{contactSection.faculty.role}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-[0.65rem] uppercase tracking-[0.16em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>ASTRATHON 2027 · NIT HAMIRPUR</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <span>NIT Hamirpur</span>
            <span className="inline-flex items-center gap-2">
              <img src={AbraxasLogo} alt="Team Abraxas logo" className="h-9 w-9 object-contain" />
              <span>Team Abraxas</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <img src={NimbusLogo} alt="Nimbus logo" className="h-9 w-9 object-contain" />
              <span>Nimbus 2027</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
