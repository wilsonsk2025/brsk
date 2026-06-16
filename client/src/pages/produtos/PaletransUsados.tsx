import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { MessageCircle, Package, ArrowRight, RefreshCw, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import SpecsBadges from "@/components/SpecsBadges";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre os equipamentos usados disponíveis.")}`;

export default function ProdutosPaletransUsados() {
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const usedProducts = products?.filter((p) => p.active && p.condition === "used") ?? [];

  return (
    <PublicLayout
      title="Equipamentos Usados"
      description="Empilhadeiras usadas revisadas e com garantia SK. Ótimo custo-benefício com suporte técnico especializado."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 70% 50%, #8b5cf6 0%, transparent 60%)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 font-semibold mb-4">
                Programa Trade-In · Usados Revisados
              </Badge>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Equipamentos<br /><span className="text-purple-400">Usados</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                Empilhadeiras usadas selecionadas, revisadas e com garantia SK. Excelente custo-benefício para operações que precisam de performance sem o investimento em equipamento novo.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={18} className="mr-2" />
                Consultar Disponibilidade
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/contato">Solicitar Avaliação Trade-In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Revisão Técnica", desc: "Checklist completo antes da venda" },
              { label: "Garantia SK", desc: "Cobertura de 3 a 6 meses" },
              { label: "Laudo de Condição", desc: "Relatório técnico detalhado" },
              { label: "Trade-In", desc: "Aceite seu usado como parte do pagamento" },
            ].map((item) => (
              <div key={item.label} className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                  <RefreshCw size={18} className="text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-1">{item.label}</h4>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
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
          ) : usedProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <Package size={36} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Sem estoque no momento</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                No momento não temos equipamentos usados em estoque. Entre em contato para ser avisado quando novos equipamentos chegarem ou para avaliar seu equipamento no programa Trade-In.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white" onClick={() => window.open(WA_URL, "_blank")}>
                  <MessageCircle size={16} className="mr-2" />
                  Avisar quando disponível
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contato">Programa Trade-In</Link>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Estoque Atual
                  </h2>
                  <p className="text-gray-500 mt-1">{usedProducts.length} equipamento{usedProducts.length !== 1 ? "s" : ""} disponível{usedProducts.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {usedProducts.map((product) => {
                  const images = Array.isArray(product.images) ? product.images : [];
                  const specs = typeof product.technicalSpecs === "object" && product.technicalSpecs ? product.technicalSpecs as Record<string, string> : {};
                  return (
                    <Link key={product.id} href={`/produtos/${product.slug}`}>
                      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <div className="h-52 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden relative">
                          {images[0] ? (
                            <img src={images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="flex flex-col items-center gap-3 text-gray-300">
                              <RefreshCw size={48} />
                              <span className="text-sm font-medium">Usado</span>
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-purple-600 text-white border-0 text-xs font-semibold">Usado</Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          {product.category && (
                            <Badge className="bg-gray-100 text-gray-600 border-0 text-xs mb-3">{product.category}</Badge>
                          )}
                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">{product.name}</h3>
                          {product.shortDescription && (
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.shortDescription}</p>
                          )}
                          {Object.keys(specs).length > 0 && (
                            <SpecsBadges specs={specs} compact accentColor="#7c3aed" />
                          )}
                          <div className="flex items-center text-purple-600 text-sm font-semibold">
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

      {/* CTA Trade-In */}
      <section className="py-16 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4">Programa Trade-In</Badge>
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Tem um equipamento para trocar?
          </h2>
          <p className="text-gray-400 mb-8">
            Avaliamos seu equipamento usado e aplicamos o valor como desconto na compra de um novo. Fale conosco para uma avaliação gratuita.
          </p>
          <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8" onClick={() => window.open(WA_URL, "_blank")}>
            <MessageCircle size={18} className="mr-2" />
            Avaliar meu equipamento
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
