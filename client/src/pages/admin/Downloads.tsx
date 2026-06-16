import { useState, useRef } from "react";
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
import {
  Download, Plus, Pencil, Trash2, Eye, EyeOff,
  FileText, BookOpen, Wrench, Award, Package,
  UploadCloud, CheckCircle2, Loader2, X, Link2
} from "lucide-react";

const CATEGORIES = [
  { value: "catalogo", label: "Catálogo", icon: BookOpen },
  { value: "manual", label: "Manual", icon: FileText },
  { value: "ficha_tecnica", label: "Ficha Técnica", icon: Wrench },
  { value: "certificado", label: "Certificado", icon: Award },
  { value: "outro", label: "Outro", icon: Package },
];

const FILE_TYPES = ["PDF", "DOC", "DOCX", "XLS", "XLSX", "PPT", "PPTX", "ZIP", "Imagem", "Arquivo"];

type DownloadItem = {
  id: number;
  title: string;
  description: string | null;
  category: string;
  brand: string | null;
  fileUrl: string;
  fileSize: string | null;
  fileType: string | null;
  active: boolean;
  order: number | null;
  downloadCount: number;
  createdAt: Date;
};

type FormData = {
  title: string;
  description: string;
  category: string;
  brand: string;
  fileUrl: string;
  fileSize: string;
  fileType: string;
  active: boolean;
  order: number;
};

const emptyForm: FormData = {
  title: "",
  description: "",
  category: "catalogo",
  brand: "",
  fileUrl: "",
  fileSize: "",
  fileType: "PDF",
  active: true,
  order: 0,
};

type UploadState = "idle" | "uploading" | "done" | "error";

