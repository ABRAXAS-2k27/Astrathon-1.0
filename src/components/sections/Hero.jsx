import { heroLines, heroLinks } from "@/data/content"
import { useTypingSequence } from "@/hooks/useTypingSequence"
import { TypedLink, TypedText } from "./TypedText"

const LINK_LABELS = heroLinks.map(link => link.label)

export function Hero({ active }) {
  const bio = useTypingSequence(heroLines, active)
  const links = useTypingSequence(LINK_LABELS, active)

  if (!active) return null

  return (
    <div id="home" className="relative z-10 h-svh w-screen flex justify-center items-center">
      <div className="flex w-full flex-col items-center text-center  text-fg font-silkscreen">
        {bio.map((line, index) => (
          <TypedText
            key={line.full}
            as="p"
            line={line}
            id="mainTag"
            className={index === 0
              ? "whitespace-nowrap text-4xl leading-none sm:text-6xl md:text-8xl animate-glitch-text"
              : "mt-4 whitespace-nowrap text-[0.65rem] leading-tight sm:mt-5 sm:text-base md:text-xl animate-glitch-text"}
          />
        ))}
      </div>

      <div className="absolute bottom-content-y left-content-x animate-fadeIn space-y-1 text-fg sm:space-y-2">
        {heroLinks.map((link, index) => {
          const line = links[index]

          if (!line) return null

          return <TypedLink key={link.href} line={line} href={link.href} description={link.description} className="block py-1 text-[0.85rem] transition-opacity duration-200 hover:opacity-50 sm:py-0 sm:text-[clamp(0.7rem,1vw,0.9rem)]" />
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#030308]" aria-hidden="true" />
    </div>
  )
}
