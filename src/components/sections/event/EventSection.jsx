const sectionClasses = "event-section-transition scroll-mt-24 border-t border-white/10 px-6 py-24 sm:px-10 md:py-32"

export function EventSection({ id, className = "", children }) {
  return (
    <section id={id} className={`${sectionClasses} ${className}`}>
      {children}
    </section>
  )
}
