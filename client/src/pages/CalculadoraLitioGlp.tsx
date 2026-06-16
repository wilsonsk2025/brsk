import PublicLayout from "@/components/PublicLayout";
import ResourceGate from "@/components/ResourceGate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useState, useMemo } from "react";
import { MessageCircle, Zap, Flame, TrendingUp } from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Usei a calculadora Lítio vs GLP e quero saber mais sobre as baterias A1 Lithium.")}`;

export default function CalculadoraLitioGlp() {
  const [maquinas, setMaquinas] = useState([5]);
  const [horasDia, setHorasDia] = useState([8]);
  const [diasAno, setDiasAno] = useState([250]);
  const [precoGlp, setPrecoGlp] = useState([120]);

  const calc = useMemo(() => {
    const m = maquinas[0];
    const h = horasDia[0];
    const d = diasAno[0];
    const pg = precoGlp[0];

    // GLP: ~1 cilindro de 13kg a cada 8h de operação, ~R$120/cilindro
    const cilindrosPorMaquinaAno = (h / 8) * d;
    const custoGlpAnual = cilindrosPorMaquinaAno * pg * m;

    // Manutenção GLP: ~R$2.500/máquina/ano (troca de filtros, reguladores, etc.)
    const manutGlpAnual = 2500 * m;

    // Lítio: energia elétrica ~R$0.80/kWh, ~15kWh por turno de 8h
    const custoEnergiaAnual = 15 * (h / 8) * d * 0.80 * m;

    // Manutenção lítio: ~R$800/máquina/ano (sem troca de bateria por 8 anos)
    const manutLitioAnual = 800 * m;

    // Produtividade: lítio não perde potência, GLP perde ~15% no fim do cilindro
    const ganhoProduAnual = custoGlpAnual * 0.12; // estimativa de ganho por produtividade

    const totalGlp = custoGlpAnual + manutGlpAnual;
    const totalLitio = custoEnergiaAnual + manutLitioAnual;
    const economiaAnual = totalGlp - totalLitio;
    const economia5anos = economiaAnual * 5;

    // Payback: bateria lítio ~R$18.000/máquina
    const investLitio = 18000 * m;
    const paybackMeses = economiaAnual > 0 ? Math.round((investLitio / economiaAnual) * 12) : 0;

    return { totalGlp, totalLitio, economiaAnual, economia5anos, paybackMeses, custoGlpAnual, custoEnergiaAnual };
  }, [maquinas, horasDia, diasAno, precoGlp]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <ResourceGate resourceId="litio-vs-glp">
    <PublicLayout title="Calculadora Lítio vs GLP" description="Compare os custos operacionais de baterias de lítio A1 versus motores GLP.">
      <section className="bg-[#0b0f19] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <Badge className="bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30 font-semibold mb-4">A1 Lithium · Calculadora ROI</Badge>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Lítio vs <span className="text-[#D32F2F]">GLP</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Descubra quanto sua empresa economiza ao migrar para baterias de lítio A1. Cálculo baseado em dados reais de operação.
          </p>
        </div>
      </section>

      <section className="sk-section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Inputs */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 mb-6">Parâmetros da Operação</h2>
              <div className="space-y-8">
                {[
                  { label: "Número de empilhadeiras", value: maquinas, set: setMaquinas, min: 1, max: 50, step: 1, unit: "máquinas" },
                  { label: "Horas de operação/dia", value: horasDia, set: setHorasDia, min: 4, max: 24, step: 1, unit: "h/dia" },
                  { label: "Dias de operação/ano", value: diasAno, set: setDiasAno, min: 100, max: 365, step: 5, unit: "dias" },
                  { label: "Custo do cilindro GLP (13kg)", value: precoGlp, set: setPrecoGlp, min: 60, max: 250, step: 5, unit: "R$" },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-3">
                      <span className="font-semibold text-gray-700">{s.label}</span>
                      <span className="font-mono-tech font-bold text-[#D32F2F]">{s.unit === "R$" ? `R$ ${s.value[0]}` : `${s.value[0]} ${s.unit}`}</span>
                    </div>
                    <Slider min={s.min} max={s.max} step={s.step} value={s.value} onValueChange={s.set} />
                    <div className="flex justify-between text-xs text-gray-400 mt-1"><span>{s.min}</span><span>{s.max}</span></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {/* Comparison cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame size={18} className="text-orange-500" />
                    <span className="font-bold text-orange-700 text-sm">GLP / Ano</span>
                  </div>
                  <div className="text-2xl font-black text-orange-600 font-mono-tech">{fmt(calc.totalGlp)}</div>
                  <div className="text-xs text-orange-400 mt-1">Combustível + manutenção</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={18} className="text-[#10b981]" />
                    <span className="font-bold text-[#10b981] text-sm">Lítio / Ano</span>
                  </div>
                  <div className="text-2xl font-black text-[#10b981] font-mono-tech">{fmt(calc.totalLitio)}</div>
                  <div className="text-xs text-emerald-400 mt-1">Energia + manutenção</div>
                </div>
              </div>

              {/* Main savings */}
              <div className="bg-[#0b0f19] rounded-2xl p-8 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={20} className="text-[#10b981]" />
                  <span className="text-gray-400 text-sm font-semibold">Economia Anual Estimada</span>
                </div>
                <div className="text-5xl font-black font-mono-tech text-[#10b981] mb-1">{fmt(calc.economiaAnual)}</div>
                <div className="text-gray-400 text-sm mb-6">por ano com baterias de lítio A1</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Economia em 5 anos</div>
                    <div className="text-xl font-black text-white font-mono-tech">{fmt(calc.economia5anos)}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">Payback estimado</div>
                    <div className="text-xl font-black text-white font-mono-tech">{calc.paybackMeses} meses</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#10b981] rounded-2xl p-6 text-white text-center">
                <p className="font-semibold mb-1">Quer uma proposta personalizada A1 Lithium?</p>
                <p className="text-white/80 text-sm mb-4">Nossos especialistas calculam o ROI exato para sua frota.</p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-white text-[#10b981] hover:bg-gray-50 font-bold gap-2">
                    <MessageCircle size={16} /> Solicitar Proposta A1
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
    </ResourceGate>
  );
}
