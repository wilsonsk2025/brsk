import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { MessageCircle, Phone, Mail, MapPin, Clock, CheckCircle2, ChevronDown } from "lucide-react";

const ASSUNTOS_PREDEFINIDOS = [
  "Locação de Empilhadeiras",
  "Compra de Equipamentos Novos",
  "Equipamentos Usados",
  "Baterias de Lítio A1",
  "Manutenção e Assistência Técnica",
  "Solução VNA / Trilateral MiMA",
  "Orçamento Personalizado",
  "Outro assunto",
];

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de falar com um especialista da SK Empilhadeiras.")}`;

export default function Contato() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", subject: "", customSubject: "", message: "" });
  const [sent, setSent] = useState(false);

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      setSent(true);
      toast.success("Mensagem enviada! Entraremos em contato em breve.");
    },
    onError: () => {
      toast.error("Erro ao enviar. Tente novamente ou fale pelo WhatsApp.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return toast.error("Informe seu nome.");
    const subject = form.subject === "Outro assunto" ? form.customSubject || "Outro assunto" : form.subject;
    createLead.mutate({ ...form, source: "contato", productInterest: subject });
  };

  return (
    <PublicLayout title="Contato" description="Entre em contato com a SK Empilhadeiras. WhatsApp, telefone, e-mail ou formulário.">

      {/* Hero */}
      <section className="bg-[#0b0f19] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-4">Fale Conosco</Badge>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Conte com a <span className="text-[#D32F2F]">SK</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Nossa equipe está pronta para entender sua operação e apresentar a solução ideal. Sem pressão, com expertise real.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="sk-section bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Left: Contact Info */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Canais de Atendimento
              </h2>
              <div className="space-y-6">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 bg-[#25D366]/5 border border-[#25D366]/20 rounded-xl hover:border-[#25D366]/40 transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 flex items-center justify-center shrink-0">
                    <MessageCircle size={22} className="text-[#25D366]" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 group-hover:text-[#25D366] transition-colors">WhatsApp</div>
                    <div className="text-[#25D366] font-semibold">(11) 9.9351-1560</div>
                    <div className="text-gray-500 text-sm mt-0.5">Resposta rápida · Atendimento especializado</div>
                  </div>
                </a>
                <a href="tel:+551124491681"
                  className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-100 rounded-xl hover:border-[#D32F2F]/30 transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center shrink-0">
                    <Phone size={22} className="text-[#D32F2F]" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Telefone</div>
                    <div className="text-[#D32F2F] font-semibold">(11) 2449-1681</div>
                    <div className="text-gray-500 text-sm mt-0.5">Seg a Sex · 8h às 18h</div>
                  </div>
                </a>
                <a href="mailto:vendas@brsk.com.br"
                  className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-100 rounded-xl hover:border-[#D32F2F]/30 transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center shrink-0">
                    <Mail size={22} className="text-[#D32F2F]" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">E-mail Comercial</div>
                    <div className="text-[#D32F2F] font-semibold">vendas@brsk.com.br</div>
                    <div className="text-gray-500 text-sm mt-0.5">Propostas e orçamentos</div>
                  </div>
                </a>
                <div className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-100 rounded-xl">
                  <div className="w-11 h-11 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-[#D32F2F]" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Endereço</div>
                    <div className="text-gray-700 font-medium">Tv. Dr. Artur Bernardes, 71</div>
                    <div className="text-gray-500 text-sm">Vila São João Batista · Jundiaí — SP · CEP 13218-361</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                {sent ? (
                  <div className="text-center py-12">
                    <CheckCircle2 size={56} className="text-[#10b981] mx-auto mb-4" />
                    <h3 className="text-2xl font-black text-gray-900 mb-2">Mensagem Enviada!</h3>
                    <p className="text-gray-500">Nossa equipe entrará em contato em breve. Ou fale agora pelo WhatsApp.</p>
                    <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-6">
                      <Button className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold gap-2">
                        <MessageCircle size={16} /> Falar no WhatsApp
                      </Button>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Enviar Mensagem
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-1.5 block">Nome *</Label>
                        <Input id="name" placeholder="Seu nome" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
                      </div>
                      <div>
                        <Label htmlFor="company" className="text-sm font-semibold text-gray-700 mb-1.5 block">Empresa</Label>
                        <Input id="company" placeholder="Nome da empresa" value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-1.5 block">Telefone / WhatsApp</Label>
                        <Input id="phone" placeholder="(11) 9.0000-0000" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-1.5 block">E-mail</Label>
                        <Input id="email" type="email" placeholder="seu@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                      </div>
                    </div>
                    {/* Assunto */}
                    <div>
                      <Label htmlFor="subject" className="text-sm font-semibold text-gray-700 mb-1.5 block">Assunto</Label>
                      <div className="relative">
                        <select
                          id="subject"
                          value={form.subject}
                          onChange={e => setForm(p => ({ ...p, subject: e.target.value, customSubject: "" }))}
                          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 appearance-none pr-10 text-gray-700"
                        >
                          <option value="">Selecione um assunto...</option>
                          {ASSUNTOS_PREDEFINIDOS.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                      {form.subject === "Outro assunto" && (
                        <Input
                          className="mt-2"
                          placeholder="Descreva o assunto..."
                          value={form.customSubject}
                          onChange={e => setForm(p => ({ ...p, customSubject: e.target.value }))}
                        />
                      )}
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-sm font-semibold text-gray-700 mb-1.5 block">Mensagem</Label>
                      <Textarea id="message" placeholder="Descreva sua necessidade ou dúvida..." rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
                    </div>
                    <Button type="submit" className="w-full bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2 sk-btn-scale" disabled={createLead.isPending}>
                      {createLead.isPending ? "Enviando..." : "Enviar Mensagem"}
                    </Button>
                    <p className="text-xs text-gray-400 text-center">Seus dados são confidenciais e usados apenas para retorno comercial.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

    </PublicLayout>
  );
}
