import { useLayoutEffect, useRef } from "react"
import { gsap } from "gsap"
import { motion, useReducedMotion } from "motion/react"

const TITLE_WORDS = ["ASTRATHON", "2027"]
const TAGLINE = "Beyond the Boundaries of Possibility"

export function HeroHeading() {
  const titleRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (prefersReducedMotion || !titleRef.current) return

    const context = gsap.context(() => {
      gsap.fromTo(
        ".hero-title-character",
        { autoAlpha: 0, y: 28, rotateX: -55, transformOrigin: "50% 100%" },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.48,
          stagger: 0.024,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      )
    }, titleRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  return (
    <div className="flex w-full flex-col items-center px-4 text-center text-fg">
      <motion.h1
        ref={titleRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: "easeOut" }}
        style={{ perspective: 900 }}
        className="flex max-w-full flex-wrap justify-center gap-x-[0.28em] font-heading text-[clamp(2rem,9vw,4rem)] font-semibold leading-none sm:text-6xl md:text-8xl"
      >
        {TITLE_WORDS.map(word => (
          <span key={word} aria-hidden="true" className="inline-flex whitespace-nowrap">
            {Array.from(word, (character, index) => (
              <span key={`${word}-${index}`} className="hero-title-character inline-block">{character}</span>
            ))}
          </span>
        ))}
        <span className="sr-only">ASTRATHON 2027</span>
      </motion.h1>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10, filter: "blur(5px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, delay: prefersReducedMotion ? 0 : 0.18, ease: "easeOut" }}
        className="mt-4 max-w-full text-[clamp(0.65rem,3.8vw,1.25rem)] leading-tight sm:mt-5 sm:text-base md:text-xl"
      >
        {TAGLINE}
      </motion.p>
    </div>
  )
}
