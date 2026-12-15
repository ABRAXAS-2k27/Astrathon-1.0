import { about } from "@/data/content"
import { useScramble } from "@/hooks/useScramble"

const HIGHLIGHTS = [
  { term: "Team Abraxas", className: "text-white font-medium" },
  { term: "Department of Physics and Photonic Science", className: "text-[#00d2ff] font-medium" },
  { term: "NIT Hamirpur", className: "text-white font-medium" },
]

function renderHighlighted(text) {
  const pattern = new RegExp(`(${HIGHLIGHTS.map((h) => h.term).join("|")})`, "g")
  return text.split(pattern).map((part, i) => {
    const match = HIGHLIGHTS.find((h) => h.term === part)
    return match ? (
      <span key={i} className={match.className}>
        {part}
      </span>
    ) : (
      part
    )
  })
}

export function AboutUs() {
  const { display: titleDisplay, play: playTitle } = useScramble(about.title, { duration: 650 })

  return (
    <section
      id="about"
      aria-label="About Team Abraxas"
      className="relative z-10 w-full flex flex-col justify-center px-6 py-12 sm:px-12 md:px-20 bg-transparent text-fg"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Top Kicker */}
        <div className="flex items-center gap-3 text-xs tracking-[0.22em] text-white/60 uppercase font-heading">
          <span className="inline-block h-2 w-2 rounded-full bg-starlight-blue shadow-[0_0_8px_#00d2ff]" />
          <span>{about.kicker}</span>
        </div>

        {/* Heading */}
        <h2
          onMouseEnter={playTitle}
          className="mt-4 break-words font-heading text-[clamp(1.15rem,4.2vw,3rem)] tracking-wide text-white transition-all duration-200 hover:[text-shadow:-1px_0_#00d2ff,1px_0_#ff007f]"
        >
          {titleDisplay}
        </h2>

        {/* Editorial Paragraphs */}
        <div className="mt-10 space-y-6">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm sm:text-base leading-relaxed text-fg/80"
            >
              {renderHighlighted(paragraph)}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
