import { useState, useMemo } from "react";
import PublicLayout from "@/components/PublicLayout";
import ResourceGate from "@/components/ResourceGate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";
import {
  Download,
  FileText,
  BookOpen,
  Wrench,
  MessageCircle,
  ExternalLink,
  FileArchive,
  FileSpreadsheet,
  Presentation,
  Search,
  PackageOpen,
} from "lucide-react";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Acessei a área de downloads e gostaria de mais informações.")}`;

const BRAND_OPTIONS = [
  { value: "todas", label: "Todas as Marcas" },
  { value: "Paletrans", label: "Paletrans", color: "#D32F2F" },
  { value: "MiMA", label: "MiMA VNA", color: "#10b981" },
  { value: "A1 Lithium", label: "A1 Lithium", color: "#f59e0b" },
];

const CATEGORY_LABELS: Record<string, string> = {
  catalogo: "Catálogo",
  ficha_tecnica: "Ficha Técnica",
  manual: "Manual",
  certificado: "Certificado",
  outro: "Outro",
};

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  catalogo: BookOpen,
  ficha_tecnica: FileText,
  manual: Wrench,
  certificado: FileText,
  outro: FileText,
};

const FILE_ICONS: Record<string, React.ElementType> = {
  pdf: FileText,
  doc: FileText,
  docx: FileText,
  xls: FileSpreadsheet,
  xlsx: FileSpreadsheet,
  ppt: Presentation,
  pptx: Presentation,
  zip: FileArchive,
};

const FILE_COLORS: Record<string, string> = {
  pdf: "#D32F2F",
  doc: "#1565C0",
  docx: "#1565C0",
  xls: "#2E7D32",
  xlsx: "#2E7D32",
  ppt: "#E65100",
  pptx: "#E65100",
  zip: "#6A1B9A",
};

function FileIcon({ type }: { type?: string | null }) {
  const key = (type ?? "pdf").toLowerCase();
  const Icon = FILE_ICONS[key] ?? FileText;
  const color = FILE_COLORS[key] ?? "#D32F2F";
  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: `${color}18` }}
    >
      <Icon size={18} style={{ color }} />
    </div>
  );
}

function DownloadCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between">
      <div className="flex items-start gap-4 flex-1">
        <Skeleton className="w-10 h-10 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="w-20 h-8 ml-4 flex-shrink-0" />
    </div>
  );
}

