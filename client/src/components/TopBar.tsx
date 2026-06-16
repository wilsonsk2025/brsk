import { Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full bg-[#0b0f19] border-b border-white/5 py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Partners badge */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#D32F2F] font-semibold tracking-wide">✓</span>
          <span className="text-white/80 font-medium tracking-wide hidden sm:inline">
            Paletrans · MiMA · A1 Lithium
          </span>
          <span className="text-white/50 hidden md:inline mx-1">|</span>
          <span className="text-white/50 hidden md:inline text-xs">
            Mais que máquinas. Soluções em movimento.
          </span>
        </div>

        {/* Right: Phone */}
        <a
          href="tel:+551124491681"
          className="flex items-center gap-2 text-white hover:text-[#D32F2F] transition-colors duration-200"
        >
          <Phone size={13} className="text-[#D32F2F]" />
          <span className="text-xs font-bold tracking-wide">(11) 2449-1681</span>
        </a>
      </div>
    </div>
  );
}
