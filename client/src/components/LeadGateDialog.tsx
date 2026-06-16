import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Download, Lock, CheckCircle2 } from "lucide-react";

const STORAGE_KEY = "sk_lead_gate_unlocked";

type LeadGateDialogProps = {
  trigger: React.ReactNode;
  source: string;
  productInterest?: string;
  onUnlocked: () => void;
};

export default function LeadGateDialog({ trigger, source, productInterest, onUnlocked }: LeadGateDialogProps) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      localStorage.setItem(STORAGE_KEY, "1");
      setDone(true);
      setTimeout(() => {
        setOpen(false);
        setDone(false);
        onUnlocked();
      }, 1200);
    },
    onError: () => toast.error("Erro ao enviar. Tente novamente."),
  });

  const handleClick = () => {
    // Se já preencheu antes, libera direto
    if (localStorage.getItem(STORAGE_KEY)) {
      onUnlocked();
      return;
    }
    setOpen(true);
  };

  const handleSubmit = () => {
    if (!form.name || !form.email) {
      toast.error("Nome e e-mail são obrigatórios");
      return;
    }
    createLead.mutate({
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      company: form.company || undefined,
      source,
      productInterest,
      message: `Solicitou acesso a material: ${productInterest ?? source}`,
    });
  };

  return (
    <>
      <span onClick={handleClick} style={{ display: "contents", cursor: "pointer" }}>
        {trigger}
      </span>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          {done ? (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <CheckCircle2 size={48} className="text-green-500" />
              <h2 className="text-xl font-black text-gray-900">Acesso liberado!</h2>
              <p className="text-gray-500 text-sm">Abrindo o arquivo em instantes...</p>
            </div>
          ) : (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-[#D32F2F]/10 flex items-center justify-center">
                    <Lock size={18} className="text-[#D32F2F]" />
                  </div>
                  <div>
                    <DialogTitle className="text-lg">Acesso ao Material</DialogTitle>
                    <p className="text-xs text-gray-400">Gratuito — preencha para liberar</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-3 mt-2">
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3 border border-gray-100">
                  <Download size={16} className="text-[#D32F2F] flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">{productInterest ?? "Material técnico SK Empilhadeiras"}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Label className="text-xs">Nome *</Label>
                    <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Seu nome completo" className="h-9" />
                  </div>
                  <div className="col-span-2">
                    <Label className="text-xs">E-mail *</Label>
                    <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="seu@email.com.br" className="h-9" />
                  </div>
                  <div>
                    <Label className="text-xs">Telefone</Label>
                    <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(11) 9..." className="h-9" />
                  </div>
                  <div>
                    <Label className="text-xs">Empresa</Label>
                    <Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Nome da empresa" className="h-9" />
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={createLead.isPending}
                  className="w-full bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold"
                >
                  {createLead.isPending ? "Enviando..." : "Liberar Acesso Gratuito"}
                </Button>
                <p className="text-xs text-gray-400 text-center">
                  Seus dados são usados apenas para contato comercial. Sem spam.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
