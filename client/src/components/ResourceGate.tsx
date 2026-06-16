import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import {
  Lock,
  Unlock,
  ArrowRight,
  CheckCircle2,
  Calculator,
  Zap,
  Download,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

const STORAGE_KEY = "sk_resources_unlocked";

type ResourceGateProps = {
  resourceId: "calculadora-espaco" | "litio-vs-glp" | "downloads";
  children: React.ReactNode;
};

const resourceMeta = {
  "calculadora-espaco": {
    icon: Calculator,
    title: "Calculadora de Espaço",
    description:
      "Simule quantas posições de palete você pode ganhar com corredores estreitos VNA. Insira as dimensões do seu armazém e veja o resultado em segundos.",
    color: "#D32F2F",
    tag: "Ferramenta Gratuita",
    preview: [
      "Dimensionamento de corredor por tipo de equipamento",
      "Comparativo entre contrabalançada, retrátil e trilateral VNA",
      "Resultado em número de posições de palete",
      "Recomendação automática do melhor equipamento",
    ],
  },
  "litio-vs-glp": {
    icon: Zap,
    title: "Calculadora Lítio vs GLP",
    description:
      "Calcule o TCO (Custo Total de Propriedade) e o payback real da migração de GLP para lítio. Dados reais de mercado, resultado em segundos.",
    color: "#f59e0b",
    tag: "Calculadora TCO",
    preview: [
      "Comparativo de custo por hora de operação",
      "Cálculo de payback da migração para lítio",
      "Análise de produtividade e tempo de recarga",
      "Impacto ambiental e emissões de CO₂",
    ],
  },
  downloads: {
    icon: Download,
    title: "Downloads Técnicos",
    description:
      "Fichas técnicas, manuais e catálogos PDF das linhas Paletrans, MiMA e A1 Lithium. Especificações completas, dimensões e capacidades.",
    color: "#10b981",
    tag: "Catálogos PDF",
    preview: [
      "Catálogo completo Paletrans (elétricas e manuais)",
      "Fichas técnicas MiMA — trilaterais e sideloaders",
      "Especificações A1 Lithium — baterias de lítio",
      "Manuais de operação e manutenção",
    ],
  },
};

export default function ResourceGate({ resourceId, children }: ResourceGateProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });
  const [submitted, setSubmitted] = useState(false);

  const meta = resourceMeta[resourceId];
  const Icon = meta.icon;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        if (data?.unlocked) {
          setUnlocked(true);
        }
      }
    } catch {
      // ignore
    }
    setChecked(true);
  }, []);

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked: true, ts: Date.now() }));
      } catch {
        // ignore
      }
      setSubmitted(true);
      toast.success("Acesso liberado! Aproveite os recursos SK.");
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
      source: `recurso-${resourceId}`,
      productInterest: meta.title,
    });
  };

  const handleUnlock = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked: true, ts: Date.now() }));
    } catch {
      // ignore
    }
    setUnlocked(true);
  };

  // Not yet checked localStorage — avoid flash
  if (!checked) return null;

  // Already unlocked — show content directly
  if (unlocked) return <>{children}</>;

  // After form submission — show unlock button
  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-[#10b981]/10 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-[#10b981]" />
          </div>
          <Badge className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20 mb-3">
            Acesso Liberado
          </Badge>
          <h2
            className="text-2xl font-black text-gray-900 mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Tudo certo!
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Obrigado! Um especialista SK entrará em contato em breve. Agora você tem acesso completo
            a todos os recursos.
          </p>
          <Button
            onClick={handleUnlock}
            className="w-full bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2 sk-btn-scale"
          >
            <Unlock size={16} />
            Acessar {meta.title}
            <ArrowRight size={15} />
          </Button>
        </div>
      </div>
    );
  }

  // Gate — show preview + form
  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 90%, ${meta.color} 0%, transparent 40%), radial-gradient(circle at 90% 10%, #1e293b 0%, transparent 50%)`,
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ backgroundColor: `${meta.color}20` }}
          >
            <Icon size={28} style={{ color: meta.color }} />
          </div>
          <Badge
            className="mb-4 font-semibold"
            style={{ backgroundColor: `${meta.color}20`, color: meta.color, borderColor: `${meta.color}30` }}
          >
            {meta.tag}
          </Badge>
          <h1
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {meta.title}
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            {meta.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Preview of what's inside */}
          <div className="space-y-4">
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <Lock size={16} className="text-gray-400" />
                <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider">
                  O que você vai acessar
                </span>
              </div>
              <div className="space-y-3">
                {meta.preview.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <ChevronRight size={15} style={{ color: meta.color }} className="shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust signals */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
                Por que se identificar?
              </p>
              <div className="space-y-2">
                {[
                  "Acesso gratuito a todos os recursos SK",
                  "Especialista disponível para dúvidas técnicas",
                  "Sem spam — apenas conteúdo relevante",
                  "Dados protegidos e não compartilhados",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-[#10b981] shrink-0" />
                    <span className="text-gray-400 text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white/[0.05] border border-white/10 rounded-3xl p-8">
            <div className="mb-6">
              <h2
                className="text-2xl font-black text-white mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Libere o acesso gratuito
              </h2>
              <p className="text-gray-400 text-sm">
                Preencha seus dados para desbloquear este e todos os outros recursos SK.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                placeholder="Seu nome *"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                required
              />
              <Input
                type="email"
                placeholder="E-mail corporativo *"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D32F2F]/50"
                required
              />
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
                className="w-full text-white font-bold py-3 gap-2 sk-btn-scale mt-2"
                style={{ backgroundColor: meta.color }}
              >
                {createLead.isPending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </span>
                ) : (
                  <>
                    <Unlock size={16} />
                    Liberar Acesso Gratuito
                    <ArrowRight size={15} />
                  </>
                )}
              </Button>

              <p className="text-gray-600 text-[11px] text-center mt-2">
                Sem spam. Seus dados são usados apenas para contato comercial SK.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
