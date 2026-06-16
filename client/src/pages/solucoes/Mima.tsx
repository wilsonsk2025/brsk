import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { Link } from "wouter";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Ruler,
  ArrowUpFromLine,
  TrendingUp,
  Layers,
  Cpu,
  ShieldCheck,
  Calculator,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre as empilhadeiras MiMA VNA/Trilateral para corredores estreitos.")}`;

const TIPOS = [
  {
    name: "Trilateral VNA",
    desc: "Garfos que giram lateralmente para acessar ambos os lados do corredor sem mover o equipamento. Operação em corredores de 1,6m a 1,8m.",
    specs: ["Corredor mínimo: 1,6m a 1,8m", "Elevação: 5.000 mm a 12.500 mm", "Capacidade: 1.000 a 2.000 kg"],
    icon: Layers,
    highlight: true,
  },
  {
    name: "Retrátil MiMA",
    desc: "Mastro retrátil de alta performance para corredores de 2,5m a 3m. Ideal para operações que exigem alta verticalização com flexibilidade de corredor.",
    specs: ["Corredor: 2,5m a 3m", "Elevação: 3.000 mm a 12.000 mm", "Capacidade: 1.000 a 2.500 kg"],
    icon: ArrowUpFromLine,
    highlight: false,
  },
  {
    name: "Pantográfica MiMA",
    desc: "Sistema pantográfico para alcançar grandes alturas com estabilidade superior. Perfeita para armazéns com pé-direito acima de 10m.",
    specs: ["Elevação: até 10.500 mm", "Capacidade: 1.000 a 2.000 kg", "Alta estabilidade em altura"],
    icon: TrendingUp,
    highlight: false,
  },
];

// Linha completa de produtos MiMA com imagens reais
const MIMA_PRODUCTS = [
  {
    name: "Trilateral VNA",
    subtitle: "Narrow Aisle Forklift",
    desc: "Garfos que giram 90° para operar em corredores de 1,6m. Elevação até 12.500mm. A solução definitiva para máxima densidade de estocagem.",
    specs: ["Corredor: 1,6m a 1,8m", "Elevação: até 12.500mm", "Capacidade: 1.000 a 2.000 kg"],
    img: "/manus-storage/mima-narrow-aisle_38bff47d.png",
    badge: "Carro-chefe VNA",
    badgeColor: "#C8102E",
    path: "/modelos/mima/trilateral-vna",
  },
  {
    name: "Multidirecional",
    subtitle: "Side Loader / 4-Way",
    desc: "Movimentação em 4 direções para cargas longas (perfis, tubos, madeiras). Ideal para corredores estreitos com cargas que não cabem em empilhadeiras convencionais.",
    specs: ["Movimentação 4 direções", "Cargas longas e volumosas", "Capacidade: até 5.000 kg"],
    img: "/manus-storage/mima-multidirectional_5f177aa4.png",
    badge: "Side Loader",
    badgeColor: "#7c3aed",
    path: "/modelos/mima/multidirecional",
  },
  {
    name: "Articulada",
    subtitle: "Articulated Forklift",
    desc: "Garfo articulado que dobra para operar em corredores estreitos sem precisar de trilhos guia. Versátil para operações internas e externas.",
    specs: ["Corredor: 2,0m a 2,5m", "Sem trilhos guia", "Uso interno e externo"],
    img: "/manus-storage/mima-articulated_89e7963b.png",
    badge: "Versátil",
    badgeColor: "#d97706",
    path: "/modelos/mima/articulada",
  },
  {
    name: "Contrabalançada Elétrica",
    subtitle: "Electric Counterbalance",
    desc: "Contrabalançada 100% elétrica para operações internas e externas. Versões 3 e 4 rodas. Tecnologia de bateria de lítio compatível.",
    specs: ["3 e 4 rodas", "Capacidade: 1.500 a 8.000 kg", "Elétrica / Lítio"],
    img: "/manus-storage/mima-counterbalance_132051ad.png",
    badge: "Elétrica",
    badgeColor: "#059669",
    path: "/modelos/mima/contrabalancada",
  },
  {
    name: "Rebocador",
    subtitle: "Tow Tractor",
    desc: "Rebocadores elétricos para movimentação de trens logísticos (milk run) em fábricas e armazéns. Alta força de tração, baixo custo operacional.",
    specs: ["Força de tração: até 100.000 kg", "Elétrico / AGV", "Milk run industrial"],
    img: "/manus-storage/mima-tow-tractor_69511ca7.png",
    badge: "Milk Run",
    badgeColor: "#0891b2",
    path: "/modelos/mima/rebocador",
  },
];

