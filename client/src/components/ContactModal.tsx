import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, CheckCircle2, Phone } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

type BrandEnum = "Paletrans" | "MiMA" | "A1 Lithium" | "Outro";

export interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  brand?: BrandEnum;
  product?: string;
  intent?: string;
  subject?: string;
  accentColor?: string;
  brandLogo?: string;
}

const SK_WHATSAPP = "5511993511560";

function buildWhatsAppMessage(data: {
  name: string;
  company: string;
  phone: string;
  brand: string;
  product: string;
  intent: string;
  message: string;
}) {
  const lines = [
    `Olá, SK Empilhadeiras! 👋`,
    ``,
    `*Nome:* ${data.name}`,
    data.company ? `*Empresa:* ${data.company}` : null,
    `*Telefone:* ${data.phone}`,
    ``,
    `*Interesse:* ${data.intent}`,
    data.brand ? `*Marca:* ${data.brand}` : null,
    data.product ? `*Modelo:* ${data.product}` : null,
    ``,
    data.message ? `*Mensagem:* ${data.message}` : null,
    ``,
    `_Enviado pelo site brsk.com.br_`,
  ]
    .filter(Boolean)
    .join("\n");
  return encodeURIComponent(lines);
}

const INTENT_OPTIONS = [
  { value: "Cotação de equipamento novo", label: "Cotação — Equipamento Novo" },
  { value: "Cotação de locação", label: "Cotação — Locação" },
  { value: "Informações técnicas", label: "Informações Técnicas" },
  { value: "Manutenção e peças", label: "Manutenção e Peças" },
  { value: "Trade-In / Avaliação de usado", label: "Trade-In / Avaliação de Usado" },
  { value: "Outro assunto", label: "Outro Assunto" },
];

export default function ContactModal({
  open,
  onClose,
  brand,
  product = "",
  intent = "",
  subject = "",
  accentColor = "#D32F2F",
  brandLogo,
}: ContactModalProps) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    brand: brand as BrandEnum | undefined,
    product: product,
    intent: intent || INTENT_OPTIONS[0].value,
    message: subject,
  });
  const [submitted, setSubmitted] = useState(false);

  const createQuotation = trpc.quotations.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (err) => {
      toast.error("Erro ao enviar. Tente pelo WhatsApp.");
      console.error(err);
    },
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Preencha nome e telefone.");
      return;
    }
    createQuotation.mutate({
      name: form.name,
      company: form.company,
      phone: form.phone,
      email: form.email,
      brand: (form.brand || brand || "Outro") as BrandEnum,
      equipmentType: form.product || product,
      message: `[${form.intent}] ${form.message}`.trim(),
      source: "contact-modal",
    });
  };

  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage({
      name: form.name || "(não informado)",
      company: form.company,
      phone: form.phone || "(não informado)",
      brand: form.brand || brand || "",
      product: form.product || product,
      intent: form.intent,
      message: form.message,
    });
    window.open(`https://wa.me/${SK_WHATSAPP}?text=${msg}`, "_blank");
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({
      name: "",
      company: "",
      phone: "",
      email: "",
      brand: brand,
      product: product,
      intent: intent || INTENT_OPTIONS[0].value,
      message: subject,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg w-full p-0 overflow-hidden rounded-2xl">
        {/* Header colorido */}
        <div
          className="px-6 py-5 text-white"
          style={{ background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}cc 100%)` }}
        >
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              {brandLogo && (
                <img src={brandLogo} alt="Logo" className="h-7 object-contain brightness-0 invert" />
              )}
              <DialogTitle className="text-white text-xl font-black" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Fale com a SK
              </DialogTitle>
            </div>
            <p className="text-white/80 text-sm">
              Resposta em até 2h em horário comercial. Sem compromisso.
            </p>
          </DialogHeader>
          {/* Badges de contexto */}
          <div className="flex flex-wrap gap-2 mt-3">
            {brand && (
              <Badge className="bg-white/20 text-white border-white/30 text-xs">
                {brand}
              </Badge>
            )}
            {product && (
              <Badge className="bg-white/20 text-white border-white/30 text-xs">
                {product}
              </Badge>
            )}
          </div>
        </div>

        {submitted ? (
          /* Estado de sucesso */
          <div className="p-8 text-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: `${accentColor}15` }}
            >
              <CheckCircle2 size={32} style={{ color: accentColor }} />
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Mensagem enviada!
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Nossa equipe retornará em breve. Prefere resposta imediata?
            </p>
            <Button
              className="w-full font-bold h-12 text-white"
              style={{ backgroundColor: "#25D366" }}
              onClick={handleWhatsApp}
            >
              <MessageCircle size={18} className="mr-2" />
              Continuar pelo WhatsApp
            </Button>
            <Button variant="ghost" className="w-full mt-2 text-gray-500" onClick={handleClose}>
              Fechar
            </Button>
          </div>
        ) : (
          /* Formulário */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Intenção */}
            <div>
              <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                O que você precisa?
              </Label>
              <Select value={form.intent} onValueChange={(v) => handleChange("intent", v)}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INTENT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Nome + Empresa */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                  Nome *
                </Label>
                <Input
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="h-11"
                  required
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                  Empresa
                </Label>
                <Input
                  placeholder="Sua empresa"
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            {/* Telefone + E-mail */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                  WhatsApp / Telefone *
                </Label>
                <Input
                  placeholder="(11) 9 9999-9999"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="h-11"
                  required
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                  E-mail
                </Label>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            {/* Mensagem */}
            <div>
              <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                Mensagem (opcional)
              </Label>
              <Textarea
                placeholder="Descreva sua necessidade, quantidade, aplicação..."
                value={form.message}
                onChange={(e) => handleChange("message", e.target.value)}
                className="resize-none h-20 text-sm"
              />
            </div>

            {/* Botões */}
            <div className="flex gap-3 pt-1">
              <Button
                type="submit"
                className="flex-1 font-bold h-12 text-white"
                style={{ backgroundColor: accentColor }}
                disabled={createQuotation.isPending}
              >
                <Send size={16} className="mr-2" />
                {createQuotation.isPending ? "Enviando..." : "Enviar"}
              </Button>
              <Button
                type="button"
                className="flex-1 font-bold h-12 text-white"
                style={{ backgroundColor: "#25D366" }}
                onClick={handleWhatsApp}
              >
                <MessageCircle size={16} className="mr-2" />
                WhatsApp
              </Button>
            </div>

            <p className="text-center text-xs text-gray-400">
              Ou ligue direto:{" "}
              <a href="tel:+551124491681" className="font-semibold text-gray-600 hover:underline">
                <Phone size={11} className="inline mr-0.5" />
                (11) 2449-1681
              </a>
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
