import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { Link } from "wouter";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Wrench,
  Package,
  Zap,
  ShieldCheck,
  Truck,
  Settings,
  Star,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre a linha Paletrans. Pode me ajudar?")}`;

// Cores oficiais Paletrans: azul #003087, verde #00A651
// Mescladas com SK: vermelho #D32F2F

// Portfólio completo Paletrans — 5 categorias
const PRODUCT_CATEGORIES = [
  {
    id: "transpalet-manual",
    name: "Transpaletes Manuais",
    subtitle: "Linha TM — O Carrinho Hidráulico Paletrans",
    desc: "Os famosos 'carrinhos hidráulicos' azuis Paletrans — ícone do mercado. Ideais para deslocamentos horizontais de curta distância e operação simples. Disponíveis em múltiplas versões para cada necessidade.",
    icon: Wrench,
    color: "#003087",
    path: "/modelos/paletrans/manual",
    image: "/manus-storage/tm2500-novo_ce048853.webp",
    models: [
      { name: "TM 2500 / TM 3000", desc: "Modelos clássicos com capacidade de 2.500 e 3.000 kg. Rodas de nylon ou poliuretano (simples ou duplas)." },
      { name: "TM Rebaixado", desc: "Para paletes com altura de introdução menor que o padrão. Garfos mais baixos para maior versatilidade." },
      { name: "TM Inox / Galvanizado", desc: "Para indústrias químicas, alimentícias e farmacêuticas. Resistente à corrosão, pode ser lavado." },
      { name: "TM com Balança", desc: "Pesa a carga enquanto a movimenta. Agiliza expedição e conferência sem equipamento adicional." },
    ],
  },
  {
    id: "transpalet-eletrico",
    name: "Transpaletes Elétricos",
    subtitle: "Linhas TE e TEP — Alta Produtividade",
    desc: "Ideais para longas distâncias dentro do galpão. Reduzem o esforço físico do operador e aumentam significativamente a produtividade em operações de médio e alto volume.",
    icon: Zap,
    color: "#003087",
    path: "/modelos/paletrans/transpalet",
    image: "/manus-storage/te25-novo_a8727d70.webp",
    models: [
      { name: "TE 18", desc: "Modelo compacto para descarregamento de caminhões e corredores estreitos. Operador a pé." },
      { name: "TE 25", desc: "Alta capacidade (2.500 kg) com tração elétrica total. Ideal para operações intensas." },
      { name: "TEP 20 / TEP 25", desc: "Alta performance com plataforma para o operador a bordo. Agilizam o transporte em grandes distâncias." },
    ],
  },
  {
    id: "empilhadeira-manual",
    name: "Empilhadeiras Manuais e Semielétricas",
    subtitle: "Linha LM e LE — Elevação Leve",
    desc: "Indicadas para operações leves de elevação onde o uso diário não é contínuo. Ergonomia e durabilidade para complementar qualquer operação logística.",
    icon: Star,
    color: "#00A651",
    path: "/modelos/paletrans/manual",
    image: "/manus-storage/semi-eletrica-pe1016_46de9f80.jpg",
    models: [
      { name: "LM 1016 / LM 1516", desc: "Totalmente manuais (elevação por pedal/alavanca, tração empurrando). Capacidade de 1.000 a 1.500 kg, elevação de 1,6 m." },
      { name: "LE 1026 / LE 1034", desc: "Semielétricas: tração manual, elevação elétrica. Poupam esforço ao subir a carga até 2,6 ou 3,4 metros." },
    ],
  },
  {
    id: "patolada",
    name: "Empilhadeiras Elétricas Patoladas",
    subtitle: "Linha PX e PT — Verticalização em Corredores Estreitos",
    desc: "Excelentes para estoques com estruturas de porta-paletes. Operador a pé ou a bordo de plataforma. As patolas ficam embaixo dos garfos, permitindo trabalhar em corredores mais estreitos.",
    icon: Package,
    color: "#003087",
    path: "/modelos/paletrans/patolada",
    image: "/manus-storage/patolada-pt1625_dcc2fb1b.jpg",
    models: [
      { name: "PX 12 / PX 14", desc: "Patoladas com elevação e tração 100% elétricas. Excelentes para verticalização em corredores estreitos." },
      { name: "PT 16 / PT 25", desc: "Maior capacidade e alcance. Ideais para operações de médio porte com necessidade de maior elevação." },
    ],
  },
  {
    id: "retratil",
    name: "Empilhadeiras Retráteis",
    subtitle: "Linha PR — Topo de Linha para Grandes CDs",
    desc: "O equipamento de referência para grandes centros de distribuição. Rápidas, precisas e projetadas para trabalhar em alturas elevadas e corredores bem estreitos, maximizando o espaço vertical.",
    icon: Settings,
    color: "#00A651",
    path: "/modelos/paletrans/retratil",
    image: "/manus-storage/pr17i-novo_ddee6bb4.webp",
    models: [
      { name: "PR 17i", desc: "Operador sentado, capacidade 1.700 kg. Alcança alturas acima de 9 metros com precisão e segurança." },
      { name: "PR 20i", desc: "Capacidade 2.000 kg com elevação de até 13.000 mm. I-series com tecnologia inteligente de controle." },
    ],
  },
  {
    id: "contrabalancada",
    name: "Empilhadeiras Contrabalançadas",
    subtitle: "Linha PC — Robustez para Uso Interno e Externo",
    desc: "Linha PC para operações internas e externas. Robusta e versátil para diversas aplicações industriais e logísticas. Disponível com bateria de lítio.",
    icon: ShieldCheck,
    color: "#00A651",
    path: "/modelos/paletrans/contrabalancada",
    image: "/manus-storage/pc25-novo_878cdca6.webp",
    models: [
      { name: "PC 25", desc: "Capacidade 2.500 kg, bateria 48V ou 80V. Versões 3 ou 4 rodas para diferentes aplicações." },
    ],
  },
];