export default function AdminDownloads() {
  const utils = trpc.useUtils();
  const { data: downloads = [], isLoading } = trpc.downloads.listAdmin.useQuery();
  const { data: brands = [] } = trpc.brands.list.useQuery();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [search, setSearch] = useState("");
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [urlMode, setUrlMode] = useState(false); // toggle between file upload and URL input
  const fileInputRef = useRef<HTMLInputElement>(null);

  const createMut = trpc.downloads.create.useMutation({
    onSuccess: () => {
      toast.success("Download criado com sucesso!");
      utils.downloads.listAdmin.invalidate();
      closeModal();
    },
    onError: (e) => toast.error(e.message),
  });

  const updateMut = trpc.downloads.update.useMutation({
    onSuccess: () => {
      toast.success("Download atualizado!");
      utils.downloads.listAdmin.invalidate();
      closeModal();
    },
    onError: (e) => toast.error(e.message),
  });

  const deleteMut = trpc.downloads.delete.useMutation({
    onSuccess: () => {
      toast.success("Download removido.");
      utils.downloads.listAdmin.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const toggleActiveMut = trpc.downloads.update.useMutation({
    onSuccess: () => utils.downloads.listAdmin.invalidate(),
  });

  function closeModal() {
    setIsOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setUploadState("idle");
    setUploadedFileName("");
    setUrlMode(false);
  }

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setUploadState("idle");
    setUploadedFileName("");
    setUrlMode(false);
    setIsOpen(true);
  }

  function openEdit(item: DownloadItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description || "",
      category: item.category,
      brand: item.brand || "",
      fileUrl: item.fileUrl,
      fileSize: item.fileSize || "",
      fileType: item.fileType || "PDF",
      active: item.active,
      order: item.order || 0,
    });
    setUploadState("done");
    setUploadedFileName(item.fileUrl.split("/").pop() || "arquivo");
    setUrlMode(item.fileUrl.startsWith("http") && !item.fileUrl.includes("manus-storage"));
    setIsOpen(true);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadState("uploading");
    setUploadedFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload/download-file", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Erro no upload" }));
        throw new Error(err.error || "Erro no upload");
      }

      const data = await res.json();

      // Auto-fill form with extracted metadata
      // data.category is already the value (e.g. "ficha_tecnica"), not the label
      setForm((prev) => ({
        ...prev,
        fileUrl: data.url,
        title: data.title || prev.title,
        fileType: data.fileType || prev.fileType,
        fileSize: data.fileSize || prev.fileSize,
        category: data.category || prev.category,
        brand: data.brand || prev.brand,
        description: data.description || prev.description,
      }));

      setUploadState("done");
      toast.success("Arquivo enviado! Metadados preenchidos automaticamente.");
    } catch (err: any) {
      setUploadState("error");
      toast.error(err.message || "Erro ao fazer upload do arquivo");
    }
  }

  function handleSubmit() {
    const payload = {
      title: form.title,
      description: form.description || undefined,
      category: form.category,
      brand: form.brand || undefined,
      fileUrl: form.fileUrl,
      fileSize: form.fileSize || undefined,
      fileType: form.fileType || undefined,
      active: form.active,
      order: form.order,
    };
    if (editingId) {
      updateMut.mutate({ id: editingId, ...payload });
    } else {
      createMut.mutate(payload);
    }
  }

  const filtered = downloads.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      (d.brand || "").toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase())
  );

  const getCategoryLabel = (cat: string) =>
    CATEGORIES.find((c) => c.value === cat)?.label || cat;

  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      catalogo: "bg-blue-100 text-blue-700",
      manual: "bg-green-100 text-green-700",
      ficha_tecnica: "bg-orange-100 text-orange-700",
      certificado: "bg-purple-100 text-purple-700",
      outro: "bg-gray-100 text-gray-700",
    };
    return colors[cat] || "bg-gray-100 text-gray-700";
  };

  return (
    <AdminGuard>
      <DashboardLayout>
        <div className="p-6 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 mb-2">
                <Download size={12} className="mr-1" /> Downloads
              </Badge>
              <h1 className="text-2xl font-black text-gray-900">Gestão de Downloads</h1>
              <p className="text-gray-500 text-sm mt-1">
                Gerencie catálogos, manuais e fichas técnicas disponíveis para download.
              </p>
            </div>
            <Button onClick={openCreate} className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white gap-2">
              <Plus size={16} /> Novo Download
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-gray-900">{downloads.length}</div>
              <div className="text-xs text-gray-500 mt-1">Total</div>
            </div>
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-green-600">{downloads.filter((d) => d.active).length}</div>
              <div className="text-xs text-gray-500 mt-1">Ativos</div>
            </div>
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-gray-400">{downloads.filter((d) => !d.active).length}</div>
              <div className="text-xs text-gray-500 mt-1">Inativos</div>
            </div>
            <div className="bg-white rounded-xl border p-4 text-center">
              <div className="text-2xl font-black text-blue-600">
                {downloads.reduce((acc, d) => acc + (d.downloadCount || 0), 0)}
              </div>
              <div className="text-xs text-gray-500 mt-1">Downloads</div>
            </div>
          </div>

          {/* Search */}
          <div className="mb-4">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título, marca ou categoria..."
              className="max-w-md"
            />
          </div>

          {/* Table */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20 text-gray-400">
              <Loader2 size={24} className="animate-spin mr-2" /> Carregando...
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Download size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-medium">Nenhum download encontrado.</p>
              <p className="text-sm mt-1">Clique em "Novo Download" para adicionar o primeiro.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Arquivo</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Categoria</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Marca</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-600">Downloads</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-600">Status</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-600">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                            <FileText size={14} className="text-[#D32F2F]" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 line-clamp-1">{item.title}</div>
                            <div className="text-xs text-gray-400 flex items-center gap-1">
                              <span>{item.fileType || "—"}</span>
                              {item.fileSize && <><span>·</span><span>{item.fileSize}</span></>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={`text-xs ${getCategoryColor(item.category)}`}>
                          {getCategoryLabel(item.category)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{item.brand || "—"}</td>
                      <td className="px-4 py-3 text-center font-medium text-gray-700">
                        {item.downloadCount || 0}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleActiveMut.mutate({ id: item.id, active: !item.active })}
                          className="flex items-center gap-1.5 mx-auto hover:opacity-80 transition-opacity"
                        >
                          {item.active ? (
                            <Eye size={16} className="text-green-600" />
                          ) : (
                            <EyeOff size={16} className="text-gray-400" />
                          )}
                          <span className={`text-xs font-medium ${item.active ? "text-green-600" : "text-gray-400"}`}>
                            {item.active ? "Ativo" : "Inativo"}
                          </span>
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEdit(item)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                            title="Editar"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remover "${item.title}"?`)) deleteMut.mutate({ id: item.id });
                            }}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                            title="Excluir"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal */}
        <Dialog open={isOpen} onOpenChange={(v) => { if (!v) closeModal(); }}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Download" : "Novo Download"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">

              {/* ── UPLOAD ZONE ── */}
              {!editingId && (
                <div>
                  {/* Toggle: upload vs URL */}
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setUrlMode(false)}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                        !urlMode
                          ? "bg-[#D32F2F] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <UploadCloud size={12} /> Enviar Arquivo
                    </button>
                    <button
                      type="button"
                      onClick={() => setUrlMode(true)}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                        urlMode
                          ? "bg-[#D32F2F] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <Link2 size={12} /> Usar URL
                    </button>
                  </div>

                  {!urlMode ? (
                    /* File Upload Area */
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.png,.jpg,.jpeg"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      {uploadState === "idle" && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-[#D32F2F]/40 hover:bg-red-50/30 transition-all group"
                        >
                          <UploadCloud size={32} className="mx-auto mb-2 text-gray-300 group-hover:text-[#D32F2F]/60 transition-colors" />
                          <p className="font-medium text-gray-600 text-sm">Clique para selecionar o arquivo</p>
                          <p className="text-xs text-gray-400 mt-1">PDF, DOC, XLS, PPT, ZIP — até 50 MB</p>
                          <p className="text-xs text-[#D32F2F] mt-2 font-medium">Os metadados serão preenchidos automaticamente</p>
                        </button>
                      )}
                      {uploadState === "uploading" && (
                        <div className="w-full border-2 border-dashed border-blue-200 rounded-xl p-8 text-center bg-blue-50/30">
                          <Loader2 size={32} className="mx-auto mb-2 text-blue-500 animate-spin" />
                          <p className="font-medium text-blue-700 text-sm">Enviando {uploadedFileName}...</p>
                          <p className="text-xs text-blue-400 mt-1">Aguarde, fazendo upload para o servidor</p>
                        </div>
                      )}
                      {uploadState === "done" && (
                        <div className="w-full border-2 border-dashed border-green-200 rounded-xl p-4 bg-green-50/30 flex items-center gap-3">
                          <CheckCircle2 size={24} className="text-green-600 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-green-700 text-sm truncate">{uploadedFileName}</p>
                            <p className="text-xs text-green-500">Upload concluído — metadados preenchidos automaticamente</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setUploadState("idle");
                              setUploadedFileName("");
                              setForm((f) => ({ ...f, fileUrl: "", fileSize: "", fileType: "PDF" }));
                              if (fileInputRef.current) fileInputRef.current.value = "";
                            }}
                            className="p-1 rounded hover:bg-green-100 text-green-600"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      )}
                      {uploadState === "error" && (
                        <div className="w-full border-2 border-dashed border-red-200 rounded-xl p-4 bg-red-50/30 flex items-center gap-3">
                          <X size={24} className="text-red-500 shrink-0" />
                          <div className="flex-1">
                            <p className="font-medium text-red-700 text-sm">Erro no upload</p>
                            <p className="text-xs text-red-400">Tente novamente ou use uma URL</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => { setUploadState("idle"); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                            className="text-xs text-red-600 underline"
                          >
                            Tentar novamente
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* URL Input */
                    <div>
                      <Label>URL do Arquivo *</Label>
                      <Input
                        value={form.fileUrl}
                        onChange={(e) => setForm({ ...form, fileUrl: e.target.value })}
                        placeholder="https://... (link direto para o arquivo)"
                      />
                      <p className="text-xs text-gray-400 mt-1">Cole o link do Google Drive, Dropbox ou URL direta do PDF.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Edit mode: show current file URL */}
              {editingId && (
                <div>
                  <Label>Arquivo Atual</Label>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border text-sm">
                    <FileText size={14} className="text-gray-400 shrink-0" />
                    <span className="text-gray-600 truncate flex-1">{form.fileUrl}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Para substituir o arquivo, crie um novo download.</p>
                </div>
              )}

              {/* ── METADATA FIELDS ── */}
              <div>
                <Label>Título *</Label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Ex: Catálogo Paletrans 2024"
                />
              </div>
              <div>
                <Label>Descrição</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Breve descrição do arquivo..."
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Categoria *</Label>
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
                  <Label>Tipo de Arquivo</Label>
                  <Select value={form.fileType} onValueChange={(v) => setForm({ ...form, fileType: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FILE_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Marca Associada</Label>
                  <Select value={form.brand || "__none__"} onValueChange={(v) => setForm({ ...form, brand: v === "__none__" ? "" : v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sem marca" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__none__">Sem marca específica</SelectItem>
                      {brands.map((b) => (
                        <SelectItem key={b.id} value={b.name}>{b.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tamanho do Arquivo</Label>
                  <Input
                    value={form.fileSize}
                    onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
                    placeholder="Ex: 2.4 MB"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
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
                  id="active-switch"
                />
                <Label htmlFor="active-switch">Ativo (visível no site)</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={closeModal}>Cancelar</Button>
              <Button
                onClick={handleSubmit}
                disabled={
                  !form.title ||
                  (!form.fileUrl && !urlMode) ||
                  (urlMode && !form.fileUrl) ||
                  uploadState === "uploading" ||
                  createMut.isPending ||
                  updateMut.isPending
                }
                className="bg-[#D32F2F] hover:bg-[#B71C1C] text-white"
              >
                {createMut.isPending || updateMut.isPending ? (
                  <><Loader2 size={14} className="animate-spin mr-1" /> Salvando...</>
                ) : editingId ? "Salvar Alterações" : "Criar Download"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </AdminGuard>
  );
}
