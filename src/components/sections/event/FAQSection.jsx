import { ChevronDown } from "lucide-react"
import { faqs, faqSection } from "@/data/event"
import { EventSection } from "./EventSection"
import { SectionKicker } from "./SectionKicker"

export function FAQSection() {
  return (
    <EventSection id="faq">
      <div className="mx-auto max-w-7xl">
        <SectionKicker>{faqSection.kicker}</SectionKicker>
        <div className="mt-6 grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-tight">
            {faqSection.title}
          </h2>

          <div className="border-t border-white/10">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-sm text-white/85 transition-colors hover:text-starlight-blue sm:py-6 sm:text-base">
                  <span className="flex items-start gap-4">
                    <span className="pt-0.5 text-xs text-starlight-blue">0{index + 1}</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-6 pl-10 pr-10 text-sm leading-7 text-white/55 sm:pr-16">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </EventSection>
  )
}
