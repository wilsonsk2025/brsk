import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, X, Minus, ArrowRight, MessageCircle, Shield, Zap, Heart, TrendingUp, Award, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre a SK Empilhadeiras.")}`;

const values = [
  { icon: Shield, title: "Ética Inegociável", desc: "Transparência em cada proposta, prazo e entrega. Nossa palavra é nosso contrato." },
  { icon: Zap, title: "Supremacia Técnica", desc: "Especialistas certificados em equipamentos de alta complexidade, onde outros não chegam." },
  { icon: Heart, title: "Obsessão pelo Cliente", desc: "ROI do cliente como métrica central. Retemos porque entregamos resultado real." },
  { icon: TrendingUp, title: "Inovação Contínua", desc: "Antecipamos necessidades e desenvolvemos soluções antes que o mercado perceba." },
  { icon: Award, title: "Execução Impecável", desc: "Buscamos o zero defeito, zero atrasos, zero desculpas. 99,9% de cumprimento de compromissos." },
  { icon: Users, title: "Parceria Duradoura", desc: "Construímos relações de longo prazo. Somos o pilar de suporte da sua operação." },
];

const compareRows = [
  { feature: "Especialização em Trilaterais VNA", sk: "full", competitors: "partial" },
  { feature: "Baterias A1 Lithium Exclusivas", sk: "full", competitors: "none" },
  { feature: "Suporte Técnico Continuado", sk: "full", competitors: "partial" },
  { feature: "Formação Direta de Fábrica", sk: "full", competitors: "partial" },
  { feature: "Programa Trade-In de Usados", sk: "full", competitors: "none" },
];

function CompareIcon({ type }: { type: "full" | "partial" | "none" }) {
  if (type === "full") return <CheckCircle2 size={20} className="text-[#10b981] mx-auto" />;
  if (type === "partial") return <Minus size={20} className="text-amber-400 mx-auto" />;
  return <X size={20} className="text-gray-300 mx-auto" />;
}

export default function Sobre() {
  return (
    <PublicLayout title="Sobre a SK" description="Conheça a história, missão e diferenciais da SK Empilhadeiras — distribuidora e locadora autorizada desde 2010.">

      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 30% 50%, #D32F2F 0%, transparent 60%)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center relative">
          <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-6">Quem Somos</Badge>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Mais que Máquinas,{" "}
            <span className="text-[#D32F2F]">Uma Parceria</span>{" "}
            para o Futuro
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Desde 2010, a SK Empilhadeiras transforma operações logísticas em vantagem competitiva real. Não vendemos equipamentos — entregamos soluções que movimentam indústrias.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="sk-section bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 font-semibold mb-4">Nossa História</Badge>
              <h2 className="text-4xl font-black text-gray-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                O Legado que nos Impulsiona
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A SK Empilhadeiras nasceu em Jundiaí, interior de São Paulo, com atividades iniciadas em 2010 / 2011. Desde o primeiro dia, nossa visão foi clara: ser mais do que uma distribuidora de máquinas.
                </p>
                <p>
                  Identificamos um mercado carente de especialização técnica real — especialmente em equipamentos de alta complexidade como trilaterais VNA, pantográficas e soluções de corredor estreito. Enquanto o mercado vendia máquinas, nós decidimos vender soluções.
                </p>
                <p>
                  Hoje, somos distribuidores autorizados de três marcas de referência mundial: <strong className="text-gray-900">Paletrans</strong>, <strong className="text-gray-900">MiMA</strong> e <strong className="text-gray-900">A1 Lithium</strong>. Com mais de 350 máquinas em operação e 120 clientes ativos, a SK é referência em intralogística de alto rendimento.
                </p>
              </div>
              <blockquote className="mt-8 border-l-4 border-[#D32F2F] pl-6 py-2">
                <p className="text-gray-900 font-bold text-lg italic">"Não movimentamos cargas. Movimentamos indústrias."</p>
                <cite className="text-gray-400 text-sm mt-1 block">— Filosofia SK Empilhadeiras</cite>
              </blockquote>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900 to-[#0b0f19] rounded-2xl p-10 text-white">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "2010", label: "Início das Atividades" },
                    { value: "350+", label: "Máquinas em Operação" },
                    { value: "120+", label: "Clientes Ativos" },
                    { value: "600km", label: "Raio de Locação" },
                  ].map((s, i) => (
                    <div key={i} className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                      <div className="text-3xl font-black text-[#D32F2F] font-mono-tech">{s.value}</div>
                      <div className="text-gray-400 text-xs mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-[#D32F2F]/10 rounded-xl border border-[#D32F2F]/20">
                  <div className="text-xs text-gray-400 mb-1">Sede</div>
                  <div className="text-white font-semibold text-sm">Jundiaí — SP · CNPJ 14.304.388/0001-29</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="sk-section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 font-semibold mb-4">Nossos Valores</Badge>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              O Propósito que nos Guia
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#D32F2F]/20 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center mb-4">
                  <v.icon size={20} className="text-[#D32F2F]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="sk-section bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-white/10 text-white/80 border-white/20 font-semibold mb-4">Diferenciais Competitivos</Badge>
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              SK vs. Mercado
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Veja por que empresas que buscam excelência operacional escolhem a SK Empilhadeiras.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-3 bg-white/8 p-4 border-b border-white/10">
                <div className="text-gray-400 text-sm font-semibold">Diferencial</div>
                <div className="text-center">
                  <span className="text-[#D32F2F] font-black text-sm">SK Empilhadeiras</span>
                </div>
                <div className="text-center text-gray-500 text-sm font-semibold">Concorrentes</div>
              </div>
              {compareRows.map((row, i) => (
                <div
                  key={i}
                  className={cn(
                    "grid grid-cols-3 p-4 items-center",
                    i < compareRows.length - 1 && "border-b border-white/8"
                  )}
                >
                  <div className="text-gray-300 text-sm pr-4">{row.feature}</div>
                  <div className="text-center"><CompareIcon type={row.sk as any} /></div>
                  <div className="text-center"><CompareIcon type={row.competitors as any} /></div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 mt-4 justify-center text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#10b981]" /> Possui</div>
              <div className="flex items-center gap-1.5"><Minus size={14} className="text-amber-400" /> Parcial</div>
              <div className="flex items-center gap-1.5"><X size={14} className="text-gray-500" /> Não possui</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sk-section-sm bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Pronto para contar com a SK?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Fale com nosso time de especialistas e descubra como podemos transformar sua operação logística.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2 sk-btn-scale">
                <MessageCircle size={16} /> Falar com Especialista
              </Button>
            </a>
            <Link href="/contato">
              <Button variant="outline" className="border-gray-200 text-gray-700 font-bold gap-2 sk-btn-scale">
                Enviar Mensagem <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </PublicLayout>
  );
}
