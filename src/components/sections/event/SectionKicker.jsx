export function SectionKicker({ children, number }) {
  return (
    <div className="flex items-center gap-3 font-heading text-xs uppercase tracking-[0.2em] text-starlight-blue">
      <span className="h-px w-8 bg-starlight-blue/70" />
      {number && <span>{number} /</span>}
      <span>{children}</span>
    </div>
  )
}
