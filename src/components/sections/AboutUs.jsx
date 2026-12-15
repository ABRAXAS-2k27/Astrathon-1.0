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
      className="relative z-10 w-full flex flex-col justify-center px-6 py-8 sm:px-12 sm:py-12 md:px-20 bg-transparent text-fg"
    >
      <div className="mx-auto w-full max-w-5xl">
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
        <div className="mt-6 space-y-4 sm:mt-10 sm:space-y-6">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[0.82rem] leading-relaxed text-fg/80 sm:text-base"
            >
              {renderHighlighted(paragraph)}
            </p>
          ))}
        </div>

        <div className="mt-8 sm:mt-12">
          <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-starlight-blue">What we do</h3>
          <div className="mt-4 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:mt-5">
            {about.activities.map(({ title, description }) => (
              <article key={title} className="bg-space-black/70 p-3 sm:p-6">
                <h4 className="font-heading text-[0.68rem] font-medium leading-5 text-white sm:text-sm">{title}</h4>
                <p className="mt-1 text-[0.68rem] leading-5 text-white/55 sm:mt-2 sm:text-sm sm:leading-6">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
