import { heroLines, heroLinks } from "@/data/content"
import AbraxasLogo from "@/assets/brand-marks/AbraxasMark.png"
import NimbusLogo from "@/assets/brand-marks/NimbusMark.png"
import { useTypingSequence } from "@/hooks/useTypingSequence"
import { TypedLink, TypedText } from "./TypedText"

const LINK_LABELS = heroLinks.map(link => link.label)

function scrollIntoUniverse() {
  const transition = document.getElementById("comet-transition")
  if (!transition) return

  const transitionTop = transition.getBoundingClientRect().top + window.scrollY
  const destination = transitionTop + transition.offsetHeight - window.innerHeight
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  window.scrollTo({
    top: Math.max(0, destination),
    behavior: reduceMotion ? "auto" : "smooth",
  })
}

export function Hero({ active }) {
  const bio = useTypingSequence(heroLines, active)
  const links = useTypingSequence(LINK_LABELS, active)

  if (!active) return null

  return (
    <div id="home" className="relative z-10 flex h-svh w-full items-center justify-center">
      <div className="absolute left-6 right-6 top-5 flex items-center justify-between sm:left-12 sm:right-12 sm:top-7">
        <span className="font-heading text-[0.58rem] uppercase tracking-[0.16em] text-white/55 sm:text-xs sm:tracking-[0.2em]">NIT Hamirpur</span>
        <div className="flex items-center gap-3 sm:gap-5">
          <img src={AbraxasLogo} alt="Team Abraxas logo" className="h-8 w-8 object-contain sm:h-10 sm:w-10" />
          <img src={NimbusLogo} alt="Nimbus 2027 logo" className="h-8 w-8 object-contain sm:h-10 sm:w-10" />
        </div>
      </div>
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
      </div>

      <button
        type="button"
        onClick={scrollIntoUniverse}
        className="absolute bottom-8 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.035] px-5 py-3 font-heading text-[0.58rem] uppercase tracking-[0.15em] text-white/75 backdrop-blur-sm transition hover:border-starlight-blue/60 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-starlight-blue sm:bottom-10 sm:px-6 sm:text-xs"
      >
        Scroll to enter the universe
        <span aria-hidden="true" className="text-starlight-blue">↓</span>
      </button>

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
