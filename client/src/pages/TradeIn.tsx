import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  RefreshCw,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Wrench,
  BadgeDollarSign,
  Truck,
  ShieldCheck,
  Banknote,
  Clock,
  TrendingUp,
  Phone,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Tenho interesse no Programa Trade-In SK. Gostaria de avaliar minha empilhadeira usada.")}`;

const steps = [
  {
    n: "01",
    icon: ClipboardList,
    title: "Solicitação",
    desc: "Você informa à SK que deseja atualizar sua frota e tem interesse no Trade-In. Preencha o formulário abaixo ou fale direto pelo WhatsApp.",
    color: "#10b981",
  },
  {
    n: "02",
    icon: Wrench,
    title: "Avaliação Técnica",
    desc: "Nossa equipe realiza uma vistoria técnica no equipamento usado: motor, parte elétrica, hidráulica, torre e pneus. Processo ágil e sem burocracia.",
    color: "#3b82f6",
  },
  {
    n: "03",
    icon: BadgeDollarSign,
    title: "Proposta de Crédito",
    desc: "Com base na avaliação, a SK estipula um valor justo de mercado para a máquina usada. Esse valor é convertido em crédito imediato para a compra.",
    color: "#f59e0b",
  },
  {
    n: "04",
    icon: Truck,
    title: "Fechamento e Troca",
    desc: "Você escolhe a nova empilhadeira do estoque SK, o crédito é abatido do preço final e entregamos o equipamento pronto para rodar.",
    color: "#D32F2F",
  },
];

const advantages = [
  {
    icon: Banknote,
    title: "Economia de Capital",
    desc: "Reduz drasticamente o desembolso de caixa inicial para renovar a frota. Sua máquina usada vira moeda de troca.",
  },
  {
    icon: Clock,
    title: "Agilidade Logística",
    desc: "Sua empresa não fica com uma máquina obsoleta parada no galpão enquanto tenta achar um comprador no mercado.",
  },
  {
    icon: TrendingUp,
    title: "Atualização de Frota",
    desc: "Facilita a troca de tecnologias antigas por modelos elétricos mais eficientes, econômicos e adequados à sua operação.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança Jurídica",
    desc: "Toda documentação, laudos e transferência são intermediados pela SK, eliminando riscos de golpes em negociações diretas.",
  },
];

const accepts = [
  "Empilhadeiras elétricas retráteis",
  "Empilhadeiras trilaterais VNA",
  "Empilhadeiras contrabalançadas elétricas",
  "Empilhadeiras a GLP / combustão",
  "Paleteiras elétricas e manuais",
  "Empilhadeiras patoladas",
  "Equipamentos de qualquer marca",
  "Máquinas novas, seminovas ou usadas",
];

