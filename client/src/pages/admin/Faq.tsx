import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import AdminGuard from "@/components/AdminGuard";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { HelpCircle, Plus, Pencil, Trash2, ChevronDown, ChevronUp, Eye, EyeOff } from "lucide-react";

const CATEGORIES = [
  { value: "geral", label: "Geral", color: "bg-gray-100 text-gray-700" },
  { value: "locacao", label: "Locação", color: "bg-blue-100 text-blue-700" },
  { value: "manutencao", label: "Manutenção", color: "bg-orange-100 text-orange-700" },
  { value: "produtos", label: "Produtos", color: "bg-green-100 text-green-700" },
  { value: "financeiro", label: "Financeiro", color: "bg-purple-100 text-purple-700" },
];

type FaqItem = {
  id: number;
  question: string;
  answer: string;
  category: string | null;
  order: number | null;
  active: boolean;
  createdAt: Date;
};

type FormData = {
  question: string;
  answer: string;
  category: string;
  order: number;
  active: boolean;
};

const emptyForm: FormData = {
  question: "",
  answer: "",
  category: "geral",
  order: 0,
  active: true,
};

export default function AdminFaq() {
  const utils = trpc.useUtils();
  const { data: faqs = [], isLoading } = trpc.faqs.listAdmin.useQuery();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filterCategory, setFilterCategory] = useState("all");

  const createMut = trpc.faqs.create.useMutation({
    onSuccess: () => {
      toast.success("Pergunta criada com sucesso!");
      utils.faqs.listAdmin.invalidate();
      setIsOpen(false);
      setForm(emptyForm);
    },
    onError: (e) => toast.error(e.message),
  });

  const updateMut = trpc.faqs.update.useMutation({
    onSuccess: () => {
      toast.success("Pergunta atualizada!");
      utils.faqs.listAdmin.invalidate();
      setIsOpen(false);
      setEditingId(null);
      setForm(emptyForm);
    },
    onError: (e) => toast.error(e.message),
  });

  const deleteMut = trpc.faqs.delete.useMutation({
    onSuccess: () => {
      toast.success("Pergunta removida.");
      utils.faqs.listAdmin.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const toggleActiveMut = trpc.faqs.update.useMutation({
    onSuccess: () => utils.faqs.listAdmin.invalidate(),
  });

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setIsOpen(true);
  }

  function openEdit(item: FaqItem) {
    setEditingId(item.id);
    setForm({
      question: item.question,
      answer: item.answer,
      category: item.category || "geral",
      order: item.order || 0,
      active: item.active,
    });
    setIsOpen(true);
  }

  function handleSubmit() {
    const payload = {
      question: form.question,
      answer: form.answer,
      category: form.category,
      order: form.order,
      active: form.active,
    };
    if (editingId) {
      updateMut.mutate({ id: editingId, ...payload });
    } else {
      createMut.mutate(payload);
    }
  }

  const filtered = faqs.filter((f) => {
    const matchSearch =
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === "all" || f.category === filterCategory;
    return matchSearch && matchCategory;
  });

  const getCategoryInfo = (cat: string | null) =>
    CATEGORIES.find((c) => c.value === (cat || "geral")) || CATEGORIES[0];

  return (
    <AdminGuard>
      <DashboardLayout>
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">
                <HelpCircle size={12} className="mr-1" /> FAQ
              </Badge>
              <h1 className="text-2xl font-black text-gray-900">Perguntas Frequentes</h1>
              <p className="text-gray-500 text-sm mt-1">
                Gerencie as perguntas e respostas exibidas no site.
              </p>
            </div>
            <Button onClick={openCreate} className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white gap-2">
              <Plus size={16} /> Nova Pergunta
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-gray-900">{faqs.length}</div>
              <div className="text-xs text-gray-500 mt-1">Total</div>
            </div>
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-green-600">{faqs.filter((f) => f.active).length}</div>
              <div className="text-xs text-gray-500 mt-1">Ativas</div>
            </div>
            {CATEGORIES.slice(1, 3).map((cat) => (
              <div key={cat.value} className="bg-white rounded-xl border p-4 text-center">
                <div className="text-2xl font-black text-gray-900">
                  {faqs.filter((f) => f.category === cat.value).length}
                </div>
                <div className="text-xs text-gray-500 mt-1">{cat.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Buscar perguntas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterCategory("all")}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filterCategory === "all" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Todas
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setFilterCategory(cat.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    filterCategory === cat.value ? "bg-gray-900 text-white" : `${cat.color} hover:opacity-80`
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ List */}
          {isLoading ? (
            <div className="text-center py-12 text-gray-400">Carregando...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <HelpCircle size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-medium">Nenhuma pergunta cadastrada</p>
              <p className="text-sm mt-1">Clique em "Nova Pergunta" para adicionar a primeira.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item) => {
                const catInfo = getCategoryInfo(item.category);
                const isExpanded = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl border transition-all ${!item.active ? "opacity-60" : ""}`}
                  >
                    <div className="flex items-center gap-3 p-4">
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="flex-1 text-left flex items-center gap-3 min-w-0"
                      >
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${catInfo.color}`}>
                          {catInfo.label}
                        </span>
                        <span className="font-medium text-gray-900 truncate">{item.question}</span>
                        {isExpanded ? (
                          <ChevronUp size={16} className="shrink-0 text-gray-400" />
                        ) : (
                          <ChevronDown size={16} className="shrink-0 text-gray-400" />
                        )}
                      </button>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => toggleActiveMut.mutate({ id: item.id, active: !item.active })}
                          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                          title={item.active ? "Desativar" : "Ativar"}
                        >
                          {item.active ? (
                            <Eye size={14} className="text-green-600" />
                          ) : (
                            <EyeOff size={14} className="text-gray-400" />
                          )}
                        </button>
                        <button
                          onClick={() => openEdit(item)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                          title="Editar"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Remover esta pergunta?`)) deleteMut.mutate({ id: item.id });
                          }}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="px-4 pb-4 border-t pt-3">
                        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{item.answer}</p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                          <span>Ordem: {item.order || 0}</span>
                          <span>Status: {item.active ? "Ativo" : "Inativo"}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal */}
        <Dialog open={isOpen} onOpenChange={(v) => { setIsOpen(v); if (!v) { setEditingId(null); setForm(emptyForm); } }}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Pergunta" : "Nova Pergunta"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <Label>Pergunta *</Label>
                <Input
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  placeholder="Ex: Qual é o prazo mínimo de locação?"
                />
              </div>
              <div>
                <Label>Resposta *</Label>
                <Textarea
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  placeholder="Escreva a resposta completa..."
                  rows={5}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Categoria</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Ordem de Exibição</Label>
                  <Input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                    min={0}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={form.active}
                  onCheckedChange={(v) => setForm({ ...form, active: v })}
                  id="faq-active-switch"
                />
                <Label htmlFor="faq-active-switch">Ativo (visível no site)</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancelar</Button>
              <Button
                onClick={handleSubmit}
                disabled={!form.question || !form.answer || createMut.isPending || updateMut.isPending}
                className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white"
              >
                {createMut.isPending || updateMut.isPending ? "Salvando..." : editingId ? "Salvar Alterações" : "Criar Pergunta"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </AdminGuard>
  );
}
