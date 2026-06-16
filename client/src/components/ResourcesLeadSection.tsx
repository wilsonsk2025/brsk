import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import {
  Calculator,
  Zap,
  Download,
  Lock,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

// Resources available — FAQ and Blog excluded per instructions
const resources = [
  {
    id: "calculadora-espaco",
    icon: Calculator,
    title: "Calculadora de Espaço",
    description: "Descubra quantas posições de palete você pode ganhar com corredores estreitos VNA.",
    preview: "Insira as dimensões do seu armazém e veja a simulação em segundos.",
    href: "/calculadora-espaco",
    color: "#D32F2F",
    locked: false,
    tag: "Ferramenta",
  },
  {
    id: "litio-vs-glp",
    icon: Zap,
    title: "Lítio vs GLP",
    description: "Comparativo técnico e financeiro entre baterias de lítio e empilhadeiras a GLP.",
    preview: "Calcule o TCO (Custo Total de Propriedade) e o payback real da migração para lítio.",
    href: "/calculadora-litio-glp",
    color: "#f59e0b",
    locked: true,
    tag: "Calculadora",
  },
  {
    id: "downloads",
    icon: Download,
    title: "Downloads Técnicos",
    description: "Fichas técnicas, manuais e catálogos PDF das linhas Paletrans, MiMA e A1 Lithium.",
    preview: "Acesse especificações completas, dimensões e capacidades de toda a linha.",
    href: "/downloads",
    color: "#10b981",
    locked: true,
    tag: "Catálogos",
  },
];

export default function ResourcesLeadSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeResource, setActiveResource] = useState(0);

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Acesso liberado! Verifique seu e-mail.");
    },
    onError: () => {
      toast.error("Erro ao enviar. Tente novamente.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Nome e e-mail são obrigatórios.");
      return;
    }
    createLead.mutate({
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      company: form.company || undefined,
      source: "recursos-home",
      productInterest: "Acesso Recursos SK",
    });
  };

  const active = resources[activeResource];
  const ActiveIcon = active.icon;

  return (
    <section className="sk-section bg-gray-950 relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, #D32F2F 0%, transparent 40%), radial-gradient(circle at 80% 20%, #f59e0b 0%, transparent 40%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <Badge className="bg-[#D32F2F]/20 text-[#D32F2F] border-[#D32F2F]/30 font-semibold mb-4">
            Central de Recursos SK
          </Badge>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Ferramentas que{" "}
            <span className="text-[#D32F2F]">transformam sua operação</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Calculadoras, comparativos técnicos e catálogos exclusivos. Acesse gratuitamente — basta
            se identificar para liberar o conteúdo completo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Resource preview tabs */}
          <div className="space-y-4">
            {resources.map((res, i) => {
              const Icon = res.icon;
              const isActive = i === activeResource;
              return (
                <button
                  key={res.id}
                  onClick={() => setActiveResource(i)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-300 ${
                    isActive
                      ? "bg-white/5 border-white/20 shadow-lg"
                      : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${res.color}20` }}
                    >
                      <Icon size={20} style={{ color: res.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-white text-sm">{res.title}</span>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${res.color}20`, color: res.color }}
                        >
                          {res.tag}
                        </span>
                        {res.locked && (
                          <Lock size={12} className="text-gray-500 ml-auto shrink-0" />
                        )}
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed">{res.description}</p>
                      {isActive && (
                        <p className="text-gray-300 text-xs mt-2 leading-relaxed border-t border-white/10 pt-2">
                          {res.preview}
                        </p>
                      )}
                    </div>
                    <ChevronRight
                      size={16}
                      className={`shrink-0 transition-transform ${isActive ? "rotate-90 text-white" : "text-gray-600"}`}
                    />
                  </div>
                </button>
              );
            })}

            {/* Resource CTA — always visible */}
            <div className="flex flex-col gap-2 mt-2">
              <Link href={active.href}>
                <Button
                  className="w-full font-bold gap-2 sk-btn-scale"
                  style={{ backgroundColor: active.color }}
                >
                  <ActiveIcon size={16} />
                  Acessar {active.title} Agora
                  <ArrowRight size={15} />
                </Button>
              </Link>
              {/* Quick access links for all resources */}
              <div className="flex gap-2">
                <Link href="/calculadora-litio-glp" className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs font-semibold border-amber-500/30 text-amber-400 hover:bg-amber-500/10 gap-1.5"
                  >
                    <Zap size={13} />
                    Lítio vs GLP
                  </Button>
                </Link>
                <Link href="/downloads" className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs font-semibold border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 gap-1.5"
                  >
                    <Download size={13} />
                    Downloads Técnicos
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Lead capture form */}
          <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#10b981]/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-[#10b981]" />
                </div>
                <h3
                  className="text-2xl font-black text-white mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Acesso liberado!
                </h3>
                <p className="text-gray-400 mb-6">
                  Obrigado! Um especialista SK entrará em contato em breve com seus materiais.
                </p>
                <div className="flex flex-col gap-3">
                  <Link href="/downloads">
                    <Button className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold gap-2">
                      <Download size={16} />
                      Acessar Downloads
                    </Button>
                  </Link>
                  <Link href="/calculadora-litio-glp">
                    <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 font-bold gap-2">
                      <Zap size={16} />
                      Calculadora Lítio vs GLP
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Lock size={16} className="text-[#D32F2F]" />
                    <span className="text-white font-bold text-sm">Acesso Completo aos Recursos</span>
                  </div>
                  <h3
                    className="text-2xl font-black text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Libere o conteúdo completo
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Calculadoras interativas, comparativos técnicos e catálogos PDF — tudo gratuito.
                    Apenas nos informe quem você é.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <Input
                      placeholder="Seu nome *"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="E-mail corporativo *"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="WhatsApp"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                    />
                    <Input
                      placeholder="Empresa"
                      value={form.company}
                      onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={createLead.isPending}
                    className="w-full bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold py-3 gap-2 sk-btn-scale mt-2"
                  >
                    {createLead.isPending ? (
                      "Enviando..."
                    ) : (
                      <>
                        Liberar Acesso Gratuito
                        <ArrowRight size={16} />
                      </>
                    )}
                  </Button>

                  <p className="text-gray-600 text-[11px] text-center mt-2">
                    Sem spam. Seus dados são usados apenas para contato comercial SK.
                  </p>
                </form>

                {/* What you unlock */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
                    O que você desbloqueia:
                  </p>
                  <div className="space-y-2">
                    {[
                      "Calculadora Lítio vs GLP com TCO completo",
                      "Catálogos PDF Paletrans, MiMA e A1 Lithium",
                      "Fichas técnicas e dimensionais",
                      "Atendimento prioritário de especialista SK",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-[#10b981] shrink-0" />
                        <span className="text-gray-300 text-xs">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
