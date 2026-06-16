import PublicLayout from "@/components/PublicLayout";
import ResourceGate from "@/components/ResourceGate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useState, useMemo } from "react";
import { MessageCircle, BarChart3 } from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Usei a calculadora de espaço no site e gostaria de uma consultoria personalizada.")}`;

const equipamentos = [
  { id: "contrabalancada", label: "Contrabalançada", corredor: 4.0, altMax: 4, doubleDeep: false, color: "#D32F2F" },
  { id: "patolada", label: "Patolada", corredor: 2.3, altMax: 3, doubleDeep: false, color: "#f59e0b" },
  { id: "retratil", label: "Retrátil Standard", corredor: 2.8, altMax: 7, doubleDeep: false, color: "#3b82f6" },
  { id: "pantografica", label: "Pantográfica (Double-Deep)", corredor: 3.1, altMax: 7, doubleDeep: true, color: "#8b5cf6" },
  { id: "trilateral", label: "Trilateral VNA (MiMA)", corredor: 1.6, altMax: 12, doubleDeep: false, color: "#10b981" },
];

function calcPositions(largura: number, comprimento: number, altura: number, eq: typeof equipamentos[0]) {
  const paleteLargura = 1.0;
  const paleteComp = 1.2;
  const altPalete = 1.5;
  const folga = 0.1;

  const altPorNivel = altPalete + folga;
  const niveis = Math.min(eq.altMax, Math.floor((altura - 0.5) / altPorNivel));

  const profundidade = eq.doubleDeep ? paleteComp * 2 + 0.1 : paleteComp;
  const larguraRack = paleteLargura + 0.1;

  // Número de corredores e racks
  const unidadeLayout = eq.corredor + profundidade * 2;
  const numCorredores = Math.floor(largura / unidadeLayout);
  const paletesLargura = numCorredores * 2 * (eq.doubleDeep ? 2 : 1);
  const paletesComp = Math.floor(comprimento / larguraRack);

  return Math.max(0, paletesLargura * paletesComp * niveis);
}

export default function CalculadoraEspaco() {
  const [largura, setLargura] = useState([40]);
  const [comprimento, setComprimento] = useState([60]);
  const [altura, setAltura] = useState([8]);
  const [selected, setSelected] = useState("contrabalancada");

  const results = useMemo(() =>
    equipamentos.map(eq => ({
      ...eq,
      positions: calcPositions(largura[0], comprimento[0], altura[0], eq),
    })).sort((a, b) => b.positions - a.positions),
    [largura, comprimento, altura]
  );

  const selectedEq = equipamentos.find(e => e.id === selected)!;
  const selectedResult = results.find(r => r.id === selected)!;
  const baseResult = results.find(r => r.id === "contrabalancada")!;
  const gain = baseResult.positions > 0 ? Math.round(((selectedResult.positions - baseResult.positions) / baseResult.positions) * 100) : 0;

  return (
    <ResourceGate resourceId="calculadora-espaco">
    <PublicLayout title="Calculadora de Espaço" description="Calcule o ganho de posições de paletes com diferentes equipamentos SK.">
      <section className="bg-[#0b0f19] py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-4">Ferramenta Exclusiva SK</Badge>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Calculadora de <span className="text-[#D32F2F]">Espaço</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Informe as dimensões do seu galpão e descubra quantas posições de paletes você pode ganhar com o equipamento certo.
          </p>
        </div>
      </section>

      <section className="sk-section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Controls */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 mb-6">Dimensões do Galpão</h2>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-gray-700">Largura útil</span>
                    <span className="font-mono-tech font-bold text-[#D32F2F]">{largura[0]}m</span>
                  </div>
                  <Slider min={15} max={120} step={5} value={largura} onValueChange={setLargura} className="w-full" />
                  <div className="flex justify-between text-xs text-gray-400 mt-1"><span>15m</span><span>120m</span></div>
                </div>
                <div>
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-gray-700">Comprimento útil</span>
                    <span className="font-mono-tech font-bold text-[#D32F2F]">{comprimento[0]}m</span>
                  </div>
                  <Slider min={20} max={200} step={5} value={comprimento} onValueChange={setComprimento} className="w-full" />
                  <div className="flex justify-between text-xs text-gray-400 mt-1"><span>20m</span><span>200m</span></div>
                </div>
                <div>
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-gray-700">Pé-direito livre</span>
                    <span className="font-mono-tech font-bold text-[#D32F2F]">{altura[0]}m</span>
                  </div>
                  <Slider min={5} max={18} step={0.5} value={altura} onValueChange={setAltura} className="w-full" />
                  <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5m</span><span>18m</span></div>
                </div>
              </div>

              <h3 className="text-lg font-black text-gray-900 mt-8 mb-4">Equipamento de Referência</h3>
              <div className="grid grid-cols-1 gap-2">
                {equipamentos.map(eq => (
                  <button
                    key={eq.id}
                    onClick={() => setSelected(eq.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border-2 text-left transition-all ${selected === eq.id ? 'border-[#D32F2F] bg-red-50' : 'border-gray-100 hover:border-gray-200'}`}
                  >
                    <span className="font-semibold text-sm text-gray-800">{eq.label}</span>
                    <span className="text-xs text-gray-400">Corredor {eq.corredor}m</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {/* Main result */}
              <div className="bg-[#0b0f19] rounded-2xl p-8 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 size={20} className="text-[#D32F2F]" />
                  <span className="text-gray-400 font-semibold text-sm">Resultado para: {selectedEq.label}</span>
                </div>
                <div className="text-6xl font-black font-mono-tech text-white mb-2">
                  {selectedResult.positions.toLocaleString("pt-BR")}
                </div>
                <div className="text-gray-400 mb-4">posições de paletes estimadas</div>
                {gain !== 0 && (
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${gain > 0 ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-red-500/20 text-red-400'}`}>
                    {gain > 0 ? `+${gain}% vs. Contrabalançada` : `${gain}% vs. Contrabalançada`}
                  </div>
                )}
              </div>

              {/* All results */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-black text-gray-900 mb-4">Comparativo Completo</h3>
                <div className="space-y-3">
                  {results.map((r, i) => {
                    const pct = results[0].positions > 0 ? (r.positions / results[0].positions) * 100 : 0;
                    return (
                      <div key={r.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-gray-700">{r.label}</span>
                          <span className="font-mono-tech font-bold" style={{ color: r.color }}>{r.positions.toLocaleString("pt-BR")} pos.</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: r.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#D32F2F] rounded-2xl p-6 text-white text-center">
                <p className="font-semibold mb-3">Quer uma análise personalizada do seu galpão?</p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-white text-[#D32F2F] hover:bg-gray-50 font-bold gap-2">
                    <MessageCircle size={16} /> Falar com Especialista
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