export default function TradeIn() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    equipmentType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Solicitação enviada! Nossa equipe entrará em contato em breve.");
    },
    onError: () => {
      toast.error("Erro ao enviar. Tente novamente ou fale pelo WhatsApp.");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Preencha nome e telefone para continuar.");
      return;
    }
    createLead.mutate({
      name: form.name,
      company: form.company || undefined,
      phone: form.phone,
      email: form.email || undefined,
      message: `[Trade-In] Equipamento: ${form.equipmentType || "não informado"}. ${form.message}`,
      source: "trade-in",
      productInterest: form.equipmentType || undefined,
    });
  }

  return (
    <PublicLayout
      title="Programa Trade-In SK — Troque sua Usada por uma Nova"
      description="O Programa Trade-In SK permite usar sua empilhadeira usada como crédito de entrada na aquisição de um equipamento novo, seminovo ou reformado. Avaliação técnica gratuita."
    >
      {/* ── HERO ── */}
      <section className="relative bg-[#0b0f19] py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 20% 60%, #10b981 0%, transparent 55%)` }}
        />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30 font-semibold mb-6 gap-2">
                <RefreshCw size={14} />
                Programa Exclusivo SK
              </Badge>
              <h1
                className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Trade-In SK<br />
                <span className="text-[#10b981]">Troque Inteligente.</span>
              </h1>
              <p className="text-gray-400 text-xl leading-relaxed mb-8">
                Sua empilhadeira usada como crédito de entrada na máquina nova, seminova ou reformada.
                Avaliamos, negociamos e entregamos — sem burocracia, sem risco.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#10b981] hover:bg-[#059669] text-white font-bold px-8 gap-2"
                  onClick={() => window.open(WA_URL, "_blank")}
                >
                  <MessageCircle size={18} />
                  Avaliar Minha Usada Agora
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => document.getElementById("form-tradein")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Solicitar por Formulário
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>

            {/* Stats card */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "Novas", label: "Máquinas disponíveis", sub: "Paletrans · MiMA · A1" },
                { n: "Usadas", label: "Também aceitamos", sub: "Seminovas e reformadas" },
                { n: "Grátis", label: "Avaliação técnica", sub: "Sem compromisso" },
                { n: "Ágil", label: "Processo desburocratizado", sub: "4 etapas simples" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors"
                >
                  <div className="text-2xl font-black text-[#10b981] mb-1">{s.n}</div>
                  <div className="text-white text-sm font-semibold mb-1">{s.label}</div>
                  <div className="text-gray-500 text-xs">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── O QUE É TRADE-IN ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20 mb-4">O que é Trade-In?</Badge>
              <h2
                className="text-4xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Sua Frota Atual<br />Como Moeda de Troca
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                No mercado logístico e industrial, <strong>Trade-In</strong> é a prática de colocar um equipamento
                usado como parte do pagamento para adquirir um modelo mais novo, moderno ou mais adequado às
                necessidades da sua empresa.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Em vez de passar pelo processo demorado de vender a empilhadeira antiga no mercado particular para
                só depois comprar outra, você entrega a máquina usada diretamente para a SK, que abate o valor
                avaliado no preço do novo maquinário — seja ele <strong>novo, seminovo ou reformado</strong>.
              </p>
              <div className="bg-[#10b981]/8 border border-[#10b981]/20 rounded-2xl p-5">
                <p className="text-[#065f46] font-semibold text-sm">
                  💡 É a solução ideal para empresas que precisam aumentar a produtividade ou reduzir custos com
                  manutenção de equipamentos velhos, usando a própria frota atual como moeda de troca.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Aceitamos equipamentos:</p>
              {accepts.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4"
                >
                  <CheckCircle2 size={18} className="text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20 mb-4">Processo</Badge>
            <h2
              className="text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Como Funciona em 4 Etapas
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Processo ágil, desburocratizado e transparente — da solicitação à entrega do equipamento novo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.n} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-200 z-0" style={{ width: "calc(100% - 2rem)" }} />
                )}
                <div className="relative z-10 bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow h-full">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <step.icon size={28} style={{ color: step.color }} />
                  </div>
                  <div className="text-xs font-black tracking-widest mb-2" style={{ color: step.color }}>
                    ETAPA {step.n}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VANTAGENS ── */}
      <section className="py-20 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-white/10 text-white border-white/20 mb-4">Vantagens</Badge>
            <h2
              className="text-4xl font-black text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Por Que Escolher o Trade-In SK?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => (
              <div
                key={adv.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10b981]/15 flex items-center justify-center mb-5">
                  <adv.icon size={24} className="text-[#10b981]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{adv.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMULÁRIO DE LEAD ── */}
      <section id="form-tradein" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: info */}
            <div>
              <Badge className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20 mb-4">Solicitar Avaliação</Badge>
              <h2
                className="text-4xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Avalie sua Usada<br />Sem Compromisso
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Preencha o formulário e nossa equipe técnica entrará em contato para agendar a vistoria e
                apresentar uma proposta de crédito justa e transparente.
              </p>

              {/* CTA WhatsApp alternativo */}
              <div className="bg-[#10b981]/8 border border-[#10b981]/20 rounded-2xl p-6 mb-6">
                <p className="text-gray-700 font-semibold mb-3">Prefere falar agora?</p>
                <Button
                  className="bg-[#10b981] hover:bg-[#059669] text-white font-bold gap-2 w-full sm:w-auto"
                  onClick={() => window.open(WA_URL, "_blank")}
                >
                  <MessageCircle size={16} />
                  WhatsApp — Resposta Imediata
                </Button>
              </div>

              {/* Telefone */}
              <div className="flex items-center gap-3 text-gray-600">
                <Phone size={18} className="text-[#10b981]" />
                <span className="text-sm">
                  Ou ligue: <a href="tel:+551124491681" className="font-semibold text-gray-900 hover:text-[#10b981] transition-colors">(11) 2449-1681</a>
                </span>
              </div>
            </div>

            {/* Right: form */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-[#10b981]/15 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-[#10b981]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Solicitação Enviada!</h3>
                  <p className="text-gray-600 mb-6">
                    Nossa equipe técnica entrará em contato em breve para agendar a avaliação do seu equipamento.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      className="bg-[#10b981] hover:bg-[#059669] text-white font-bold gap-2"
                      onClick={() => window.open(WA_URL, "_blank")}
                    >
                      <MessageCircle size={16} />
                      Falar pelo WhatsApp
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/produtos">Ver Equipamentos Disponíveis</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Solicitar Avaliação Trade-In</h3>
                    <p className="text-gray-500 text-sm">Preencha os dados e entraremos em contato.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="ti-name">Nome *</Label>
                      <Input
                        id="ti-name"
                        placeholder="Seu nome"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="ti-company">Empresa</Label>
                      <Input
                        id="ti-company"
                        placeholder="Razão social ou nome"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="ti-phone">Telefone / WhatsApp *</Label>
                      <Input
                        id="ti-phone"
                        placeholder="(11) 99999-9999"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="ti-email">E-mail</Label>
                      <Input
                        id="ti-email"
                        type="email"
                        placeholder="seu@email.com.br"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="ti-equip">Equipamento para Trade-In</Label>
                    <Input
                      id="ti-equip"
                      placeholder="Ex: Empilhadeira retrátil Still FM14, 1,4t, 2018"
                      value={form.equipmentType}
                      onChange={(e) => setForm({ ...form, equipmentType: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="ti-msg">Equipamento de interesse (novo/seminovo)</Label>
                    <Textarea
                      id="ti-msg"
                      placeholder="Descreva o equipamento que você quer adquirir ou sua necessidade operacional..."
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold gap-2"
                    disabled={createLead.isPending}
                  >
                    {createLead.isPending ? (
                      "Enviando..."
                    ) : (
                      <>
                        <RefreshCw size={16} />
                        Solicitar Avaliação Gratuita
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-gray-400 text-center">
                    Seus dados são tratados com sigilo. Sem spam.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-20 bg-[#10b981]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Não Deixe sua Usada<br />Parada no Galpão.
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Transforme seu equipamento antigo em crédito para uma máquina nova. Fale com a SK agora.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-[#10b981] hover:bg-gray-100 font-bold px-8 gap-2"
              onClick={() => window.open(WA_URL, "_blank")}
            >
              <MessageCircle size={18} />
              WhatsApp Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10"
              asChild
            >
              <Link href="/produtos">
                Ver Equipamentos Disponíveis
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
