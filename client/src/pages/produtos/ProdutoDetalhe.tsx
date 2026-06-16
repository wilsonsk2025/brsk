import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useParams, Link } from "wouter";
import { MessageCircle, ArrowLeft, Download, ChevronRight, Zap, Package, Tag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import SpecsBadges from "@/components/SpecsBadges";
import { formatAllSpecs } from "@/lib/specsUtils";
import LeadGateDialog from "@/components/LeadGateDialog";

const WA_BASE = `https://wa.me/5511993511560?text=`;

export default function ProdutoDetalhe() {
  // Suporta tanto /produtos/:slug quanto /produtos/:brand/:slug
  const params = useParams<{ slug: string; brand?: string }>();
  const slug = params.slug;
  const { data: product, isLoading } = trpc.products.bySlug.useQuery({ slug: slug ?? "" }, { enabled: !!slug });
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) {
    return (
      <PublicLayout title="Carregando...">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12">
            <Skeleton className="h-96 rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        </div>
      </PublicLayout>
    );
  }

  if (!product) {
    return (
      <PublicLayout title="Produto não encontrado">
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
              <Package size={36} className="text-gray-300" />
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-4">Produto não encontrado</h1>
            <p className="text-gray-500 mb-8">O produto que você está procurando não existe ou foi removido.</p>
            <Button asChild>
              <Link href="/produtos/paletrans/novos">
                <ArrowLeft size={16} className="mr-2" />
                Ver catálogo
              </Link>
            </Button>
          </div>
        </div>
      </PublicLayout>
    );
  }

  const images = Array.isArray(product.images) ? product.images : [];
  const specs = typeof product.technicalSpecs === "object" && product.technicalSpecs
    ? product.technicalSpecs as Record<string, string>
    : {};
  const specEntries = formatAllSpecs(specs);

  const waText = encodeURIComponent(`Olá! Tenho interesse no equipamento ${product.name}. Poderia me passar mais informações?`);
  const waUrl = `${WA_BASE}${waText}`;

  const brandColor = product.brandId === 2 ? "#10b981" : product.brandId === 3 ? "#10b981" : "#D32F2F";
  const conditionLabel = product.condition === "used" ? "Usado" : "Novo";
  const conditionColor = product.condition === "used" ? "bg-purple-600" : "bg-[#D32F2F]";

  return (
    <PublicLayout
      title={product.name}
      description={product.shortDescription ?? `Saiba mais sobre ${product.name} — SK Empilhadeiras.`}
    >
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/produtos/paletrans/novos" className="hover:text-gray-900 transition-colors">Produtos</Link>
            <ChevronRight size={14} />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Produto Principal */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Galeria */}
            <div>
              <div className="bg-gray-50 rounded-2xl overflow-hidden h-80 md:h-96 flex items-center justify-center mb-4 border border-gray-100">
                {images[activeImage] ? (
                  <img
                    src={images[activeImage]}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-gray-300">
                    <Zap size={64} />
                    <span className="text-sm font-medium">Imagem não disponível</span>
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        i === activeImage ? "border-[#D32F2F]" : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Informações */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                {product.category && (
                  <Badge className="bg-gray-100 text-gray-600 border-0 text-xs">{product.category}</Badge>
                )}
                <Badge className={`${conditionColor} text-white border-0 text-xs`}>{conditionLabel}</Badge>
              </div>

              <h1
                className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {product.name}
              </h1>

              {/* Preço em destaque para produtos usados/seminovos */}
              {product.condition === "used" && product.price && (
                <div className={`inline-flex items-center gap-3 rounded-2xl px-5 py-3 mb-5 border-2 ${(product as any).priceHighlight ? "bg-amber-50 border-amber-300" : "bg-gray-50 border-gray-200"}`}>
                  <Tag size={20} className={`${(product as any).priceHighlight ? "text-amber-600" : "text-gray-500"}`} />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Preço</div>
                    <div className={`text-2xl font-black ${(product as any).priceHighlight ? "text-amber-700" : "text-gray-900"}`}>
                      {product.price}
                    </div>
                  </div>
                  {(product as any).priceHighlight && (
                    <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">OFERTA</span>
                  )}
                </div>
              )}

              {product.shortDescription && (
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">{product.shortDescription}</p>
              )}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Button
                  size="lg"
                  className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold flex-1"
                  onClick={() => window.open(waUrl, "_blank")}
                >
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Proposta
                </Button>
                {product.pdfUrl && (
                  <LeadGateDialog
                    source="produtos"
                    productInterest={product.name}
                    onUnlocked={() => window.open(product.pdfUrl!, "_blank")}
                    trigger={
                      <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                        <Download size={16} className="mr-2" />
                        Data Sheet
                      </Button>
                    }
                  />
                )}
              </div>

              {/* Specs de destaque (elevação + capacidade) */}
              {Object.keys(specs).length > 0 && (
                <SpecsBadges specs={specs} accentColor={brandColor} />
              )}
              {/* Specs resumidas */}
              {specEntries.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 mt-6">
                  <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Especificações Principais</h3>
                  <div className="space-y-3">
                    {specEntries.slice(0, 6).map(({ key, value }) => (
                      <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                        <span className="text-gray-500 text-sm">{key}</span>
                        <span className="font-bold text-gray-900 text-sm font-mono">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Descrição Completa */}
      {product.description && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-black text-gray-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Sobre o Equipamento
              </h2>
              <div className="prose prose-gray max-w-none">
                {product.description.split("\n").map((para, i) => (
                  para.trim() ? <p key={i} className="text-gray-600 leading-relaxed mb-4">{para}</p> : null
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Ficha Técnica Completa */}
      {specEntries.length > 6 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className="text-2xl font-black text-gray-900 mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Ficha Técnica Completa
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {specEntries.map(({ key, value }) => (
                <div key={key} className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-gray-500 text-sm">{key}</span>
                  <span className="font-bold text-gray-900 text-sm font-mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Final */}
      <section className="py-16 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Interessado no {product.name}?
          </h2>
          <p className="text-gray-400 mb-8">
            Nossa equipe está pronta para apresentar uma proposta personalizada para sua operação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8"
              onClick={() => window.open(waUrl, "_blank")}
            >
              <MessageCircle size={18} className="mr-2" />
              Solicitar Proposta via WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              asChild
            >
              <Link href="/contato">
                Formulário de Contato
                <ChevronRight size={16} className="ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
