/**
 * Utilitários para formatação inteligente de especificações técnicas de empilhadeiras.
 * Detecta ranges (ex: "1600 mm a 5400 mm") e valores únicos (ex: "2000 kg").
 */

/**
 * Extrai o valor numérico de uma string de spec.
 * Ex: "2000 kg" → 2000, "12000 mm" → 12000, "5,5 km/h" → 5.5
 */
export function extractNumber(value: string): number | null {
  if (!value) return null;
  // Remove texto, mantém números com vírgula/ponto
  const match = value.replace(",", ".").match(/[\d]+(?:\.\d+)?/);
  if (!match) return null;
  return parseFloat(match[0]);
}

/**
 * Extrai a unidade de uma string de spec.
 * Ex: "2000 kg" → "kg", "12000 mm" → "mm"
 */
export function extractUnit(value: string): string {
  if (!value) return "";
  const match = value.match(/\d[\d.,\s]*([a-zA-Z]+)/);
  return match ? match[1].toLowerCase() : "";
}

/**
 * Formata um número com separador de milhar brasileiro.
 * Ex: 12000 → "12.000", 2000 → "2.000"
 */
export function formatNumber(n: number): string {
  return n.toLocaleString("pt-BR");
}

/**
 * Dado um valor de spec (string), tenta formatar como range ou valor único.
 * Suporta formatos como:
 *   - "1600 mm" → "1.600 mm"
 *   - "1600 a 5400 mm" → "1.600 mm a 5.400 mm"
 *   - "1500/2000 kg" → "1.500 kg a 2.000 kg"
 *   - "5.5/6 km/h" → "5,5 km/h a 6 km/h"
 *   - "Refer to mast specification" → retorna como está
 */
export function formatSpecValue(value: string): string {
  if (!value) return value;

  // Detecta padrão "X/Y unidade" como range (ex: "1500/2000 kg", "5.5/6 km/h")
  const slashRange = value.match(/^([\d.,]+)\s*\/\s*([\d.,]+)\s*([a-zA-Z/]+.*)?$/);
  if (slashRange) {
    const n1 = parseFloat(slashRange[1].replace(",", "."));
    const n2 = parseFloat(slashRange[2].replace(",", "."));
    const unit = (slashRange[3] ?? "").trim();
    if (!isNaN(n1) && !isNaN(n2)) {
      const fmt1 = n1 % 1 === 0 ? formatNumber(n1) : n1.toLocaleString("pt-BR");
      const fmt2 = n2 % 1 === 0 ? formatNumber(n2) : n2.toLocaleString("pt-BR");
      return unit ? `${fmt1} ${unit} a ${fmt2} ${unit}` : `${fmt1} a ${fmt2}`;
    }
  }

  // Detecta padrão "X a Y unidade" (já é range textual)
  const textRange = value.match(/^([\d.,]+)\s*(?:a|–|-)\s*([\d.,]+)\s*([a-zA-Z]+.*)?$/i);
  if (textRange) {
    const n1 = parseFloat(textRange[1].replace(",", "."));
    const n2 = parseFloat(textRange[2].replace(",", "."));
    const unit = (textRange[3] ?? "").trim();
    if (!isNaN(n1) && !isNaN(n2)) {
      const fmt1 = n1 % 1 === 0 ? formatNumber(n1) : n1.toLocaleString("pt-BR");
      const fmt2 = n2 % 1 === 0 ? formatNumber(n2) : n2.toLocaleString("pt-BR");
      return unit ? `${fmt1} ${unit} a ${fmt2} ${unit}` : `${fmt1} a ${fmt2}`;
    }
  }

  // Detecta valor único numérico com unidade (ex: "2000 kg", "12000 mm")
  const singleVal = value.match(/^([\d.,]+)\s*([a-zA-Z]+.*)$/);
  if (singleVal) {
    const n = parseFloat(singleVal[1].replace(",", "."));
    const unit = singleVal[2].trim();
    if (!isNaN(n) && n > 999) {
      // Formata com separador de milhar apenas para números grandes
      const fmt = n % 1 === 0 ? formatNumber(n) : n.toLocaleString("pt-BR");
      return `${fmt} ${unit}`;
    }
  }

  return value;
}

/**
 * Retorna as specs de destaque de um produto: Altura de Elevação e Capacidade de Carga.
 * Formata os valores com range quando aplicável.
 */
export interface HighlightSpec {
  label: string;
  value: string;
  icon: "elevation" | "capacity" | "speed" | "voltage";
}

export function getHighlightSpecs(specs: Record<string, string>): HighlightSpec[] {
  const highlights: HighlightSpec[] = [];

  // Procura por chaves relacionadas a elevação
  const elevationKeys = ["Altura de Elevação", "Altura de elevação", "Elevação", "Altura Máxima", "Altura maxima", "Max Lift Height", "Lift Height"];
  for (const key of elevationKeys) {
    if (specs[key]) {
      highlights.push({ label: "Altura de Elevação", value: formatSpecValue(specs[key]), icon: "elevation" });
      break;
    }
  }

  // Procura por chaves relacionadas a capacidade
  const capacityKeys = ["Capacidade de Carga", "Capacidade", "Carga Nominal", "Capacidade Nominal", "Load Capacity", "Rated Capacity"];
  for (const key of capacityKeys) {
    if (specs[key]) {
      highlights.push({ label: "Capacidade de Carga", value: formatSpecValue(specs[key]), icon: "capacity" });
      break;
    }
  }

  // Velocidade (opcional)
  const speedKeys = ["Velocidade de Translação", "Velocidade", "Travel Speed", "Speed"];
  for (const key of speedKeys) {
    if (specs[key]) {
      highlights.push({ label: "Velocidade", value: formatSpecValue(specs[key]), icon: "speed" });
      break;
    }
  }

  // Tensão (opcional)
  const voltageKeys = ["Tensão da Bateria", "Tensão", "Voltage", "Battery Voltage"];
  for (const key of voltageKeys) {
    if (specs[key]) {
      highlights.push({ label: "Tensão", value: formatSpecValue(specs[key]), icon: "voltage" });
      break;
    }
  }

  return highlights;
}

/**
 * Formata todas as specs de um produto, aplicando formatação de range onde aplicável.
 */
export function formatAllSpecs(specs: Record<string, string>): Array<{ key: string; value: string }> {
  return Object.entries(specs).map(([key, value]) => ({
    key,
    value: formatSpecValue(value),
  }));
}
