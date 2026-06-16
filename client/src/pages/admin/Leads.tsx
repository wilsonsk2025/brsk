import { useState, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import AdminGuard from "@/components/AdminGuard";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  new: { label: "Novo", color: "bg-blue-100 text-blue-700 border-blue-200" },
  contacted: { label: "Contatado", color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  qualified: { label: "Qualificado", color: "bg-green-100 text-green-700 border-green-200" },
  closed: { label: "Fechado", color: "bg-gray-100 text-gray-500 border-gray-200" },
};

const SOURCE_LABELS: Record<string, string> = {
  website: "Site",
  contato: "Contato",
  downloads: "Downloads",
  calculadora: "Calculadora",
  trade_in: "Trade-In",
  aluguel: "Aluguel",
  produtos: "Produtos",
};

type Lead = {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  message?: string | null;
  source?: string | null;
  productInterest?: string | null;
  notes?: string | null;
  campaignMessage?: string | null;
  campaignSentAt?: Date | null;
  status: "new" | "contacted" | "qualified" | "closed";
  createdAt: Date;
};

export default function AdminLeads() {
  const { data: leads = [], refetch } = trpc.leads.list.useQuery();
  const updateStatus = trpc.leads.updateStatus.useMutation({ onSuccess: () => refetch() });
  const updateLead = trpc.leads.update.useMutation({ onSuccess: () => { refetch(); toast.success("Lead atualizado"); } });
  const deleteLead = trpc.leads.delete.useMutation({ onSuccess: () => { refetch(); toast.success("Lead removido"); } });
  const exportCsv = trpc.leads.exportCsv.useMutation();
  const sendCampaign = trpc.leads.sendCampaign.useMutation({
    onSuccess: (data) => { toast.success(`Campanha registrada para ${data.count} lead(s)`); setCampaignOpen(false); setSelectedIds([]); },
  });

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSource, setFilterSource] = useState("all");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState("");
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [campaignMsg, setCampaignMsg] = useState("");
  const [campaignChannel, setCampaignChannel] = useState<"whatsapp" | "email">("whatsapp");

  const filtered = useMemo(() => {
    return (leads as Lead[]).filter((l) => {
      const q = search.toLowerCase();
      const matchSearch = !q || [l.name, l.company, l.email, l.phone, l.source].some(v => v?.toLowerCase().includes(q));
      const matchStatus = filterStatus === "all" || l.status === filterStatus;
      const matchSource = filterSource === "all" || l.source === filterSource;
      return matchSearch && matchStatus && matchSource;
    });
  }, [leads, search, filterStatus, filterSource]);

  const allSources = useMemo(() => Array.from(new Set((leads as Lead[]).map(l => l.source).filter(Boolean))), [leads]);

  const toggleSelect = (id: number) =>
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const toggleSelectAll = () =>
    setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map(l => l.id));

  const openDetail = (lead: Lead) => {
    setDetailLead(lead);
    setNotes(lead.notes ?? "");
  };

  const saveNotes = () => {
    if (!detailLead) return;
    updateLead.mutate({ id: detailLead.id, notes });
    setDetailLead(null);
  };

  const handleExportCsv = async () => {
    const result = await exportCsv.mutateAsync();
    const blob = new Blob([result.csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-sk-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exportado com sucesso");
  };

  const whatsappUrl = (phone: string, msg?: string) => {
    const clean = phone.replace(/\D/g, "");
    const num = clean.startsWith("55") ? clean : `55${clean}`;
    return `https://wa.me/${num}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: (leads as Lead[]).length };
    (leads as Lead[]).forEach(l => { c[l.status] = (c[l.status] ?? 0) + 1; });
    return c;
  }, [leads]);

  return (
    <AdminGuard>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">CRM</Badge>
              <h1 className="text-2xl font-black text-gray-900">Leads</h1>
              <p className="text-gray-500 text-sm mt-1">{(leads as Lead[]).length} contatos recebidos</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {selectedIds.length > 0 && (
                <Button variant="outline" size="sm" onClick={() => setCampaignOpen(true)} className="border-green-300 text-green-700 hover:bg-green-50">
                  📣 Campanha ({selectedIds.length})
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleExportCsv} disabled={exportCsv.isPending}>
                ⬇ Exportar CSV
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { key: "all", label: "Todos" },
              { key: "new", label: "Novos" },
              { key: "contacted", label: "Contatados" },
              { key: "qualified", label: "Qualificados" },
              { key: "closed", label: "Fechados" },
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setFilterStatus(s.key)}
                className={`rounded-xl border p-3 text-left transition-all ${filterStatus === s.key ? "border-[#D32F2F] bg-[#D32F2F]/5" : "border-gray-200 hover:border-gray-300"}`}
              >
                <div className="text-2xl font-black text-gray-900">{counts[s.key] ?? 0}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Input placeholder="Buscar por nome, empresa, e-mail..." value={search} onChange={e => setSearch(e.target.value)} className="flex-1" />
            <Select value={filterSource} onValueChange={setFilterSource}>
              <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="Origem" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as origens</SelectItem>
                {allSources.map(s => (
                  <SelectItem key={s!} value={s!}>{SOURCE_LABELS[s!] ?? s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0} onChange={toggleSelectAll} className="rounded" />
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Nome / Empresa</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Contato</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Origem</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Interesse</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Data</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.length === 0 && (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">Nenhum lead encontrado</td></tr>
                  )}
                  {filtered.map((lead) => (
                    <tr key={lead.id} className={`hover:bg-gray-50 transition-colors ${selectedIds.includes(lead.id) ? "bg-blue-50" : ""}`}>
                      <td className="px-4 py-3">
                        <input type="checkbox" checked={selectedIds.includes(lead.id)} onChange={() => toggleSelect(lead.id)} className="rounded" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-gray-900">{lead.name}</div>
                        {lead.company && <div className="text-xs text-gray-500">{lead.company}</div>}
                        {lead.notes && <div className="text-xs text-amber-600 mt-0.5">📝 Tem notas</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          {lead.phone && (
                            <a href={whatsappUrl(lead.phone)} target="_blank" rel="noreferrer" className="text-green-600 hover:text-green-700 text-xs flex items-center gap-1 font-medium">
                              <span>💬</span> {lead.phone}
                            </a>
                          )}
                          {lead.email && (
                            <a href={`mailto:${lead.email}`} className="text-blue-600 hover:text-blue-700 text-xs flex items-center gap-1">
                              <span>✉</span> {lead.email}
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {SOURCE_LABELS[lead.source ?? ""] ?? lead.source ?? "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600 max-w-[140px] truncate">
                        {lead.productInterest || lead.message || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <Select value={lead.status} onValueChange={(v) => updateStatus.mutate({ id: lead.id, status: v as Lead["status"] })}>
                          <SelectTrigger className={`h-7 text-xs border px-2 py-0 rounded-full w-32 ${STATUS_LABELS[lead.status]?.color}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(STATUS_LABELS).map(([k, v]) => (
                              <SelectItem key={k} value={k}>{v.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => openDetail(lead)}>📝</Button>
                          {lead.phone && (
                            <a href={whatsappUrl(lead.phone)} target="_blank" rel="noreferrer">
                              <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-green-600">💬</Button>
                            </a>
                          )}
                          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-red-500"
                            onClick={() => { if (confirm("Remover este lead?")) deleteLead.mutate({ id: lead.id }); }}>🗑</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <Dialog open={!!detailLead} onOpenChange={() => setDetailLead(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Lead: {detailLead?.name}</DialogTitle></DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div><span className="text-gray-500">Empresa:</span> <span className="font-medium">{detailLead?.company || "—"}</span></div>
                <div><span className="text-gray-500">Telefone:</span> <span className="font-medium">{detailLead?.phone || "—"}</span></div>
                <div><span className="text-gray-500">E-mail:</span> <span className="font-medium">{detailLead?.email || "—"}</span></div>
                <div><span className="text-gray-500">Origem:</span> <span className="font-medium">{SOURCE_LABELS[detailLead?.source ?? ""] ?? detailLead?.source ?? "—"}</span></div>
                <div className="col-span-2"><span className="text-gray-500">Interesse:</span> <span className="font-medium">{detailLead?.productInterest || "—"}</span></div>
                {detailLead?.message && (
                  <div className="col-span-2"><span className="text-gray-500">Mensagem:</span> <p className="text-gray-700 mt-1 bg-gray-50 rounded p-2">{detailLead.message}</p></div>
                )}
              </div>
              {detailLead?.campaignSentAt && (
                <div className="bg-amber-50 border border-amber-200 rounded p-2 text-xs text-amber-700">
                  Última campanha: {new Date(detailLead.campaignSentAt).toLocaleDateString("pt-BR")} — <span className="italic">{detailLead.campaignMessage}</span>
                </div>
              )}
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Notas internas</label>
                <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Anotações sobre este lead..." rows={4} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailLead(null)}>Cancelar</Button>
              <Button onClick={saveNotes} disabled={updateLead.isPending}>Salvar notas</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={campaignOpen} onOpenChange={setCampaignOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Campanha — {selectedIds.length} lead(s)</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Canal</label>
                <Select value={campaignChannel} onValueChange={v => setCampaignChannel(v as "whatsapp" | "email")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whatsapp">💬 WhatsApp</SelectItem>
                    <SelectItem value="email">✉ E-mail</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Mensagem</label>
                <Textarea value={campaignMsg} onChange={e => setCampaignMsg(e.target.value)} placeholder="Ex: Olá! Temos uma novidade especial para você..." rows={5} />
              </div>
              {campaignChannel === "whatsapp" && campaignMsg && (
                <div className="bg-green-50 border border-green-200 rounded p-3 text-xs text-green-700 space-y-1">
                  <p className="font-semibold">Links WhatsApp:</p>
                  {selectedIds.slice(0, 5).map(id => {
                    const lead = (leads as Lead[]).find(l => l.id === id);
                    if (!lead?.phone) return null;
                    return (
                      <a key={id} href={whatsappUrl(lead.phone, campaignMsg)} target="_blank" rel="noreferrer" className="block underline hover:text-green-800">
                        {lead.name} — {lead.phone}
                      </a>
                    );
                  })}
                  {selectedIds.length > 5 && <p>...e mais {selectedIds.length - 5} leads</p>}
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCampaignOpen(false)}>Cancelar</Button>
              <Button onClick={() => sendCampaign.mutate({ leadIds: selectedIds, message: campaignMsg, channel: campaignChannel })}
                disabled={!campaignMsg.trim() || sendCampaign.isPending} className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white">
                Registrar Campanha
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </AdminGuard>
  );
}
