import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import AdminGuard from "@/components/AdminGuard";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";

type Brand = {
  id: number;
  slug: string;
  name: string;
  description?: string | null | undefined;
  shortDescription?: string | null | undefined;
  logoUrl?: string | null | undefined;
  accentColor?: string | null | undefined;
  websiteUrl?: string | null | undefined;
  internalPageUrl?: string | null | undefined;
  catalogUrl?: string | null | undefined;
  tagline?: string | null | undefined;
  lpEnabled?: boolean;
  lpContent?: string | null | undefined;
  order?: number;
  active?: boolean;
};

const emptyForm: Omit<Brand, "id"> = {
  slug: "",
  name: "",
  description: undefined,
  shortDescription: undefined,
  logoUrl: "",
  accentColor: "#D32F2F",
  websiteUrl: "",
  internalPageUrl: "",
  catalogUrl: "",
  tagline: "",
  lpEnabled: false,
  lpContent: "",
  order: 0,
  active: true,
};

export default function AdminMarcas() {
  const { data: brands = [], refetch } = trpc.brands.listAdmin.useQuery();
  const upsert = trpc.brands.upsert.useMutation({ onSuccess: () => { refetch(); toast.success("Marca salva"); setIsOpen(false); setEditingId(null); setForm(emptyForm); } });
  const deleteBrand = trpc.brands.delete.useMutation({ onSuccess: () => { refetch(); toast.success("Marca removida"); } });

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<Brand, "id">>(emptyForm);
  const [lpTab, setLpTab] = useState<"info" | "lp">("info");

  const openNew = () => { setEditingId(null); setForm(emptyForm); setLpTab("info"); setIsOpen(true); };
  const openEdit = (b: Brand) => {
    setEditingId(b.id);
    setForm({ slug: b.slug, name: b.name, description: b.description ?? undefined, shortDescription: b.shortDescription ?? undefined, logoUrl: b.logoUrl ?? "", accentColor: b.accentColor ?? "#D32F2F", websiteUrl: b.websiteUrl ?? "", internalPageUrl: b.internalPageUrl ?? "", catalogUrl: b.catalogUrl ?? "", tagline: b.tagline ?? "", lpEnabled: b.lpEnabled ?? false, lpContent: b.lpContent ?? "", order: b.order ?? 0, active: b.active ?? true });
    setLpTab("info");
    setIsOpen(true);
  };

  const handleSubmit = () => {
    if (!form.name || !form.slug) { toast.error("Nome e slug são obrigatórios"); return; }
    upsert.mutate({
      id: editingId ?? undefined,
      slug: form.slug,
      name: form.name,
      description: form.description ?? undefined,
      shortDescription: form.shortDescription ?? undefined,
      logoUrl: form.logoUrl ?? undefined,
      accentColor: form.accentColor ?? undefined,
      websiteUrl: form.websiteUrl ?? undefined,
      internalPageUrl: form.internalPageUrl ?? undefined,
      catalogUrl: form.catalogUrl ?? undefined,
      tagline: form.tagline ?? undefined,
      lpEnabled: form.lpEnabled ?? false,
      lpContent: form.lpContent ?? undefined,
      order: Number(form.order) || 0,
      active: form.active ?? true,
    });
  };

  const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return (
    <AdminGuard>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">Marcas</Badge>
              <h1 className="text-2xl font-black text-gray-900">Marcas Distribuídas</h1>
              <p className="text-gray-500 text-sm mt-1">Gerencie as marcas e suas páginas no site</p>
            </div>
            <Button onClick={openNew} className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white">+ Nova Marca</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(brands as Brand[]).map((brand) => (
              <div key={brand.id} className={`rounded-xl border-2 p-5 space-y-3 transition-all ${brand.active ? "border-gray-200 bg-white" : "border-gray-100 bg-gray-50 opacity-60"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {brand.logoUrl ? (
                      <img src={brand.logoUrl} alt={brand.name} className="h-10 w-auto object-contain rounded" />
                    ) : (
                      <div className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-black text-lg" style={{ backgroundColor: brand.accentColor ?? "#D32F2F" }}>
                        {brand.name[0]}
                      </div>
                    )}
                    <div>
                      <div className="font-black text-gray-900">{brand.name}</div>
                      <div className="text-xs text-gray-400">/{brand.slug}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {brand.active ? (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Ativa</span>
                    ) : (
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Inativa</span>
                    )}
                  </div>
                </div>

                {brand.shortDescription && (
                  <p className="text-sm text-gray-600 line-clamp-2">{brand.shortDescription}</p>
                )}

                <div className="flex flex-wrap gap-2 text-xs">
                  {brand.catalogUrl && (
                    <a href={brand.catalogUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">📄 Catálogo</a>
                  )}
                  {brand.internalPageUrl && (
                    <a href={brand.internalPageUrl} target="_blank" rel="noreferrer" className="text-purple-600 hover:underline">🔗 Página interna</a>
                  )}
                  {brand.lpEnabled && (
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">LP ativa</span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
                  <div className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: brand.accentColor ?? "#D32F2F" }} title={brand.accentColor ?? ""} />
                  <div className="flex-1" />
                  <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => openEdit(brand)}>Editar</Button>
                  <Button size="sm" variant="ghost" className="h-7 text-xs text-red-500"
                    onClick={() => { if (confirm(`Remover a marca ${brand.name}?`)) deleteBrand.mutate({ id: brand.id }); }}>
                    Remover
                  </Button>
                </div>
              </div>
            ))}

            {(brands as Brand[]).length === 0 && (
              <div className="col-span-3 text-center py-12 text-gray-400">
                <p className="text-4xl mb-2">🏷</p>
                <p>Nenhuma marca cadastrada</p>
              </div>
            )}
          </div>
        </div>

        <Dialog open={isOpen} onOpenChange={(v) => { setIsOpen(v); if (!v) { setEditingId(null); setForm(emptyForm); } }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Marca" : "Nova Marca"}</DialogTitle>
            </DialogHeader>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200 mb-4">
              {(["info", "lp"] as const).map(tab => (
                <button key={tab} onClick={() => setLpTab(tab)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${lpTab === tab ? "border-[#D32F2F] text-[#D32F2F]" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                  {tab === "info" ? "Informações" : "Landing Page"}
                </button>
              ))}
            </div>

            {lpTab === "info" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Nome da Marca *</Label>
                    <Input value={form.name} onChange={e => { setForm({ ...form, name: e.target.value, slug: editingId ? form.slug : slugify(e.target.value) }); }} placeholder="Ex: Paletrans" />
                  </div>
                  <div>
                    <Label>Slug (URL) *</Label>
                    <Input value={form.slug} onChange={e => setForm({ ...form, slug: slugify(e.target.value) })} placeholder="Ex: paletrans" />
                  </div>
                </div>
                <div>
                  <Label>Tagline</Label>
                  <Input value={form.tagline ?? ""} onChange={e => setForm({ ...form, tagline: e.target.value })} placeholder="Ex: A marca mais vendida do Brasil" />
                </div>
                <div>
                  <Label>Descrição Curta</Label>
                  <Input value={form.shortDescription ?? ""} onChange={e => setForm({ ...form, shortDescription: e.target.value })} placeholder="Resumo em 1 linha para cards e listagens" />
                </div>
                <div>
                  <Label>Descrição Completa</Label>
                  <Textarea value={form.description ?? ""} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} placeholder="Descrição detalhada da marca..." />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>URL do Logo</Label>
                    <Input value={form.logoUrl ?? ""} onChange={e => setForm({ ...form, logoUrl: e.target.value })} placeholder="https://..." />
                  </div>
                  <div>
                    <Label>Cor de Destaque</Label>
                    <div className="flex gap-2 items-center">
                      <input type="color" value={form.accentColor ?? "#D32F2F"} onChange={e => setForm({ ...form, accentColor: e.target.value })} className="h-9 w-12 rounded border border-gray-200 cursor-pointer" />
                      <Input value={form.accentColor ?? ""} onChange={e => setForm({ ...form, accentColor: e.target.value })} placeholder="#D32F2F" className="flex-1" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Site Oficial (externo)</Label>
                    <Input value={form.websiteUrl ?? ""} onChange={e => setForm({ ...form, websiteUrl: e.target.value })} placeholder="https://paletrans.com.br" />
                  </div>
                  <div>
                    <Label>Catálogo (link externo)</Label>
                    <Input value={form.catalogUrl ?? ""} onChange={e => setForm({ ...form, catalogUrl: e.target.value })} placeholder="https://..." />
                  </div>
                </div>
                <div>
                  <Label>Página Interna (URL relativa)</Label>
                  <Input value={form.internalPageUrl ?? ""} onChange={e => setForm({ ...form, internalPageUrl: e.target.value })} placeholder="Ex: /solucoes/paletrans" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Ordem de Exibição</Label>
                    <Input type="number" value={form.order ?? 0} onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 0 })} min={0} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={form.active ?? true} onCheckedChange={v => setForm({ ...form, active: v })} id="brand-active" />
                  <Label htmlFor="brand-active">Ativa (visível no site)</Label>
                </div>
              </div>
            )}

            {lpTab === "lp" && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                  <p className="font-semibold mb-1">Landing Page da Marca</p>
                  <p>Quando ativada, a marca terá uma página dedicada em <code>/marcas/{form.slug || "slug"}</code> com o conteúdo abaixo.</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={form.lpEnabled ?? false} onCheckedChange={v => setForm({ ...form, lpEnabled: v })} id="lp-enabled" />
                  <Label htmlFor="lp-enabled">Ativar Landing Page para esta marca</Label>
                </div>
                {form.lpEnabled && (
                  <div>
                    <Label>Conteúdo da LP (JSON ou texto livre)</Label>
                    <Textarea
                      value={form.lpContent ?? ""}
                      onChange={e => setForm({ ...form, lpContent: e.target.value })}
                      rows={10}
                      placeholder={`{\n  "hero": "Título da LP",\n  "subtitle": "Subtítulo",\n  "features": ["Feature 1", "Feature 2"]\n}`}
                      className="font-mono text-xs"
                    />
                    <p className="text-xs text-gray-400 mt-1">Insira JSON estruturado ou texto livre para o conteúdo da página da marca.</p>
                  </div>
                )}
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancelar</Button>
              <Button onClick={handleSubmit} disabled={upsert.isPending} className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white">
                {upsert.isPending ? "Salvando..." : editingId ? "Salvar Alterações" : "Criar Marca"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </AdminGuard>
  );
}
