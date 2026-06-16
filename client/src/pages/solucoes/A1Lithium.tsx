import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Battery,
  Zap,
  TrendingUp,
  ShieldCheck,
  Clock,
  Leaf,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre as baterias A1 Lithium para empilhadeiras.")}`;

const VANTAGENS = [
  { icon: Zap, title: "Carregamento Rápido", desc: "Carga completa em 1 a 2 horas. Oportunidade de carga parcial sem dano à bateria — ideal para operações em múltiplos turnos.", color: "#f59e0b" },
  { icon: Clock, title: "Vida Útil Superior", desc: "Mais de 3.000 ciclos de carga/descarga — 3x mais que baterias chumbo-ácido. Menor custo total de propriedade.", color: "#3b82f6" },
  { icon: TrendingUp, title: "Performance Constante", desc: "Tensão estável durante toda a descarga. Sem queda de performance ao longo do turno — diferente das baterias convencionais.", color: "#10b981" },
  { icon: Leaf, title: "Zero Emissões", desc: "Sem gases tóxicos durante a operação ou carregamento. Ideal para ambientes fechados como câmaras frias e armazéns.", color: "#22c55e" },
  { icon: ShieldCheck, title: "BMS Inteligente", desc: "Battery Management System integrado que monitora temperatura, tensão e corrente em tempo real, prevenindo falhas.", color: "#8b5cf6" },
  { icon: BarChart3, title: "Menor Custo Operacional", desc: "Sem necessidade de sala de cargas dedicada, sem troca de baterias, sem manutenção de eletrólito. Economia real.", color: "#D32F2F" },
];

const COMPARATIVO = [
  { spec: "Vida útil (ciclos)", litio: "3.000+", chumbo: "800 a 1.200" },
  { spec: "Tempo de carga completa", litio: "1 a 2 horas", chumbo: "8 a 10 horas" },
  { spec: "Carga parcial", litio: "Sem dano", chumbo: "Prejudica a bateria" },
  { spec: "Manutenção", litio: "Zero", chumbo: "Mensal (eletrólito)" },
  { spec: "Sala de cargas", litio: "Não necessária", chumbo: "Obrigatória" },
  { spec: "Gases tóxicos", litio: "Nenhum", chumbo: "Hidrogênio (H₂)" },
  { spec: "Peso", litio: "30% mais leve", chumbo: "Base 100%" },
  { spec: "Temperatura de operação", litio: "-20°C a +60°C", chumbo: "0°C a +40°C" },
];

const APLICACOES = [
  { name: "Câmaras Frias", desc: "Performance garantida até -20°C. Sem perda de capacidade em ambientes refrigerados.", icon: "❄️" },
  { name: "Múltiplos Turnos", desc: "Carga rápida nos intervalos. Sem necessidade de bateria reserva ou troca.", icon: "🔄" },
  { name: "Armazéns Fechados", desc: "Zero emissão de gases. Operação segura em ambientes sem ventilação forçada.", icon: "🏭" },
  { name: "E-commerce / Fulfillment", desc: "Alta demanda com baixo tempo de inatividade. Carregamento de oportunidade.", icon: "📦" },
];