const COMPARATIVO = [
  { label: "Largura de corredor", convencional: "3,5m a 4,5m", trilateral: "1,6m a 1,8m" },
  { label: "Posições por m²", convencional: "Base 100%", trilateral: "+40% a +60%" },
  { label: "Altura de operação", convencional: "Até 9m", trilateral: "Até 15m" },
  { label: "Velocidade de picking", convencional: "Moderada", trilateral: "Alta (garfo lateral)" },
  { label: "Custo do m² de armazém", convencional: "Alto", trilateral: "Baixo (mais posições)" },
];

export default function SolucaoMima() {
  return (
    <PublicLayout
      title="MiMA VNA — Soluções para Corredores Estreitos"
      description="Empilhadeiras trilaterais e VNA MiMA para operação em corredores de 1,6m. Máxima densidade de estocagem. SK Empilhadeiras — especialistas em projetos VNA."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(ellipse at 20% 60%, #C8102E 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, #7f0a1e 0%, transparent 50%)` }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 max-w-3xl">
              <Badge className="font-semibold mb-6 text-sm" style={{ backgroundColor: 'rgba(200,16,46,0.2)', color: '#ff8a9a', borderColor: 'rgba(200,16,46,0.3)' }}>
                Especialistas em VNA · Trilaterais · Corredores Estreitos
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                MiMA VNA<br /><span style={{ color: '#ff4d6d' }}>Corredor Estreito</span>
              </h1>
              <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-2xl">
                Empilhadeiras trilaterais que operam em corredores de 1,6m — a solução definitiva para maximizar a densidade de estocagem do seu armazém. A SK é especialista em projetos VNA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-white font-bold px-8 h-14 text-base" style={{ backgroundColor: '#C8102E' }} onClick={() => window.open(WA_URL, "_blank")}>
                  <MessageCircle size={20} className="mr-2" />Consultar Projeto VNA
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 text-base" asChild>
                  <Link href="/calculadora-espaco"><Calculator size={18} className="mr-2" />Calculadora de Espaço</Link>
                </Button>
              </div>
            </div>
            {/* Logo oficial MiMA */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="rounded-2xl p-8 flex items-center justify-center" style={{ backgroundColor: 'white', boxShadow: '0 0 60px rgba(200,16,46,0.2)', minWidth: 240 }}>
                <img src="/manus-storage/logomima_6350e847.png" alt="MiMA — Distribuidora Oficial SK" className="w-44 h-auto" />
              </div>
              <p className="text-gray-400 text-xs text-center">Distribuidora Oficial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destaque numérico */}
      <section className="py-10 bg-emerald-600" style={{backgroundColor: '#b51717'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: "1,6m", label: "Corredor Mínimo" },
              { value: "+50%", label: "Mais Posições de Estoque" },
              { value: "15m", label: "Altura Máxima de Elevação" },
              { value: "VNA", label: "Very Narrow Aisle" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-black mb-1">{item.value}</div>
                <div className="text-red-100 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O que é VNA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="border-0 mb-4" style={{ backgroundColor: 'rgba(200,16,46,0.1)', color: '#C8102E' }}>O que é VNA?</Badge>
              <h2 className="text-4xl font-black text-gray-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Very Narrow Aisle:<br /><span style={{ color: '#C8102E' }}>Mais espaço, mais lucro</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                VNA (Very Narrow Aisle) é um sistema de armazenagem que utiliza corredores de apenas 1,6m a 1,8m de largura — contra os 3,5m a 4,5m de um corredor convencional. Isso significa que o mesmo galpão pode ter até 60% mais posições de estoque.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Para operar em corredores tão estreitos, são necessárias empilhadeiras trilaterais MiMA — equipamentos com garfos que giram 90° lateralmente, permitindo acessar ambos os lados do corredor sem mover o equipamento.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Ruler, label: "Corredor de 1,6m", desc: "Operação precisa em espaços mínimos" },
                  { icon: ArrowUpFromLine, label: "Até 15m", desc: "Máxima verticalização do armazém" },
                  { icon: TrendingUp, label: "+50% posições", desc: "vs. empilhadeira convencional" },
                  { icon: Cpu, label: "Tecnologia MiMA", desc: "Controle eletrônico de precisão" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="bg-gray-50 rounded-xl p-4" style={{ borderLeft: "3px solid #C8102E" }}>
                      <Icon size={20} style={{ color: "#C8102E" }} className="mb-2" />
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{item.label}</h4>
                      <p className="text-gray-500 text-xs">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-[#0b0f19] rounded-3xl p-10">
              <h3 className="text-2xl font-black text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Comparativo de Corredores
              </h3>
              <div className="space-y-0">
                <div className="grid grid-cols-3 gap-2 text-xs font-bold text-gray-400 uppercase tracking-wide pb-3 border-b border-white/10">
                  <span>Especificação</span>
                  <span className="text-center">Convencional</span>
                  <span className="text-center" style={{ color: "#C8102E" }}>Trilateral VNA</span>
                </div>
                {COMPARATIVO.map((row, i) => (
                  <div key={row.label} className={`grid grid-cols-3 gap-2 py-3 text-sm border-b border-white/5 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                    <span className="text-gray-400 text-xs">{row.label}</span>
                    <span className="text-center text-gray-500 text-xs">{row.convencional}</span>
                    <span className="text-center font-bold text-xs" style={{ color: "#C8102E" }}>{row.trilateral}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl" style={{ backgroundColor: "rgba(200,16,46,0.15)", border: "1px solid rgba(200,16,46,0.3)" }}>
                <p className="text-sm text-center font-semibold" style={{ color: "#ff8a9a" }}>
                  O mesmo galpão pode ter até 60% mais posições de estoque com VNA MiMA
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Linha Completa de Produtos MiMA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="mb-4 border-0" style={{ backgroundColor: "rgba(200,16,46,0.1)", color: "#C8102E" }}>Linha Completa MiMA</Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Equipamentos para Cada Operação
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Da trilateral VNA ao rebocador de milk run — a linha MiMA cobre todas as necessidades de movimentação industrial.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MIMA_PRODUCTS.map((prod) => (
              <div
                key={prod.name}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Imagem */}
                <div className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
                  <img
                    src={prod.img}
                    alt={prod.name}
                    className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className="absolute top-3 left-3 text-white text-xs font-bold px-2 py-1 rounded-full"
                    style={{ backgroundColor: prod.badgeColor }}
                  >
                    {prod.badge}
                  </span>
                </div>
                {/* Conteúdo */}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#C8102E" }}>{prod.subtitle}</p>
                  <h3 className="text-lg font-black text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{prod.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">{prod.desc}</p>
                  <div className="space-y-1">
                    {prod.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-2 text-xs">
                        <CheckCircle2 size={12} className="shrink-0" style={{ color: "#C8102E" }} />
                        <span className="text-gray-600 font-mono">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* CTA */}
                <div className="px-5 pb-5 flex flex-col gap-2">
                  <Button
                    size="sm"
                    className="w-full font-bold text-xs h-9"
                    style={{ backgroundColor: "#C8102E", color: "white" }}
                    asChild
                  >
                    <Link href={prod.path}>
                      <ArrowRight size={13} className="mr-1.5" />
                      Ver Detalhes
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full font-bold text-xs h-9 border-red-200 text-red-700 hover:bg-red-50"
                    onClick={() => window.open(WA_URL, "_blank")}
                  >
                    <MessageCircle size={13} className="mr-1.5" />
                    Solicitar Cotação
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" className="font-bold px-10 border-2" style={{ borderColor: "#C8102E", color: "#C8102E", background: "white" }} asChild>
              <Link href="/produtos/mima">Ver Catálogo Completo MiMA<ArrowRight size={16} className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Formulário de Cotação Rápida MiMA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <Badge className="mb-4" style={{ backgroundColor: "#C8102E", color: "white" }}>
              Cotação Gratuita
            </Badge>
            <h2
              className="text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Solicite sua{" "}
              <span style={{ color: "#C8102E" }}>Proposta MiMA VNA</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Preencha o formulário e nossa equipe de especialistas em corredor estreito retorna com uma proposta personalizada. Sem compromisso.
            </p>
          </div>
          <div
            className="rounded-2xl p-8 md:p-10"
            style={{
              border: "1px solid rgba(200,16,46,0.15)",
              boxShadow: "0 4px 40px rgba(200,16,46,0.08)",
              background: "white",
            }}
          >
            <QuickQuoteForm defaultBrand="MiMA" source="solucoes-mima" />
          </div>
        </div>
      </section>

      {/* Projeto VNA */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 mb-4">Projeto Completo</Badge>
              <h2 className="text-4xl font-black text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Projeto VNA<br /><span className="text-emerald-400">do início ao fim</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Implementar VNA não é só comprar uma trilateral. É um projeto que envolve análise do layout, dimensionamento do corredor, especificação do piso, seleção do equipamento e treinamento da equipe. A SK cuida de tudo.
              </p>
              <div className="space-y-4">
                {[
                  { step: "01", title: "Análise do Layout", desc: "Avaliação do galpão, pé-direito, piso e fluxo de operação" },
                  { step: "02", title: "Dimensionamento VNA", desc: "Cálculo de corredores, posições de estoque e ROI do projeto" },
                  { step: "03", title: "Especificação do Equipamento", desc: "Seleção do modelo MiMA ideal para sua operação" },
                  { step: "04", title: "Implantação e Treinamento", desc: "Entrega, comissionamento e treinamento da equipe operacional" },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <span className="text-emerald-400 font-black text-xs">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10">
              <ShieldCheck size={40} className="text-emerald-400 mb-6" />
              <h3 className="text-2xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Por que a SK é a escolha certa para VNA?
              </h3>
              <ul className="space-y-4 mb-8">
                {[
                  "Distribuidor oficial MiMA para soluções de corredor estreito",
                  "Equipe técnica especializada em projetos VNA",
                  "Referências em operações fabris e logísticas",
                  "Suporte técnico pós-implantação",
                  "Peças e manutenção MiMA disponíveis",
                  "Locação de trilaterais para projetos piloto",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="font-bold w-full h-12" style={{ backgroundColor: "#C8102E", color: "white" }} onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={16} className="mr-2" />Solicitar Projeto VNA
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Calculadora — cor MiMA */}
      <section className="py-16" style={{ backgroundColor: "#C8102E" }}>
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Quantas posições você pode ganhar?
          </h2>
          <p className="text-red-100 text-lg mb-8">
            Use nossa calculadora de espaço para simular o ganho de posições de estoque ao migrar para VNA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white font-bold px-8 h-14" style={{ color: "#C8102E" }} asChild>
              <Link href="/calculadora-espaco"><Calculator size={18} className="mr-2" />Calculadora de Espaço</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 h-14" onClick={() => window.open(WA_URL, "_blank")}>
              <MessageCircle size={18} className="mr-2" />Falar com Especialista
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
