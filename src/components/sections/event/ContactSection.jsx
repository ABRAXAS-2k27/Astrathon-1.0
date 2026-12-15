import { ArrowUpRight, Mail, Phone } from "lucide-react"
import { contactSection } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function ContactSection() {
  return (
    <EventSection id="contact">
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
    </EventSection>
  )
}