export default function Downloads() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [activeBrand, setActiveBrand] = useState<string>("todas");

  const { data: downloads = [], isLoading } = trpc.downloads.list.useQuery(
    { activeOnly: true },
    { staleTime: 60_000 }
  );

  const trackDownload = trpc.downloads.trackDownload.useMutation();

  // Categorias únicas presentes nos downloads
  const availableCategories = useMemo(() => {
    const cats = new Set(downloads.map((d) => d.category));
    return ["todos", ...Array.from(cats)];
  }, [downloads]);

  // Filtrar por categoria, marca e busca
  const filtered = useMemo(() => {
    return downloads.filter((d) => {
      const matchCat = activeCategory === "todos" || d.category === activeCategory;
      const matchBrand =
        activeBrand === "todas" ||
        (d.brand ?? "").toLowerCase() === activeBrand.toLowerCase();
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        (d.description ?? "").toLowerCase().includes(q) ||
        (d.brand ?? "").toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });
  }, [downloads, activeCategory, activeBrand, search]);

  // Agrupar por categoria
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const d of filtered) {
      if (!map.has(d.category)) map.set(d.category, []);
      map.get(d.category)!.push(d);
    }
    return map;
  }, [filtered]);

  function handleDownload(d: (typeof downloads)[0]) {
    trackDownload.mutate({ id: d.id });
    window.open(d.fileUrl, "_blank");
  }

  return (
    <ResourceGate resourceId="downloads">
      <PublicLayout
        title="Downloads"
        description="Data sheets, catálogos e guias técnicos de empilhadeiras Paletrans, MiMA e baterias A1 Lithium. Área exclusiva SK Empilhadeiras."
      >
        {/* Hero */}
        <section className="bg-[#0b0f19] py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-4">
              Área de Downloads
            </Badge>
            <h1
              className="text-5xl font-black text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Materiais <span className="text-[#D32F2F]">Técnicos</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Data sheets, catálogos e guias técnicos exclusivos para você tomar a melhor decisão
              para sua operação.
            </p>
          </div>
        </section>

        {/* Filtros */}
        {(isLoading || downloads.length > 0) && (
          <section className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
              {/* Busca */}
              <div className="relative w-full sm:w-72">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar material..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/30 focus:border-[#D32F2F] bg-gray-50"
                />
              </div>

              {/* Filtros: Marcas + Categorias */}
              <div className="flex flex-wrap gap-2 items-center">
                {/* Separador de marcas */}
                {BRAND_OPTIONS.map((brand) => (
                  <button
                    key={brand.value}
                    onClick={() => setActiveBrand(brand.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                      activeBrand === brand.value
                        ? "text-white border-transparent"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                    style={
                      activeBrand === brand.value && brand.color
                        ? { backgroundColor: brand.color, borderColor: brand.color }
                        : activeBrand === brand.value
                        ? { backgroundColor: "#374151", borderColor: "#374151" }
                        : {}
                    }
                  >
                    {brand.label}
                  </button>
                ))}

                {/* Divisor visual */}
                <div className="w-px h-5 bg-gray-200 mx-1" />

                {/* Categorias */}
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      activeCategory === cat
                        ? "bg-[#D32F2F] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {cat === "todos" ? "Todos" : (CATEGORY_LABELS[cat] ?? cat)}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Lista de downloads */}
        <section className="py-16 bg-gray-50 min-h-[400px]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-12">
            {isLoading ? (
              // Skeleton de carregamento
              <div className="space-y-10">
                {[1, 2].map((g) => (
                  <div key={g}>
                    <Skeleton className="h-6 w-48 mb-6" />
                    <div className="grid md:grid-cols-2 gap-4">
                      {[1, 2, 3].map((i) => (
                        <DownloadCardSkeleton key={i} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              // Estado vazio
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-200 flex items-center justify-center mb-4">
                  <PackageOpen size={28} className="text-gray-400" />
                </div>
                {downloads.length === 0 ? (
                  <>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Nenhum material disponível no momento
                    </h3>
                    <p className="text-gray-500 text-sm max-w-sm">
                      Nossa biblioteca de materiais técnicos está sendo preparada. Entre em contato
                      para solicitar documentos específicos.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Nenhum resultado encontrado
                    </h3>
                    <p className="text-gray-500 text-sm max-w-sm">
                      Tente ajustar os filtros ou o termo de busca.
                    </p>
                    <button
                      className="mt-4 text-sm text-[#D32F2F] hover:underline"
                      onClick={() => {
                        setSearch("");
                        setActiveCategory("todos");
                        setActiveBrand("todas");
                      }}
                    >
                      Limpar filtros
                    </button>
                  </>
                )}
              </div>
            ) : (
              // Downloads agrupados por categoria
              Array.from(grouped.entries()).map(([category, items]) => {
                const Icon = CATEGORY_ICONS[category] ?? FileText;
                const label = CATEGORY_LABELS[category] ?? category;
                return (
                  <div key={category}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#D32F2F]/10">
                        <Icon size={20} className="text-[#D32F2F]" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900">{label}</h2>
                      <span className="text-xs text-gray-400 font-medium">
                        {items.length} {items.length === 1 ? "arquivo" : "arquivos"}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between hover:shadow-md transition-shadow group"
                        >
                          <div className="flex items-start gap-4 min-w-0">
                            <FileIcon type={item.fileType} />
                            <div className="min-w-0">
                              <h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
                                {item.title}
                              </h3>
                              {item.description && (
                                <p className="text-gray-500 text-xs line-clamp-2">
                                  {item.description}
                                </p>
                              )}
                              <div className="flex items-center gap-2 mt-1.5">
                                {item.brand && (
                                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                                    {item.brand}
                                  </span>
                                )}
                                {item.fileSize && (
                                  <span className="text-[10px] text-gray-400">{item.fileSize}</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-shrink-0 ml-4 border-gray-200 hover:border-[#D32F2F] hover:text-[#D32F2F] transition-colors"
                            onClick={() => handleDownload(item)}
                          >
                            <Download size={14} className="mr-1" />
                            {(item.fileType ?? "PDF").toUpperCase()}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Nota sobre downloads */}
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
              <h3 className="font-bold text-amber-900 mb-3">Precisa de um documento específico?</h3>
              <p className="text-amber-700 text-sm mb-6">
                Nossa biblioteca de materiais técnicos está em constante atualização. Se não
                encontrou o que precisa, entre em contato — nossa equipe pode enviar documentos
                específicos por e-mail ou WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white"
                  onClick={() => window.open(WA_URL, "_blank")}
                >
                  <MessageCircle size={16} className="mr-2" />
                  Solicitar via WhatsApp
                </Button>
                <Button
                  variant="outline"
                  className="border-amber-300 text-amber-800 hover:bg-amber-100"
                  onClick={() => (window.location.href = "mailto:vendas@brsk.com.br")}
                >
                  <ExternalLink size={16} className="mr-2" />
                  vendas@brsk.com.br
                </Button>
              </div>
            </div>
          </div>
        </section>
      </PublicLayout>
    </ResourceGate>
  );
}
