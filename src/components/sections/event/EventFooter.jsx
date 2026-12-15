import AbraxasLogo from "@/assets/brand-marks/AbraxasMark.png"
import NimbusLogo from "@/assets/brand-marks/NimbusMark.png"

export function EventFooter() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-[0.65rem] uppercase tracking-[0.16em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <span>ASTRATHON 2027 · NIT HAMIRPUR</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <span>NIT Hamirpur</span>
          <span className="inline-flex items-center gap-2">
            <img src={AbraxasLogo} alt="Team Abraxas logo" className="h-9 w-9 object-contain" />
            <span>Team Abraxas</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <img src={NimbusLogo} alt="Nimbus logo" className="h-9 w-9 object-contain" />
            <span>Nimbus 2027</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
