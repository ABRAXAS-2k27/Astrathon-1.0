import AbraxasLogo from "@/assets/brand-marks/AbraxasMark.png"
import NimbusLogo from "@/assets/brand-marks/NimbusMark.png"
import NITHLogo from "@/assets/NITHSeal.png"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router"

export function EventFooter() {
  const navigationLinks = [
    { label: "Mission", href: "#about" },
    { label: "Eligibility", href: "#eligibility" },
    { label: "Timeline", href: "#timeline" },
    { label: "Tracks", href: "#tracks" },
    { label: "Prizes", href: "#prizes" },
    { label: "Sponsors", href: "#sponsors" },
    { label: "Organisers", href: "#contact" },
    { label: "FAQ", href: "#faq" },
  ]

  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-10 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1fr_1fr_1fr]">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-starlight-blue">Astrathon 2027</p>
            <p className="mt-3 max-w-md font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Physics, put to work.
            </p>
            <Link
              to="/register"
              className="mt-6 inline-flex items-center gap-2 border border-starlight-blue/50 px-4 py-3 font-heading text-xs uppercase tracking-wider text-white transition-colors hover:bg-starlight-blue hover:text-space-black"
            >
              Register <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-white/40">Explore</p>
            <nav aria-label="Footer navigation" className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {navigationLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-heading text-xs uppercase tracking-wider text-white/55 transition-colors hover:text-starlight-blue"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-white/40">Hosted at</p>
            <a
              href="https://nith.ac.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center gap-4 transition-opacity hover:opacity-80"
            >
              <img src={NITHLogo} alt="NIT Hamirpur logo" className="h-16 w-16 rounded-full bg-white object-contain p-1" />
              <span className="max-w-[12rem] font-heading text-sm leading-5 text-white/75">
                National Institute of Technology Hamirpur
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-6 text-[0.65rem] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <span>© 2027 Astrathon</span>
            <span className="inline-flex items-center gap-2">
              <img src={AbraxasLogo} alt="Team Abraxas logo" className="h-8 w-8 object-contain" />
              <span>Team Abraxas</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <img src={NimbusLogo} alt="Nimbus logo" className="h-8 w-8 object-contain" />
              <span>Nimbus 2027</span>
            </span>
          </div>
          <a href="#home" className="font-heading text-white/55 transition-colors hover:text-starlight-blue">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
