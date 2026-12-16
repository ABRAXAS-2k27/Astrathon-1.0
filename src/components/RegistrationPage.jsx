import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, CalendarDays, Check, Compass, Orbit, ShieldCheck, Sparkles } from "lucide-react"
import { Link } from "react-router"
import { eligiblePrograms, eligibilitySection, mission, tracks } from "@/data/event"

const fieldClassName = "min-h-12 w-full rounded-lg border border-white/10 bg-space-black/70 px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-starlight-blue"
const labelClassName = "grid gap-2 text-xs font-medium uppercase tracking-[0.12em] text-white/65"

function FormField({ label, children, className = "" }) {
  return (
    <label className={`${labelClassName} ${className}`}>
      {label}
      {children}
    </label>
  )
}

function FormSection({ number, title, description, children }) {
  return (
    <section className="border-t border-white/10 pt-7 first:border-0 first:pt-0">
      <div className="mb-5 flex gap-4">
        <span className="font-heading text-xs text-starlight-blue">{number}</span>
        <div>
          <h2 className="font-heading text-lg font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-white/45">{description}</p>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  )
}

export default function RegistrationPage() {
  const [previewed, setPreviewed] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <main className="relative z-10 min-h-screen px-4 pb-16 pt-6 sm:px-8 sm:pt-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-white/10 pb-5">
          <Link to="/" className="font-heading text-xs font-black uppercase tracking-[0.18em] text-white sm:text-sm">
            Team Abraxas
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-medium text-white/65 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Astrathon
          </Link>
        </header>

        <div className="grid gap-8 py-10 min-[960px]:grid-cols-[0.8fr_1.2fr] min-[960px]:gap-8">
          <aside className="min-[960px]:sticky min-[960px]:top-10 min-[960px]:self-start">
            <p className="inline-flex items-center gap-2 font-heading text-[0.65rem] uppercase tracking-[0.18em] text-starlight-blue">
              <Sparkles className="h-4 w-4" /> Astrathon 2027 · Registration
            </p>
            <h1 className="mt-5 max-w-xl font-heading text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Bring your team to the frontier.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
              Tell us a little about yourself, your team, and the physics problem you want to explore.
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-starlight-blue" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-white">Event window</p>
                  <p className="mt-1 text-xs leading-5 text-white/50">{mission.imageCaption}</p>
                </div>
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2 min-[960px]:grid-cols-1">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <Orbit className="mt-0.5 h-4 w-4 shrink-0 text-starlight-blue" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-white">{tracks.length} tracks</p>
                  <p className="mt-1 text-xs leading-5 text-white/45">Pick the frontier that best fits your idea.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-starlight-blue" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-white">Open to students</p>
                  <p className="mt-1 text-xs leading-5 text-white/45">
                    B.Tech, B.Sc, M.Tech, M.Sc, and integrated programs. {eligibilitySection.registration}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-starlight-blue/20 bg-starlight-blue/[0.06] p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-starlight-blue" />
              <p className="text-xs leading-5 text-white/60">
                This is a form preview. Your details are not sent, stored, or registered yet.
              </p>
            </div>
          </aside>

          <form
            className="rounded-2xl border border-white/10 bg-[#080d18]/90 p-5 shadow-2xl shadow-black/20 sm:p-8"
            onSubmit={event => {
              event.preventDefault()
              setPreviewed(true)
            }}
            onChange={() => setPreviewed(false)}
          >
            <FormSection number="01" title="Your details" description="How can the Astrathon team reach you?">
              <FormField label="Full name">
                <input className={fieldClassName} name="fullName" type="text" autoComplete="name" placeholder="As on your student ID" required />
              </FormField>
              <FormField label="Email address">
                <input className={fieldClassName} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </FormField>
              <FormField label="Phone number">
                <input className={fieldClassName} name="phone" type="tel" autoComplete="tel" placeholder="Include country code" required />
              </FormField>
              <FormField label="College / institution">
                <input className={fieldClassName} name="institution" type="text" autoComplete="organization" placeholder="Your college or university" required />
              </FormField>
              <FormField label="Program">
                <select className={fieldClassName} name="program" defaultValue="" required>
                  <option value="" disabled>Select your program</option>
                  {eligiblePrograms.map(program => <option key={program} value={program}>{program}</option>)}
                </select>
              </FormField>
              <FormField label="Current year">
                <select className={fieldClassName} name="studyYear" defaultValue="" required>
                  <option value="" disabled>Select your year</option>
                  {["1st year", "2nd year", "3rd year", "4th year", "5th year or above"].map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </FormField>
            </FormSection>

            <div className="mt-8">
              <FormSection number="02" title="Your team" description="Add your team name and the other members, if any.">
                <FormField label="Team name">
                  <input className={fieldClassName} name="teamName" type="text" placeholder="Choose a team name" required />
                </FormField>
                <FormField label="Teammates' names (optional)" className="sm:col-span-2">
                  <textarea
                    className={`${fieldClassName} min-h-24 resize-y py-3`}
                    name="teammates"
                    placeholder="List the names of your other team members"
                    rows="3"
                  />
                </FormField>
              </FormSection>
            </div>

            <div className="mt-8">
              <FormSection number="03" title="Your idea" description="Choose a track and tell us what you hope to build.">
                <FormField label="Preferred track" className="sm:col-span-2">
                  <select className={fieldClassName} name="track" defaultValue="" required>
                    <option value="" disabled>Select a track</option>
                    {tracks.map(track => <option key={track.id} value={track.id}>{track.name}</option>)}
                  </select>
                </FormField>
                <FormField label="What would you like to work on? (optional)" className="sm:col-span-2">
                  <textarea
                    className={`${fieldClassName} min-h-28 resize-y py-3`}
                    name="projectIdea"
                    placeholder="A short idea or problem area is enough"
                    rows="4"
                  />
                </FormField>
                <FormField label="GitHub / portfolio link (optional)" className="sm:col-span-2">
                  <input className={fieldClassName} name="portfolio" type="url" placeholder="https://" />
                </FormField>
              </FormSection>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-starlight-blue px-5 font-heading text-xs font-bold uppercase tracking-wider text-space-black transition-colors hover:bg-white"
              >
                Review my details <ArrowRight className="h-4 w-4" />
              </button>
              <p className="inline-flex min-h-5 items-center gap-2 text-xs text-white/50" aria-live="polite">
                {previewed && <><Check className="h-4 w-4 text-starlight-blue" /> Preview complete. Nothing was saved or sent.</>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
