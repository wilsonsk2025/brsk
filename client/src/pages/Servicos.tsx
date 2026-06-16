import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Wrench,
  Shield,
  Zap,
  RefreshCw,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  Settings,
  Battery,
  Truck,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da SK Empilhadeiras.")}`;

const services = [
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    description:
      "Programa estruturado de manutenção para evitar paradas não planejadas. Inspeções periódicas, troca de componentes críticos e ajustes de performance para maximizar a disponibilidade da sua frota.",
    highlights: [
      "Checklist técnico completo",
      "Lubrificação e ajustes",
      "Relatório de condição",
      "Agendamento flexível",
    ],
    color: "#D32F2F",
    badge: "Preventiva",
  },
  {
    icon: Settings,
    title: "Manutenção Corretiva",
    description:
      "Atendimento ágil para reparos emergenciais. Nossa equipe técnica especializada resolve falhas mecânicas, elétricas e eletrônicas com peças originais Paletrans e multimarcas.",
    highlights: [
      "Diagnóstico eletrônico avançado",
      "Peças originais Paletrans",
      "Reparo de módulos eletrônicos",
      "Atendimento prioritário",
    ],
    color: "#f59e0b",
    badge: "Corretiva",
  },
  {
    icon: Battery,
    title: "Baterias e Carregadores",
    description:
      "Especialistas em sistemas de energia para empilhadeiras elétricas. Venda, instalação e manutenção de baterias tracionárias e de lítio A1 Lithium, com carregadores de alta eficiência.",
    highlights: [
      "Baterias A1 Lithium exclusivas",
      "Baterias chumbo-ácido",
      "Carregadores inteligentes",
      "Análise de consumo energético",
    ],
    color: "#10b981",
    badge: "Energia",
  },
  {
    icon: RefreshCw,
    title: "Programa Trade-In",
    description:
      "Renove sua frota com o programa exclusivo SK Trade-In. Avaliamos seu equipamento usado e aplicamos o valor como desconto na aquisição de equipamentos novos Paletrans.",
    highlights: [
      "Avaliação técnica gratuita",
      "Desconto garantido na troca",
      "Processo simplificado",
      "Equipamentos novos Paletrans",
    ],
    color: "#8b5cf6",
    badge: "Trade-In",
  },
  {
    icon: Truck,
    title: "Locação de Empilhadeiras",
    description:
      "Frota elétrica de alto rendimento disponível para locação mensal. Retráteis, pantográficas, trilaterais VNA, contrabalançadas e paleteiras — com suporte técnico SK incluso.",
    highlights: [
      "Contratos mensais flexíveis",
      "Manutenção inclusa",
      "Raio de 600km de Jundiaí",
      "Substituição em caso de pane",
    ],
    color: "#3b82f6",
    badge: "Locação",
  },
  {
    icon: Users,
    title: "Terceirização de Frota",
    description:
      "Solução completa de gestão de frota terceirizada. A SK assume a responsabilidade operacional dos seus equipamentos, permitindo que sua empresa foque no core business.",
    highlights: [
      "Gestão completa da frota",
      "Técnico residente disponível",
      "Relatórios de performance",
      "SLA garantido em contrato",
    ],
    color: "#06b6d4",
    badge: "Terceirização",
  },
];

const modalities = [
  {
    icon: Clock,
    title: "Técnico Residente",
    desc: "Profissional dedicado à sua operação, com presença diária para manutenção preventiva e atendimento imediato a falhas.",
  },
  {
    icon: Phone,
    title: "Atendimento com Hora Marcada",
    desc: "Agendamento de visitas técnicas conforme sua necessidade, com janelas de atendimento flexíveis e equipe qualificada.",
  },
  {
    icon: Zap,
    title: "Emergência 24h",
    desc: "Canal de atendimento para paradas críticas. Nossa equipe está disponível para minimizar o impacto na sua operação.",
  },
];

const brands = [
  { name: "Paletrans", desc: "Representante autorizado — manutenção completa, peças originais e suporte técnico certificado." },
  { name: "MiMA", desc: "Suporte técnico para equipamentos VNA e trilaterais — especialidade SK." },
  { name: "A1 Lithium", desc: "Instalação, configuração e manutenção de sistemas de bateria de lítio." },
  { name: "Multimarcas", desc: "Diagnóstico e reparo de módulos eletrônicos para diversas marcas do mercado." },
];

export default function Servicos() {
  return (
    <PublicLayout
      title="Serviços"
      description="Manutenção preventiva e corretiva, locação, Trade-In e terceirização de frotas de empilhadeiras. Especialistas Paletrans, MiMA e A1 Lithium."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 70% 50%, #D32F2F 0%, transparent 60%)`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="max-w-3xl">
            <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-6">
              Serviços Técnicos
            </Badge>
            <h1
              className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Suporte que{" "}
              <span className="text-[#D32F2F]">Não Para</span>
              <br />
              sua Operação
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed mb-8">
              Da manutenção preventiva à terceirização completa de frota — a SK Empilhadeiras oferece o suporte técnico que sua operação logística precisa para nunca parar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8"
                onClick={() => window.open(WA_URL, "_blank")}
              >
                <MessageCircle size={18} className="mr-2" />
                Falar com Especialista
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/contato">Solicitar Orçamento</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">
              O que Oferecemos
            </Badge>
            <h2
              className="text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Soluções Completas para sua Frota
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Desde a manutenção do dia a dia até projetos de otimização de frota — temos a solução certa para cada necessidade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 border border-gray-100 group"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon size={28} style={{ color: service.color }} />
                </div>
                <Badge
                  className="mb-3 text-xs font-semibold"
                  style={{
                    backgroundColor: `${service.color}15`,
                    color: service.color,
                    borderColor: `${service.color}30`,
                  }}
                >
                  {service.badge}
                </Badge>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>
                <ul className="space-y-2">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 size={14} style={{ color: service.color }} className="flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modalidades de Atendimento */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-white/10 text-white border-white/20 mb-4">Modalidades</Badge>
            <h2
              className="text-4xl font-black text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Como Preferir Ser Atendido
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Adaptamos o modelo de atendimento à realidade da sua operação.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {modalities.map((m) => (
              <div
                key={m.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-[#D32F2F]/20 flex items-center justify-center mx-auto mb-6">
                  <m.icon size={30} className="text-[#ef5350]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{m.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marcas Atendidas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-4">
              Cobertura Técnica
            </Badge>
            <h2
              className="text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Marcas que Atendemos
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.map((b) => (
              <div
                key={b.name}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-[#D32F2F]/10 flex items-center justify-center mb-4">
                  <Shield size={20} className="text-[#D32F2F]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{b.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-[#D32F2F]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Sua Operação Merece o Melhor Suporte
          </h2>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto">
            Fale com nossa equipe técnica e descubra como a SK pode garantir a disponibilidade máxima da sua frota.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-[#D32F2F] hover:bg-gray-100 font-bold px-8"
              onClick={() => window.open(WA_URL, "_blank")}
            >
              <MessageCircle size={18} className="mr-2" />
              WhatsApp Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10"
              asChild
            >
              <Link href="/contato">
                Solicitar Orçamento
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
