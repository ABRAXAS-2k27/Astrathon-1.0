import Galaxy from "./Galaxy"

export default function SpaceBackground({ reducedMotion }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <Galaxy
        className="h-full w-full"
        density={0.8}
        hueShift={190}
        mouseInteraction={!reducedMotion}
        mouseRepulsion
        speed={0.28}
        starSpeed={0.14}
        twinkleIntensity={reducedMotion ? 0 : 0.18}
        disableAnimation={reducedMotion}
        clickWarp={false}
        intro={false}
        transparent
      />
    </div>
  )
}