const DIFERENCIAIS = [
  {
    title: "Distribuidor Autorizado Nacional",
    desc: "A SK é representante autorizado Paletrans para todo o Brasil, com acesso direto à fábrica e estoque de peças.",
    icon: ShieldCheck,
  },
  {
    title: "Faturamento Direto de Fábrica",
    desc: "Compra direta com garantia de fábrica, sem intermediários. Melhor preço e condições de pagamento.",
    icon: Truck,
  },
  {
    title: "Suporte Técnico Especializado",
    desc: "Equipe técnica treinada pela Paletrans. Manutenção preventiva e corretiva com peças originais.",
    icon: Wrench,
  },
  {
    title: "Entrega Nacional Rápida",
    desc: "Logística estruturada para entrega em todo o Brasil com rastreamento e suporte pós-entrega.",
    icon: Truck,
  },
];

export default function SolucaoPaletrans() {
  return (
    <PublicLayout
      title="Soluções Paletrans — SK Empilhadeiras"
      description="Linha completa Paletrans: paleteiras, tracionárias, retráteis, pantográficas e contrabalançadas. Distribuidor autorizado nacional com suporte técnico especializado."
    >
      {/* Hero — identidade Paletrans (azul #003087 + verde #00A651) mesclada com SK */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #003087 0%, #001a4d 35%, #0b0f19 65%, #1a0505 100%)" }}
        />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `repeating-linear-gradient(45deg, #00A651 0px, #00A651 1px, transparent 1px, transparent 40px)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Badge style={{ backgroundColor: "#D32F2F", color: "white" }} className="font-semibold text-sm">
                Distribuidor Autorizado Nacional
              </Badge>
              <Badge style={{ backgroundColor: "#00A651", color: "white" }} className="font-semibold text-sm">
                Fábrica Brasileira
              </Badge>
            </div>
            <h1
              className="text-5xl md:text-7xl font-black text-white mb-6 leading-none"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span style={{ color: '#fafafa' }}>Paletrans</span><br />
              <span className="text-[#D32F2F]">Linha Completa</span>
            </h1>
            <p className="text-gray-300 text-xl leading-relaxed mb-6 max-w-2xl">
              Da paleteira manual à empilhadeira retrátil de 13 metros — a SK oferece toda a linha Paletrans com faturamento direto de fábrica, suporte técnico especializado e entrega nacional.
            </p>
            {/* Fatos da Paletrans */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { val: "40+", label: "Anos de história" },
                { val: "900k+", label: "Unidades produzidas" },
                { val: "100%", label: "Fábrica nacional" },
              ].map((s) => (
                <div key={s.label} className="text-center p-3 rounded-lg" style={{ backgroundColor: "rgba(0,48,135,0.4)", border: "1px solid rgba(0,166,81,0.3)" }}>
                  <div className="text-xl font-black" style={{ color: "#00A651" }}>{s.val}</div>
                  <div className="text-xs text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="font-bold px-8 h-14 text-base"
                style={{ backgroundColor: "#D32F2F", color: "white" }}
                onClick={() => window.open(WA_URL, "_blank")}
              >
                <MessageCircle size={20} className="mr-2" />
                Consultar Especialista
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 h-14 text-base"
                asChild
              >
                <Link href="/produtos/paletrans-novos">
                  Ver Catálogo Completo
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </div>
            </div>
            {/* Logo oficial Paletrans */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="rounded-2xl p-8 flex items-center justify-center" style={{ backgroundColor: '#5149c1', boxShadow: "0 0 60px rgba(0,166,81,0.25)", minWidth: 240 }}>
                <img src="/manus-storage/paletrans-logo_6dac7919.svg" alt="Paletrans — Distribuidor Oficial SK" className="w-44 h-auto" />
              </div>
              <p className="text-gray-400 text-xs text-center">Distribuidor Oficial · Jundiaí e região</p>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de setores — cor Paletrans */}
      <section className="py-6" style={{ backgroundColor: "#003087" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-white/60 text-sm mr-2">Setores atendidos:</span>
            {["Alimentício","Logístico","Farmacêutico","Varejo","Construção","Agronegócio","Bebidas","Indústrias"].map((s) => (
              <span key={s} className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="py-10 bg-[#D32F2F]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: "15+", label: "Anos como Distribuidor" },
              { value: "1 a 2,5t", label: "Capacidades Disponíveis" },
              { value: "100%", label: "Peças Originais" },
              { value: "Brasil", label: "Cobertura Nacional" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-black mb-1">{item.value}</div>
                <div className="text-red-100 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Linha de Produtos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="mb-4" style={{ backgroundColor: "#003087", color: "white" }}>Portfólio Completo</Badge>
            <h2
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Linha <span style={{ color: "#003087" }}>Paletrans</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Portfólio completo para movimentação de materiais — do transpalet manual à empilhadeira elétrica de alta performance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
                  style={{ borderColor: `${category.color}30` }}
                >
                  {/* Imagem do produto */}
                  {category.image && (
                    <div className="relative h-52 overflow-hidden bg-gray-50">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${category.color}20 0%, transparent 60%)` }} />
                    </div>
                  )}
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${category.color}15` }}>
                        <Icon size={20} style={{ color: category.color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {category.name}
                        </h3>
                        <p className="text-xs font-semibold mt-0.5" style={{ color: category.color }}>{category.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{category.desc}</p>
                    {/* Sub-modelos */}
                    <div className="space-y-2 mb-5 flex-1">
                      {category.models.map((model) => (
                        <div key={model.name} className="rounded-lg p-3" style={{ backgroundColor: `${category.color}08`, border: `1px solid ${category.color}20` }}>
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 size={12} className="shrink-0" style={{ color: category.color }} />
                            <span className="text-xs font-bold text-gray-900">{model.name}</span>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed pl-5">{model.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2 mt-auto">
                      <Button size="sm" className="w-full font-bold text-xs h-9 text-white" style={{ backgroundColor: category.color }} asChild>
                        <Link href={category.path}>
                          <ArrowRight size={13} className="mr-1.5" />Ver Detalhes
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" className="w-full font-bold text-xs h-9" style={{ borderColor: `${category.color}40`, color: category.color }} onClick={() => window.open(WA_URL, "_blank")}>
                        <MessageCircle size={13} className="mr-1.5" />Solicitar Cotação
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="font-bold px-10"
              style={{ backgroundColor: "#003087", color: "white" }}
              asChild
            >
              <Link href="/produtos/paletrans/novos">
                Ver Todos os Produtos Paletrans
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Sobre a Paletrans — dados reais */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Badge className="mb-4" style={{ backgroundColor: "#00A651", color: "white" }}>Conheça a Marca</Badge>
              <h2 className="text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Sempre em movimento, <span style={{ color: "#003087" }}>com excelência</span> e propósito
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Com mais de quatro décadas de atuação, a <strong>Paletrans</strong> se consolidou como referência nacional em movimentação de materiais. Fundada em 1982, em Cravinhos-SP, com mais de <strong style={{ color: "#00A651" }}>900 mil unidades produzidas</strong>.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Parque industrial automatizado e robotizado, fabricação interna da maioria dos componentes e comprometimento com sustentabilidade — baterias de lítio disponíveis em toda a linha elétrica.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Fundação", val: "1982" },
                  { label: "Sede", val: "Cravinhos-SP" },
                  { label: "Produção", val: "100% Nacional" },
                  { label: "Capacidade", val: "500 kg a 3.000 kg" },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-lg" style={{ backgroundColor: "#f8fafc", border: "1px solid rgba(0,48,135,0.15)" }}>
                    <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                    <div className="font-bold text-gray-900 text-sm">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl p-10 flex flex-col items-center" style={{ background: "linear-gradient(135deg, #003087 0%, #001a4d 100%)" }}>
              <div className="bg-white rounded-xl p-6 mb-6" style={{backgroundColor: '#623dc7'}}>
                <img src="/manus-storage/paletrans-logo_6dac7919.svg" alt="Paletrans" className="w-40 h-auto" />
              </div>
              <div className="space-y-3 w-full">
                {["Processos automatizados e robotizados","Fabricação interna dos componentes","Controle rigoroso de qualidade","Baterias de lítio disponíveis","Assistência técnica nacional"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={15} className="shrink-0" style={{ color: "#00A651" }} />
                    <span className="text-gray-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais + Manutenção */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">Por que escolher a SK</Badge>
              <h2
                className="text-4xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Distribuidor Oficial.<br />Parceiro Estratégico.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Ser distribuidor autorizado Paletrans significa mais do que revender máquinas. A SK tem acesso direto à fábrica, estoque de peças originais, treinamento técnico contínuo e condições exclusivas de faturamento — benefícios que repassamos integralmente aos nossos clientes.
              </p>
              <div className="space-y-5">
                {DIFERENCIAIS.map((d) => {
                  const Icon = d.icon;
                  return (
                    <div key={d.title} className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#D32F2F]/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-[#D32F2F]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{d.title}</h4>
                        <p className="text-gray-500 text-sm">{d.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-[#0b0f19] rounded-3xl p-10 text-white">
              <h3
                className="text-2xl font-black mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Manutenção Especializada
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                A SK é especialista em manutenção da linha Paletrans. Oferecemos contratos de manutenção preventiva e corretiva com técnico residente ou atendimento agendado.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Peças originais Paletrans em estoque",
                  "Técnicos certificados pela fábrica",
                  "Contratos mensais com SLA definido",
                  "Conserto de módulos eletrônicos multimarcas",
                  "Atendimento em raio de 600 km de Jundiaí",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={15} className="text-[#D32F2F] shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold w-full"
                onClick={() => window.open(WA_URL, "_blank")}
              >
                <Wrench size={16} className="mr-2" />
                Solicitar Contrato de Manutenção
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Peças de Reposição */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <Badge className="bg-gray-100 text-gray-600 border-0 mb-4">Peças Originais</Badge>
              <h2
                className="text-3xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Peças de Reposição Paletrans
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Estoque de peças originais para toda a linha Paletrans. Entrega rápida para todo o Brasil. Não perca produtividade por falta de peças — a SK tem o que você precisa.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Button
                size="lg"
                className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold"
                onClick={() => window.open(WA_URL, "_blank")}
              >
                <MessageCircle size={18} className="mr-2" />
                Solicitar Peça
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300" asChild>
                <Link href="/contato">Enviar Número de Série</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Pronto para elevar sua<br />
            <span className="text-[#D32F2F]">operação logística?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Fale com um especialista SK e descubra qual equipamento Paletrans é ideal para o seu galpão, fábrica ou operação. Atendimento personalizado, proposta no mesmo dia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-10 h-14 text-base"
              onClick={() => window.open(WA_URL, "_blank")}
            >
              <MessageCircle size={20} className="mr-2" />
              Falar com Especialista
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 h-14 text-base"
              asChild
            >
              <Link href="/produtos/paletrans/novos">
                Ver Catálogo
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Formulário de Cotação Rápida */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <Badge className="mb-4" style={{ backgroundColor: "#003087", color: "white" }}>
              Cotação Gratuita
            </Badge>
            <h2
              className="text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Solicite sua{" "}
              <span style={{ color: "#003087" }}>Proposta Paletrans</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Preencha o formulário e nossa equipe retorna com uma proposta personalizada em até 1 dia útil. Sem compromisso.
            </p>
          </div>
          <div
            className="rounded-2xl p-8 md:p-10"
            style={{
              border: "1px solid rgba(0,48,135,0.15)",
              boxShadow: "0 4px 40px rgba(0,48,135,0.08)",
              background: "white",
            }}
          >
            <QuickQuoteForm defaultBrand="Paletrans" source="solucoes-paletrans" />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
