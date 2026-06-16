import { ArrowUpFromLine, Weight, Zap, BatteryCharging } from "lucide-react";
import { getHighlightSpecs } from "@/lib/specsUtils";

interface SpecsBadgesProps {
  specs: Record<string, string>;
  /** Modo compacto para cards de listagem */
  compact?: boolean;
  /** Cor de destaque (hex) */
  accentColor?: string;
}

const iconMap = {
  elevation: ArrowUpFromLine,
  capacity: Weight,
  speed: Zap,
  voltage: BatteryCharging,
};

/**
 * Exibe as specs de destaque (elevação, capacidade) de forma visualmente destacada.
 * Em modo compacto: apenas ícone + valor. Em modo completo: label + valor.
 */
export default function SpecsBadges({ specs, compact = false, accentColor = "#D32F2F" }: SpecsBadgesProps) {
  const highlights = getHighlightSpecs(specs);
  if (highlights.length === 0) return null;

  // No modo compacto, mostrar apenas elevação e capacidade
  const displayed = compact ? highlights.slice(0, 2) : highlights;

  if (compact) {
    return (
      <div className="flex flex-wrap gap-2 mt-3">
        {displayed.map((spec) => {
          const Icon = iconMap[spec.icon];
          return (
            <div
              key={spec.label}
              className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5"
            >
              <Icon size={13} style={{ color: accentColor }} />
              <span className="text-xs font-semibold text-gray-700 font-mono">{spec.value}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      {displayed.map((spec) => {
        const Icon = iconMap[spec.icon];
        return (
          <div
            key={spec.label}
            className="flex flex-col gap-1 bg-gray-50 border border-gray-100 rounded-xl p-3"
          >
            <div className="flex items-center gap-1.5">
              <Icon size={14} style={{ color: accentColor }} />
              <span className="text-xs text-gray-400 uppercase tracking-wide">{spec.label}</span>
            </div>
            <span className="text-sm font-bold text-gray-900 font-mono leading-tight">{spec.value}</span>
          </div>
        );
      })}
    </div>
  );
}
