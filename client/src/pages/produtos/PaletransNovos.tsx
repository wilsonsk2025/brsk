import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { MessageCircle, Package, ArrowRight, Zap, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import SpecsBadges from "@/components/SpecsBadges";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre os equipamentos Paletrans novos.")}`;

export default function ProdutosPaletransNovos() {
  const { data: products, isLoading } = trpc.products.byBrand.useQuery({ brandId: 1 });
  const activeProducts = products?.filter((p) => p.active && p.condition === "new") ?? [];

  return (
    <PublicLayout
      title="Paletrans — Equipamentos Novos"
      description="Catálogo completo de empilhadeiras Paletrans novas. Elétricas, retráteis, pantográficas e mais. Distribuidor autorizado SK Empilhadeiras."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 30% 50%, #D32F2F 0%, transparent 60%)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold mb-4">
                Distribuidor Autorizado
              </Badge>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Paletrans<br /><span className="text-[#D32F2F]">Equipamentos Novos</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                Linha completa de empilhadeiras elétricas, retráteis, pantográficas e trilaterais. Faturamento direto de fábrica com suporte técnico SK incluso.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={18} className="mr-2" />
                Consultar Preços
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/contato">Solicitar Proposta</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : activeProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <Package size={36} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Catálogo em atualização</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Nosso catálogo está sendo atualizado. Entre em contato para consultar a disponibilidade de equipamentos Paletrans.
              </p>
              <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={16} className="mr-2" />
                Falar com Especialista
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Catálogo Paletrans
                  </h2>
                  <p className="text-gray-500 mt-1">{activeProducts.length} equipamento{activeProducts.length !== 1 ? "s" : ""} disponível{activeProducts.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeProducts.map((product) => {
                  const images = Array.isArray(product.images) ? product.images : [];
                  const specs = typeof product.technicalSpecs === "object" && product.technicalSpecs ? product.technicalSpecs as Record<string, string> : {};
                  return (
                    <Link key={product.id} href={`/produtos/${product.slug}`}>
                      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer group h-full flex flex-col">
                        <div className="h-52 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden relative">
                          {images[0] ? (
                            <img src={images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="flex flex-col items-center gap-3 text-gray-300">
                              <Zap size={48} />
                              <span className="text-sm font-medium">Paletrans</span>
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-[#D32F2F] text-white border-0 text-xs font-semibold">Novo</Badge>
                          </div>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          {product.category && (
                            <Badge className="bg-gray-100 text-gray-600 border-0 text-xs mb-3 self-start">{product.category}</Badge>
                          )}
                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#D32F2F] transition-colors">{product.name}</h3>
                          {product.shortDescription && (
                            <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.shortDescription}</p>
                          )}
                          {/* Specs de destaque: elevação e capacidade */}
                          {Object.keys(specs).length > 0 && (
                            <SpecsBadges specs={specs} compact accentColor="#D32F2F" />
                          )}
                          <div className="flex items-center text-[#D32F2F] text-sm font-semibold mt-auto pt-4 group-hover:gap-2 transition-all">
                            Ver detalhes
                            <ChevronRight size={16} className="ml-1" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Não encontrou o que procura?
          </h2>
          <p className="text-gray-400 mb-8">
            Nossa linha Paletrans é extensa. Fale com um especialista para encontrar o equipamento ideal para sua operação.
          </p>
          <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8" onClick={() => window.open(WA_URL, "_blank")}>
            <MessageCircle size={18} className="mr-2" />
            Consultar Especialista
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
