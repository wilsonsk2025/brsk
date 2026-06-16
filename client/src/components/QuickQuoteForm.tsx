import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";

// Mapa de configurações visuais por marca
const BRAND_CONFIG: Record<
  string,
  {
    color: string;
    bgColor: string;
    borderColor: string;
    lightBg: string;
    badgeStyle: React.CSSProperties;
    buttonStyle: React.CSSProperties;
    accentText: string;
    equipmentTypes: string[];
    whatsappBase: string;
  }
> = {
  Paletrans: {
    color: "#003087",
    bgColor: "rgba(0,48,135,0.08)",
    borderColor: "rgba(0,48,135,0.25)",
    lightBg: "#f0f4ff",
    badgeStyle: { backgroundColor: "#003087", color: "white" },
    buttonStyle: { backgroundColor: "#003087", color: "white" },
    accentText: "text-[#003087]",
    equipmentTypes: [
      "Transpalet Elétrico (PT/PTL)",
      "Empilhadeira Retrátil (PR i-series)",
      "Empilhadeira Patolada (PX/TMe)",
      "Contrabalançada Elétrica (PC/TE)",
      "Equipamento Manual",
      "Outro / Não sei ainda",
    ],
    whatsappBase:
      "https://wa.me/5511993511560?text=Ol%C3%A1!%20Tenho%20interesse%20em%20equipamentos%20Paletrans.%20",
  },
  MiMA: {
    color: "#C8102E",
    bgColor: "rgba(200,16,46,0.08)",
    borderColor: "rgba(200,16,46,0.25)",
    lightBg: "#fff0f2",
    badgeStyle: { backgroundColor: "#C8102E", color: "white" },
    buttonStyle: { backgroundColor: "#C8102E", color: "white" },
    accentText: "text-[#C8102E]",
    equipmentTypes: [
      "Trilateral VNA (corredor estreito)",
      "Retrátil MiMA",
      "Pantográfica MiMA",
      "Não sei — quero consultoria",
    ],
    whatsappBase:
      "https://wa.me/5511993511560?text=Ol%C3%A1!%20Tenho%20interesse%20em%20empilhadeiras%20MiMA%20VNA.%20",
  },
  "A1 Lithium": {
    color: "#16a34a",
    bgColor: "rgba(22,163,74,0.08)",
    borderColor: "rgba(22,163,74,0.25)",
    lightBg: "#f0fdf4",
    badgeStyle: { backgroundColor: "#16a34a", color: "white" },
    buttonStyle: { backgroundColor: "#16a34a", color: "white" },
    accentText: "text-green-700",
    equipmentTypes: [
      "Bateria de Lítio para Empilhadeira",
      "Bateria para Transpalet",
      "Sistema de carregamento",
      "Outro",
    ],
    whatsappBase:
      "https://wa.me/5511993511560?text=Ol%C3%A1!%20Tenho%20interesse%20em%20baterias%20A1%20Lithium.%20",
  },
};

interface QuickQuoteFormProps {
  /** Marca pré-selecionada: "Paletrans" | "MiMA" | "A1 Lithium" */
  defaultBrand: "Paletrans" | "MiMA" | "A1 Lithium";
  /** Página de origem para rastreamento */
  source?: string;
}

export function QuickQuoteForm({ defaultBrand, source }: QuickQuoteFormProps) {
  const cfg = BRAND_CONFIG[defaultBrand] ?? BRAND_CONFIG["Paletrans"];

  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    brand: defaultBrand as "Paletrans" | "MiMA" | "A1 Lithium" | "Outro",
    equipmentType: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const createMut = trpc.quotations.create.useMutation({
    onSuccess: () => setSubmitted(true),
    onError: (err) =>
      setErrors({ _global: err.message || "Erro ao enviar. Tente novamente." }),
  });

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = "Informe seu nome (mínimo 2 caracteres)";
    if (!form.phone.trim() || form.phone.trim().length < 8)
      e.phone = "Informe um telefone válido";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "E-mail inválido";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    createMut.mutate({ ...form, source: source || `solucoes-${defaultBrand.toLowerCase()}` });
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ backgroundColor: cfg.bgColor, border: `2px solid ${cfg.borderColor}` }}
        >
          <CheckCircle2 size={40} style={{ color: cfg.color }} />
        </div>
        <h3
          className="text-2xl font-black mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: cfg.color }}
        >
          Cotação Recebida!
        </h3>
        <p className="text-gray-600 mb-6 max-w-md">
          Obrigado, <strong>{form.name}</strong>! Nossa equipe entrará em contato em breve pelo
          número informado. Você também pode falar conosco agora pelo WhatsApp.
        </p>
        <Button
          size="lg"
          className="font-bold px-8"
          style={cfg.buttonStyle}
          onClick={() => window.open(cfg.whatsappBase, "_blank")}
        >
          <MessageCircle size={18} className="mr-2" />
          Falar pelo WhatsApp agora
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Marca pré-selecionada (visual) */}
      <div
        className="flex items-center gap-3 p-3 rounded-xl"
        style={{ backgroundColor: cfg.bgColor, border: `1px solid ${cfg.borderColor}` }}
      >
        <Tag size={16} style={{ color: cfg.color }} />
        <span className="text-sm font-semibold" style={{ color: cfg.color }}>
          Cotação para equipamentos <strong>{defaultBrand}</strong>
        </span>
      </div>

      {/* Linha 1: Nome + Empresa */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Nome <span className="text-red-500">*</span>
          </label>
          <Input
            name="name"
            placeholder="Seu nome completo"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "border-red-400" : ""}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Empresa</label>
          <Input
            name="company"
            placeholder="Nome da empresa"
            value={form.company}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Linha 2: Telefone + E-mail */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Telefone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <Input
            name="phone"
            type="tel"
            placeholder="(11) 9 9999-9999"
            value={form.phone}
            onChange={handleChange}
            className={errors.phone ? "border-red-400" : ""}
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">E-mail</label>
          <Input
            name="email"
            type="email"
            placeholder="seu@email.com.br"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "border-red-400" : ""}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>
      </div>

      {/* Tipo de equipamento */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Equipamento de interesse
        </label>
        <select
          name="equipmentType"
          value={form.equipmentType}
          onChange={handleChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Selecione o tipo de equipamento...</option>
          {cfg.equipmentTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Mensagem */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Mensagem / Detalhes adicionais
        </label>
        <Textarea
          name="message"
          placeholder="Descreva sua necessidade: capacidade, altura de elevação, ambiente de uso, quantidade de equipamentos..."
          value={form.message}
          onChange={handleChange}
          rows={3}
          className="resize-none"
        />
      </div>

      {/* Erro global */}
      {errors._global && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-3">
          {errors._global}
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full font-bold h-12 text-base"
        style={cfg.buttonStyle}
        disabled={createMut.isPending}
      >
        {createMut.isPending ? (
          <>
            <Loader2 size={18} className="mr-2 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={18} className="mr-2" />
            Solicitar Cotação Gratuita
          </>
        )}
      </Button>

      <p className="text-xs text-gray-400 text-center">
        Seus dados são protegidos. Retornamos em até 1 dia útil.
      </p>
    </form>
  );
}
