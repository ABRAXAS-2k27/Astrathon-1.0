import { heroDetails, heroLines, heroLinks } from "@/data/content"
import { useTypingSequence } from "@/hooks/useTypingSequence"
import { TypedLink, TypedText } from "./TypedText"

const LINK_LABELS = heroLinks.map(link => link.label)

export function Hero({ active }) {
  const bio = useTypingSequence(heroLines, active)
  const links = useTypingSequence(LINK_LABELS, active)

  if (!active) return null

  return (
    <div id="home" className="relative z-10 flex h-svh w-full items-center justify-center">
      <p className="absolute left-6 right-6 top-24 text-center font-heading text-[0.58rem] uppercase tracking-[0.14em] text-white/55 sm:left-12 sm:right-12 sm:text-xs sm:tracking-[0.2em]">
        {heroDetails.organizer}
      </p>
      <div className="flex w-full flex-col items-center px-4 text-center text-fg">
        {bio.map((line, index) => (
          <TypedText
            key={line.full}
            as="p"
            line={line}
            id="mainTag"
            className={index === 0
              ? "max-w-full text-[clamp(2rem,9vw,4rem)] leading-none sm:text-6xl md:text-8xl animate-glitch-text"
              : "mt-4 max-w-full text-[clamp(0.65rem,3.8vw,1.25rem)] leading-tight sm:mt-5 sm:text-base md:text-xl animate-glitch-text"}
          />
        ))}
        <p className="mt-8 font-heading text-[0.58rem] uppercase tracking-[0.18em] text-starlight-blue sm:text-xs">
          {heroDetails.format} <span className="mx-2 text-white/25">/</span> {heroDetails.document}
        </p>
      </div>

      <p className="absolute bottom-8 left-6 font-heading text-[0.62rem] uppercase tracking-[0.16em] text-white/55 sm:bottom-10 sm:left-12 sm:text-xs">
        {heroDetails.dates}
      </p>
      <p className="absolute bottom-8 right-6 font-heading text-[0.62rem] uppercase tracking-[0.16em] text-white/55 sm:bottom-10 sm:right-12 sm:text-xs">
        {heroDetails.location}
      </p>

      <div className="absolute bottom-content-y left-content-x animate-fadeIn space-y-1 text-fg sm:space-y-2">
        {heroLinks.map((link, index) => {
          const line = links[index]

          if (!line) return null

          return <TypedLink key={link.href} line={line} href={link.href} description={link.description} className="block py-1 text-[0.85rem] transition-opacity duration-200 hover:opacity-50 sm:py-0 sm:text-[clamp(0.7rem,1vw,0.9rem)]" />
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-space-black" aria-hidden="true" />
    </div>
  )
}
