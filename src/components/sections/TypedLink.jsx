import { useScramble } from "@/hooks/useScramble"

function Caret() {
  return <span aria-hidden="true" className="caret" />
}

/** A typed external link that re-decodes itself on hover. */
export function TypedLink({ line, href, description, internal, className }) {
  const { display, play } = useScramble(line.full, { duration: 480 })

  if (!line.text && !line.scramble) return null

  const visible = line.done ? display : line.text

  return (
    <a href={href} {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })} aria-label={description} className={`animate-summon ${className ?? ""}`} onMouseEnter={line.done ? play : undefined} onFocus={line.done ? play : undefined}>
      <span aria-hidden="true" className="glitch" data-text={visible}>
        {visible}
        {!line.done && <span className="scramble">{line.scramble}</span>}
        {!line.done && <Caret />}
      </span>
      <span className="sr-only">{line.full}</span>
    </a>
  )
}
