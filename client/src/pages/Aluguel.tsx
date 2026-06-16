import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  Wrench,
  Shield,
  Truck,
  Zap,
  RefreshCw,
  Users,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre locação de empilhadeiras.")}`;

const equipTypes = [
  {
    icon: Zap,
    title: "Retráteis",
    desc: "Operação em corredores estreitos com alta capacidade de elevação. Ideal para armazéns com alta densidade.",
    specs: ["Corredor: 2,8m", "Altura: até 7m", "Cap.: 1,2 a 2,5t"],
    color: "#D32F2F",
  },
  {
    icon: RefreshCw,
    title: "Pantográficas",
    desc: "Sistema pantográfico para alcançar grandes alturas com estabilidade e precisão máximas.",
    specs: ["Corredor: 3,1m", "Altura: até 7m", "Double-Deep"],
    color: "#3b82f6",
  },
  {
    icon: ArrowRight,
    title: "Trilaterais VNA",
    desc: "Especialidade SK. Corredores de 1,6m com garfos giratórios para máxima verticalização.",
    specs: ["Corredor: 1,6m", "Altura: até 12m", "MiMA exclusivo"],
    color: "#10b981",
  },
  {
    icon: Truck,
    title: "Contrabalançadas",
    desc: "Empilhadeiras versáteis para operações internas e externas. Elétricas e a GLP.",
    specs: ["Corredor: 4,0m", "Cap.: 1 a 7t", "Elétrica/GLP"],
    color: "#f59e0b",
  },
  {
    icon: Shield,
    title: "Patoladas",
    desc: "Para operação exclusiva com paletes abertos. Alta estabilidade e manobrabilidade.",
    specs: ["Corredor: 2,3m", "Cap.: 1 a 2t", "Elétrica"],
    color: "#8b5cf6",
  },
  {
    icon: Users,
    title: "Paleteiras",
    desc: "Movimentação horizontal de paletes. Elétricas e manuais para complementar operações.",
    specs: ["Horizontal", "Cap.: até 2t", "Elétrica/Manual"],
    color: "#06b6d4",
  },
];

const includes = [
  "Manutenção preventiva inclusa",
  "Suporte técnico SK dedicado",
  "Substituição em caso de pane",
  "Contrato mensal com fidelidade variável",
  "Relatório de uso e performance",
  "Treinamento operacional inicial",
];

const steps = [
  { n: "01", title: "Diagnóstico", desc: "Avaliamos sua operação, layout do armazém e necessidades específicas de movimentação." },
  { n: "02", title: "Proposta", desc: "Apresentamos o equipamento ideal com especificações técnicas e condições de locação." },
  { n: "03", title: "Contrato", desc: "Contrato mensal flexível, sem burocracia. Entrega e instalação pela SK." },
  { n: "04", title: "Operação", desc: "Equipamento em operação com suporte técnico contínuo e manutenção preventiva." },
];

export default function Aluguel() {
  return (
    <PublicLayout
      title="Locação de Empilhadeiras"
      description="Locação mensal de empilhadeiras elétricas de alto rendimento. Retráteis, trilaterais VNA, pantográficas e mais. Raio de 600km de Jundiaí SP."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 30% 50%, #D32F2F 0%, transparent 60%)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="max-w-3xl">
            <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-6">
              Locação Mensal · Raio 600km
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Locação de<br /><span className="text-[#D32F2F]">Alta Performance</span>
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed mb-8">
              Frota elétrica de alto rendimento com manutenção inclusa. Sem imobilização de capital, sem risco de obsolescência — apenas performance máxima para sua operação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={18} className="mr-2" />
                Solicitar Proposta
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/calculadora-espaco">Calculadora de Espaço</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "1–7t", label: "Capacidades disponíveis" },
              { n: "600km", label: "Raio de atendimento" },
              { n: "Mensal", label: "Modalidade de contrato" },
              { n: "24h", label: "Suporte de emergência" },
            ].map((m) => (
              <div key={m.label}>
                <div className="text-3xl font-black text-[#D32F2F] mb-1">{m.n}</div>
                <div className="text-gray-500 text-sm">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tipos de Equipamento */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">Frota Disponível</Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Equipamentos para Cada Operação
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Da paleteira ao trilateral VNA — temos o equipamento certo para maximizar a eficiência da sua operação logística.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipTypes.map((eq) => (
              <div key={eq.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${eq.color}15` }}>
                  <eq.icon size={28} style={{ color: eq.color }} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{eq.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{eq.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {eq.specs.map((s) => (
                    <span key={s} className="text-xs font-medium px-3 py-1 rounded-full" style={{ backgroundColor: `${eq.color}15`, color: eq.color }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O que está incluso */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-white/10 text-white border-white/20 mb-6">Tudo Incluso</Badge>
              <h2 className="text-4xl font-black text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Locação Completa,<br />Sem Surpresas
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Nosso contrato de locação inclui tudo que você precisa para operar com tranquilidade. Sem custos ocultos, sem burocracia.
              </p>
              <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={18} className="mr-2" />
                Solicitar Proposta
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {includes.map((item) => (
                <div key={item} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                  <CheckCircle2 size={20} className="text-[#10b981] flex-shrink-0" />
                  <span className="text-white text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">Processo</Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Como Funciona a Locação
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.n} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-100 z-0" style={{ width: "calc(100% - 2rem)" }} />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full bg-[#D32F2F]/10 flex items-center justify-center mb-5">
                    <span className="text-[#D32F2F] font-black text-lg">{step.n}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#D32F2F]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Pronto para Otimizar sua Operação?
          </h2>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto">
            Fale com nossa equipe e receba uma proposta personalizada em até 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#D32F2F] hover:bg-gray-100 font-bold px-8" onClick={() => window.open(WA_URL, "_blank")}>
              <MessageCircle size={18} className="mr-2" />
              WhatsApp Agora
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link href="/contato">
                Formulário de Contato
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