export default function SolucaoA1() {
  return (
    <PublicLayout
      title="A1 Lithium — Baterias de Lítio para Empilhadeiras"
      description="Baterias de lítio A1 para empilhadeiras elétricas. Carregamento rápido, vida útil 3x maior, zero manutenção. SK Empilhadeiras — distribuidor oficial A1."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `radial-gradient(ellipse at 30% 70%, #f59e0b 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #78350f 0%, transparent 50%)` }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="max-w-3xl">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 font-semibold mb-6 text-sm">
              Distribuidor Oficial A1 · Braço de Importação do Grupo SK
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              A1 Lithium<br /><span className="text-amber-400">Energia Inteligente</span>
            </h1>
            <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-2xl">
              Baterias de lítio de última geração para empilhadeiras elétricas. Carregamento em 1 hora, vida útil 3x maior, zero manutenção e performance constante em qualquer turno.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 h-14 text-base" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={20} className="mr-2" />Solicitar Proposta
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 text-base" asChild>
                <Link href="/calculadora-litio-glp"><BarChart3 size={18} className="mr-2" />Calcular ROI vs GLP</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="py-10 bg-amber-500">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: "3.000+", label: "Ciclos de Vida Útil" },
              { value: "1-2h", label: "Carga Completa" },
              { value: "0", label: "Manutenção Necessária" },
              { value: "-20°C", label: "Operação em Câmara Fria" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-black mb-1">{item.value}</div>
                <div className="text-amber-100 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">Por que Lítio?</Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              6 Razões para Migrar para Lítio
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              A tecnologia de lítio não é apenas uma moda — é uma evolução que reduz custos, aumenta produtividade e elimina riscos operacionais.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VANTAGENS.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white rounded-2xl border border-gray-100 p-7 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: `${v.color}15` }}>
                    <Icon size={24} style={{ color: v.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparativo */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 mb-4">Comparativo Técnico</Badge>
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Lítio vs Chumbo-Ácido</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Os números falam por si. Veja por que a tecnologia de lítio é a escolha certa para operações modernas.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 bg-white/10 px-6 py-4 text-xs font-bold uppercase tracking-wide">
                <span className="text-gray-400">Especificação</span>
                <span className="text-center text-gray-400">Chumbo-Ácido</span>
                <span className="text-center text-amber-400">A1 Lithium</span>
              </div>
              {COMPARATIVO.map((row, i) => (
                <div key={row.spec} className={`grid grid-cols-3 px-6 py-4 text-sm border-t border-white/5 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                  <span className="text-gray-400 text-xs">{row.spec}</span>
                  <span className="text-center text-gray-500 text-xs">{row.chumbo}</span>
                  <span className="text-center text-amber-400 font-bold text-xs">{row.litio}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl">
              <div className="flex items-start gap-4">
                <Battery size={24} className="text-amber-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-amber-300 mb-2">ROI em até 3 anos</h4>
                  <p className="text-gray-400 text-sm">Apesar do investimento inicial maior, a bateria de lítio se paga em 2 a 3 anos pela eliminação de custos de manutenção, sala de cargas, baterias reserva e paradas operacionais. Use nossa calculadora para simular seu caso.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-10" asChild>
              <Link href="/calculadora-litio-glp"><BarChart3 size={18} className="mr-2" />Calcular meu ROI</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Aplicações */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">Aplicações Ideais</Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Onde o Lítio Faz Diferença</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {APLICACOES.map((app) => (
              <div key={app.name} className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all duration-300 text-center">
                <div className="text-4xl mb-4">{app.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{app.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atenção: Compatibilidade */}
      <section className="py-12 bg-amber-50 border-y border-amber-200">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-start gap-6">
            <AlertTriangle size={32} className="text-amber-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Importante: Verificação de Compatibilidade</h3>
              <p className="text-gray-600 leading-relaxed">
                A substituição de bateria chumbo-ácido por lítio requer verificação de compatibilidade do equipamento com o carregador do equipamento a ser aplicado. A SK realiza essa análise gratuitamente .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre A1 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">Sobre a A1</Badge>
              <h2 className="text-4xl font-black text-gray-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                A1 Lithium Battery: O braço de<br /><span className="text-amber-500">Baterias de Lítio do Grupo A1 equipamentos</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                A A1 Lithium Battery é uma divisão do Grupo A1 equipamentos, especializada em importação e distribuição de baterias de lítio para movimentação de materiais. Com acesso direto aos melhores fabricantes asiáticos, a A1 oferece tecnologia de ponta com suporte técnico local.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                A SK Empilhadeiras é o distribuidor oficial A1 para o mercado brasileiro, combinando a expertise em empilhadeiras com a tecnologia de lítio para oferecer soluções completas de eletrificação de frotas.
              </p>
              <div className="space-y-3">
                {[
                  "Importação direta com certificação",
                  "Garantia de 2 anos na bateria",
                  "BMS com monitoramento remoto disponível",
                  "Suporte técnico especializado em lítio",
                  "Entrega para todo o Brasil",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden" style={{ minHeight: 420 }}>
              <img
                src="/manus-storage/fabricaA1_a2cb25d2.png"
                alt="Fábrica A1 Lithium Battery — Innovation for the Future"
                className="w-full h-full object-cover"
                style={{ minHeight: 420 }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-bold text-sm">A1 Lithium Battery</p>
                <p className="text-amber-300 text-xs">Innovation for the Future</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Pronto para eliminar a<br /><span className="text-amber-400">manutenção de baterias?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Solicite uma análise gratuita de compatibilidade e receba uma proposta personalizada com simulação de ROI para sua frota.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-10 h-14 text-base" onClick={() => window.open(WA_URL, "_blank")}>
              <MessageCircle size={20} className="mr-2" />Análise Gratuita de Compatibilidade
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 text-base" asChild>
              <Link href="/calculadora-litio-glp"><BarChart3 size={18} className="mr-2" />Calcular ROI</Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
