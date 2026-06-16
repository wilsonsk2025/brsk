import { useState, useRef } from "react";
import BrandCombobox from "@/components/BrandCombobox";
import AdminGuard from "@/components/AdminGuard";
import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import {
  Star,
  StarOff,
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Eye,
  EyeOff,
  Package,
  FileText,
  Sparkles,
  PenLine,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type ProductForm = {
  id?: number;
  slug: string;
  brandId: number;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  condition: "new" | "used";
  images: string[];
  technicalSpecs: Record<string, string>;
  pdfUrl: string;
  featured: boolean;
  active: boolean;
  order: number;
};

const emptyForm = (): ProductForm => ({
  slug: "",
  brandId: 0,
  name: "",
  shortDescription: "",
  description: "",
  category: "",
  condition: "new",
  images: [],
  technicalSpecs: {},
  pdfUrl: "",
  featured: false,
  active: true,
  order: 0,
});

function AdminProdutosContent() {
  const [form, setForm] = useState<ProductForm>(emptyForm());
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [inputMode, setInputMode] = useState<"manual" | "pdf">("pdf"); // modo padrão: PDF
  const [pdfExtracting, setPdfExtracting] = useState(false);
  const [pdfExtracted, setPdfExtracted] = useState(false);
  const [specKey, setSpecKey] = useState("");
  const [specVal, setSpecVal] = useState("");
  const [filterBrand, setFilterBrand] = useState<number | "all">("all");
  const [filterFeatured, setFilterFeatured] = useState<boolean | "all">("all");
  const fileRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const utils = trpc.useUtils();
  const { data: products, isLoading } = trpc.products.listAdmin.useQuery();
  const { data: brands } = trpc.brands.listAdmin.useQuery();

  const createMut = trpc.products.create.useMutation({
    onSuccess: () => { utils.products.listAdmin.invalidate(); toast.success("Produto criado!"); resetForm(); },
    onError: (e) => toast.error(e.message),
  });
  const updateMut = trpc.products.update.useMutation({
    onSuccess: () => { utils.products.listAdmin.invalidate(); utils.products.featuredWithBrand.invalidate(); toast.success("Produto atualizado!"); resetForm(); },
    onError: (e) => toast.error(e.message),
  });
  const deleteMut = trpc.products.delete.useMutation({
    onSuccess: () => { utils.products.listAdmin.invalidate(); utils.products.featuredWithBrand.invalidate(); toast.success("Produto removido."); },
    onError: (e) => toast.error(e.message),
  });
  const uploadMut = trpc.products.uploadImage.useMutation({
    onSuccess: (data) => {
      setForm((f) => ({ ...f, images: [...f.images, data.url] }));
      toast.success("Imagem enviada!");
    },
    onError: (e) => toast.error(e.message),
  });

  const extractMut = trpc.products.extractFromPdf.useMutation({
    onError: (e) => {
      setPdfExtracting(false);
      toast.error("Erro ao extrair dados do PDF: " + e.message);
    },
  });

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Selecione um arquivo PDF.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast.error("O PDF deve ter no máximo 20 MB.");
      return;
    }
    setPdfExtracting(true);
    setPdfExtracted(false);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(",")[1];
      try {
        const result = await extractMut.mutateAsync({ fileName: file.name, fileBase64: base64 });
        const { extracted, pdfUrl } = result;
        // Tentar encontrar a marca automaticamente pelo nome
        const eBrand = typeof extracted.brand === "string" ? extracted.brand.toLowerCase().trim() : "";
        const matchedBrand = eBrand
          ? (brands ?? []).find((b) => {
              const bName = b.name.toLowerCase();
              const bSlug = (b.slug ?? "").toLowerCase();
              // Correspondência direta, parcial ou por palavras-chave
              return bName.includes(eBrand) || eBrand.includes(bName) ||
                bSlug.includes(eBrand) || eBrand.includes(bSlug) ||
                // Casos especiais: "mima" ↔ "mima", "a1" ↔ "a1 lithium"
                (eBrand.includes("mima") && bName.includes("mima")) ||
                (eBrand.includes("paletrans") && bName.includes("paletrans")) ||
                (eBrand.includes("a1") && bName.includes("a1")) ||
                (eBrand.includes("lithium") && bName.includes("lithium"));
            })
          : undefined;
        const eName = typeof extracted.name === "string" ? extracted.name : "";
        const eShort = typeof extracted.shortDescription === "string" ? extracted.shortDescription : "";
        const eCategory = typeof extracted.category === "string" ? extracted.category : "";
        const rawSpecs = (extracted.technicalSpecs && typeof extracted.technicalSpecs === "object")
          ? (extracted.technicalSpecs as Record<string, string | null>)
          : {};
        // Filtrar specs com valor null/undefined/vazio vindos do LLM
        const eSpecs: Record<string, string> = {};
        for (const [k, v] of Object.entries(rawSpecs)) {
          if (v !== null && v !== undefined && v !== "") eSpecs[k] = v;
        }
        const autoSlug = eName
          ? eName.toLowerCase()
              .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9\s-]/g, "")
              .replace(/\s+/g, "-")
              .slice(0, 60)
          : "";
        const eDesc = typeof (extracted as any).description === "string" ? (extracted as any).description : "";
        setForm((f) => ({
          ...f,
          name: eName || f.name,  // sempre preenche se extraiu
          shortDescription: eShort || f.shortDescription,
          description: eDesc || f.description,
          category: eCategory || f.category,
          condition: "new" as const,
          technicalSpecs: Object.keys(eSpecs).length > 0 ? eSpecs : f.technicalSpecs,
          pdfUrl: pdfUrl || f.pdfUrl,
          brandId: matchedBrand ? matchedBrand.id : f.brandId,
          slug: autoSlug || f.slug,  // usa o slug gerado do nome extraído
        }));
        // Scroll para o topo para mostrar os campos preenchidos
        window.scrollTo({ top: 0, behavior: "smooth" });
        setPdfExtracted(true);
        setPdfExtracting(false);
        toast.success("✨ Dados extraídos com sucesso! Revise e salve o produto.");
      } catch {
        setPdfExtracting(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => { setForm(emptyForm()); setEditing(false); setShowForm(false); setPdfExtracted(false); setPdfExtracting(false); };

  const handleEdit = (p: typeof products extends (infer T)[] | undefined ? T : never) => {
    if (!p) return;
    setForm({
      id: p.id,
      slug: p.slug,
      brandId: p.brandId,
      name: p.name,
      shortDescription: p.shortDescription ?? "",
      description: (p as any).description ?? "",
      category: p.category ?? "",
      condition: p.condition,
      images: (p.images as string[]) ?? [],
      technicalSpecs: (p.technicalSpecs as Record<string, string>) ?? {},
      pdfUrl: p.pdfUrl ?? "",
      featured: p.featured,
      active: p.active,
      order: p.order ?? 0,
    });
    setEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleFeatured = (id: number, current: boolean) => {
    updateMut.mutate({ id, featured: !current });
  };

  const handleToggleActive = (id: number, current: boolean) => {
    updateMut.mutate({ id, active: !current });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.slug || !form.brandId) {
      toast.error("Nome, slug e marca são obrigatórios.");
      return;
    }
    // Limpar specs com valor null/undefined/vazio antes de enviar
    const cleanSpecs: Record<string, string> = {};
    for (const [k, v] of Object.entries(form.technicalSpecs)) {
      if (v !== null && v !== undefined && (v as unknown) !== "" && typeof v === "string") cleanSpecs[k] = v;
    }
    const payload = { ...form, technicalSpecs: cleanSpecs };
    if (editing && form.id) {
      updateMut.mutate({ ...payload, id: form.id });
    } else {
      createMut.mutate(payload as any);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      uploadMut.mutate({ fileName: file.name, fileBase64: base64, mimeType: file.type });
    };
    reader.readAsDataURL(file);
  };

  const addSpec = () => {
    if (!specKey || !specVal) return;
    setForm((f) => ({ ...f, technicalSpecs: { ...f.technicalSpecs, [specKey]: specVal } }));
    setSpecKey(""); setSpecVal("");
  };

  const removeSpec = (key: string) => {
    const specs = { ...form.technicalSpecs };
    delete specs[key];
    setForm((f) => ({ ...f, technicalSpecs: specs }));
  };

  const filtered = (products ?? []).filter((p) => {
    if (filterBrand !== "all" && p.brandId !== filterBrand) return false;
    if (filterFeatured !== "all" && p.featured !== filterFeatured) return false;
    return true;
  });

  const featuredCount = (products ?? []).filter((p) => p.featured && p.active).length;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">Catálogo</Badge>
            <h1 className="text-3xl font-black text-gray-900">Produtos</h1>
            <p className="text-gray-500 text-sm mt-1">
              {featuredCount} produto{featuredCount !== 1 ? "s" : ""} em destaque na Home Page
            </p>
          </div>
          <Button
            onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}
            className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2"
          >
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? "Cancelar" : "Novo Produto"}
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-gray-900 text-lg">
                {editing ? "Editar Produto" : "Novo Produto"}
              </h2>
              {!editing && (
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => { setInputMode("pdf"); setPdfExtracted(false); }}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold transition-all",
                      inputMode === "pdf"
                        ? "bg-white text-[#D32F2F] shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    <FileText size={14} />
                    Via Data Sheet (PDF)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode("manual")}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold transition-all",
                      inputMode === "manual"
                        ? "bg-white text-gray-800 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    <PenLine size={14} />
                    Manual
                  </button>
                </div>
              )}
            </div>

            {/* Modo PDF: upload e extração */}
            {inputMode === "pdf" && !editing && (
              <div className={cn(
                "mb-6 rounded-xl border-2 border-dashed p-6 text-center transition-all",
                pdfExtracted
                  ? "border-green-400 bg-green-50"
                  : "border-[#D32F2F]/30 bg-red-50/30 hover:border-[#D32F2F]/60"
              )}>
                {pdfExtracting ? (
                  <div className="flex flex-col items-center gap-3 py-4">
                    <div className="animate-spin w-8 h-8 border-3 border-[#D32F2F] border-t-transparent rounded-full" />
                    <p className="text-sm font-semibold text-gray-600">Analisando data sheet com IA...</p>
                    <p className="text-xs text-gray-400">Isso pode levar alguns segundos</p>
                  </div>
                ) : pdfExtracted ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Sparkles size={20} className="text-green-600" />
                    </div>
                    <p className="text-sm font-semibold text-green-700">Dados extraídos com sucesso!</p>
                    <p className="text-xs text-gray-500">Revise os campos abaixo e salve o produto.</p>
                    <button
                      type="button"
                      onClick={() => pdfRef.current?.click()}
                      className="text-xs text-[#D32F2F] underline mt-1"
                    >
                      Enviar outro PDF
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-[#D32F2F]/10 rounded-full flex items-center justify-center">
                      <FileText size={24} className="text-[#D32F2F]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-700">Arraste o data sheet ou clique para selecionar</p>
                      <p className="text-xs text-gray-400 mt-0.5">PDF até 20 MB · A IA extrai nome, descrição e dados técnicos automaticamente</p>
                    </div>
                    <Button
                      type="button"
                      onClick={() => pdfRef.current?.click()}
                      className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2"
                    >
                      <Upload size={15} />
                      Selecionar PDF
                    </Button>
                  </div>
                )}
                <input
                  ref={pdfRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handlePdfUpload}
                />
              </div>
            )}

            {/* Campos do formulário — sempre visíveis no modo manual, ou após extração no modo PDF */}
            {(inputMode === "manual" || pdfExtracted || editing) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Nome *</label>
                <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Ex: Empilhadeira Retrátil 1,5t" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Slug *</label>
                <Input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") }))} placeholder="empilhadeira-retratil-1-5t" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Marca *</label>
                <BrandCombobox
                  value={form.brandId}
                  onChange={(id) => setForm((f) => ({ ...f, brandId: id }))}
                  required
                />
                <p className="text-xs text-gray-400 mt-1">Selecione uma marca existente ou digite um novo nome para criar automaticamente.</p>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Categoria</label>
                <Input value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} placeholder="Ex: Empilhadeira Elétrica" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Descrição Curta</label>
                <Input value={form.shortDescription} onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))} placeholder="Resumo em até 100 caracteres" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Descrição Completa</label>
                <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Descrição detalhada do produto..." rows={4} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Condição</label>
                <select
                  value={form.condition}
                  onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value as "new" | "used" }))}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/30"
                >
                  <option value="new">Novo</option>
                  <option value="used">Usado</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Ordem</label>
                <Input type="number" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">PDF URL</label>
                <Input value={form.pdfUrl} onChange={(e) => setForm((f) => ({ ...f, pdfUrl: e.target.value }))} placeholder="https://..." />
              </div>
              <div className="flex items-center gap-6 pt-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="w-4 h-4 accent-[#D32F2F]" />
                  <span className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    <Star size={14} className="text-[#D32F2F]" /> Destaque na Home
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.active} onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))} className="w-4 h-4 accent-[#D32F2F]" />
                  <span className="text-sm font-semibold text-gray-700">Ativo</span>
                </label>
              </div>
            </div>
            )} {/* fim do bloco condicional manual/pdf */}

            {/* Imagens e specs — sempre visíveis quando o formulário está aberto */}
            {(inputMode === "manual" || pdfExtracted || editing) && (
            <>
            {/* Images */}
            <div className="mt-4">
              <label className="text-xs font-semibold text-gray-600 mb-2 block">Imagens do Produto</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.images.map((img, i) => (
                  <div key={i} className="relative group">
                    <img src={img} alt="" className="w-16 h-16 object-cover rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploadMut.isPending}
                  className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:border-[#D32F2F] hover:text-[#D32F2F] transition-colors"
                >
                  {uploadMut.isPending ? <div className="animate-spin w-4 h-4 border-2 border-[#D32F2F] border-t-transparent rounded-full" /> : <Upload size={18} />}
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              </div>
            </div>

            {/* Technical Specs */}
            <div className="mt-4">
              <label className="text-xs font-semibold text-gray-600 mb-2 block">Especificações Técnicas</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {Object.entries(form.technicalSpecs).map(([k, v]) => (
                  <div key={k} className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-xs">
                    <span className="font-semibold text-gray-700">{k}:</span>
                    <span className="text-gray-600">{v}</span>
                    <button type="button" onClick={() => removeSpec(k)} className="ml-1 text-gray-400 hover:text-red-500">
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input value={specKey} onChange={(e) => setSpecKey(e.target.value)} placeholder="Chave (ex: Capacidade)" className="flex-1" />
                <Input value={specVal} onChange={(e) => setSpecVal(e.target.value)} placeholder="Valor (ex: 1,5 t)" className="flex-1" />
                <Button type="button" onClick={addSpec} variant="outline" className="shrink-0">
                  <Plus size={14} />
                </Button>
              </div>
            </div>

            </>
            )} {/* fim do bloco imagens/specs/botões */}

            {/* Botões sempre visíveis quando o formulário está aberto */}
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button
                type="submit"
                disabled={createMut.isPending || updateMut.isPending || uploadMut.isPending || (inputMode === "pdf" && !pdfExtracted && !editing)}
                className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2"
              >
                {uploadMut.isPending ? (
                  <><div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> Aguardando imagem...</>
                ) : createMut.isPending || updateMut.isPending ? (
                  <><div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> Salvando...</>
                ) : editing ? "Salvar Alterações" : "Criar Produto"}
              </Button>
              <Button type="button" variant="outline" onClick={resetForm}>Cancelar</Button>
              {inputMode === "pdf" && !pdfExtracted && !editing && (
                <span className="text-xs text-gray-400 self-center">Faça o upload do PDF para habilitar o salvamento</span>
              )}
            </div>
          </form>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-4">
          <select
            value={filterBrand === "all" ? "all" : filterBrand}
            onChange={(e) => setFilterBrand(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
          >
            <option value="all">Todas as marcas</option>
            {(brands ?? []).map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <select
            value={filterFeatured === "all" ? "all" : String(filterFeatured)}
            onChange={(e) => setFilterFeatured(e.target.value === "all" ? "all" : e.target.value === "true")}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
          >
            <option value="all">Todos</option>
            <option value="true">Só destaques</option>
            <option value="false">Sem destaque</option>
          </select>
          <span className="text-sm text-gray-400 self-center">{filtered.length} produto{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Products Table */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Package size={40} className="mx-auto mb-3 opacity-40" />
            <p className="font-semibold">Nenhum produto encontrado</p>
            <p className="text-sm mt-1">Crie o primeiro produto clicando em "Novo Produto"</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((p) => {
              const brand = (brands ?? []).find((b) => b.id === p.brandId);
              const img = (p.images as string[])?.[0];
              return (
                <div
                  key={p.id}
                  className={cn(
                    "flex items-center gap-4 bg-white border rounded-xl px-4 py-3 transition-all",
                    p.featured ? "border-[#D32F2F]/30 bg-[#D32F2F]/[0.02]" : "border-gray-100 hover:border-gray-200"
                  )}
                >
                  {/* Thumb */}
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    {img ? (
                      <img src={img} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <Package size={20} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-900 text-sm truncate">{p.name}</span>
                      {p.featured && (
                        <span className="bg-[#D32F2F]/10 text-[#D32F2F] text-[10px] font-bold px-2 py-0.5 rounded-full">
                          DESTAQUE
                        </span>
                      )}
                      {!p.active && (
                        <span className="bg-gray-100 text-gray-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          INATIVO
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      {brand && <span className="text-xs text-gray-400">{brand.name}</span>}
                      {p.category && <span className="text-xs text-gray-300">· {p.category}</span>}
                      <span className="text-xs text-gray-300">· {p.condition === "new" ? "Novo" : "Usado"}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleToggleFeatured(p.id, p.featured)}
                      title={p.featured ? "Remover destaque" : "Marcar como destaque"}
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                        p.featured
                          ? "bg-[#D32F2F]/10 text-[#D32F2F] hover:bg-[#D32F2F]/20"
                          : "text-gray-300 hover:bg-gray-100 hover:text-[#D32F2F]"
                      )}
                    >
                      {p.featured ? <Star size={15} fill="currentColor" /> : <Star size={15} />}
                    </button>
                    <button
                      onClick={() => handleToggleActive(p.id, p.active)}
                      title={p.active ? "Desativar" : "Ativar"}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                    >
                      {p.active ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                    <button
                      onClick={() => handleEdit(p)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Remover "${p.name}"?`)) deleteMut.mutate({ id: p.id });
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default function AdminProdutos() {
  return (
    <AdminGuard>
      <AdminProdutosContent />
    </AdminGuard>
  );
}
