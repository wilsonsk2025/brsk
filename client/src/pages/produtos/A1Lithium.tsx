import PublicLayout from "@/components/PublicLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { MessageCircle, Package, ArrowRight, Battery, ChevronRight, Zap, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import SpecsBadges from "@/components/SpecsBadges";

const WA_URL = `https://wa.me/5511993511560?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre as baterias A1 Lithium.")}`;

export default function ProdutosA1Lithium() {
  const { data: products, isLoading } = trpc.products.byBrand.useQuery({ brandId: 3 });
  const activeProducts = products?.filter((p) => p.active) ?? [];

  return (
    <PublicLayout
      title="A1 Lithium — Baterias de Lítio"
      description="Baterias de lítio A1 Lithium para empilhadeiras elétricas. Maior autonomia, menor manutenção e ROI comprovado vs. GLP."
    >
      {/* Hero */}
      <section className="relative bg-[#0b0f19] py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 70% 50%, #10b981 0%, transparent 60%)` }} />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 font-semibold mb-4">
                Tecnologia de Lítio · Exclusivo SK
              </Badge>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                A1 Lithium<br /><span className="text-emerald-400">Baterias de Lítio</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                A revolução energética para sua frota de empilhadeiras. Baterias de lítio com carregamento rápido, zero manutenção de eletrólito e vida útil superior a 8 anos.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={18} className="mr-2" />
                Calcular ROI
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/calculadora-litio-glp">Calculadora Lítio vs GLP</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Zap, label: "Carregamento Rápido", desc: "1-2h vs. 8h do chumbo-ácido", color: "#10b981" },
              { icon: TrendingUp, label: "Vida Útil 8+ anos", desc: "3x mais que baterias convencionais", color: "#3b82f6" },
              { icon: Battery, label: "Zero Manutenção", desc: "Sem adição de água ou equalização", color: "#8b5cf6" },
              { icon: Package, label: "ROI em 18-24 meses", desc: "Economia comprovada vs. GLP", color: "#f59e0b" },
            ].map((item) => (
              <div key={item.label} className="text-center p-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${item.color}15` }}>
                  <item.icon size={20} style={{ color: item.color }} />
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
          ) : activeProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <Battery size={36} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Catálogo em atualização</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Nosso catálogo A1 Lithium está sendo atualizado. Entre em contato para consultar modelos e especificações disponíveis para sua frota.
              </p>
              <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white" onClick={() => window.open(WA_URL, "_blank")}>
                <MessageCircle size={16} className="mr-2" />
                Consultar Baterias A1
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Linha A1 Lithium
                  </h2>
                  <p className="text-gray-500 mt-1">{activeProducts.length} produto{activeProducts.length !== 1 ? "s" : ""} disponível{activeProducts.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeProducts.map((product) => {
                  const images = Array.isArray(product.images) ? product.images : [];
                  const specs = typeof product.technicalSpecs === "object" && product.technicalSpecs ? product.technicalSpecs as Record<string, string> : {};
                  return (
                    <Link key={product.id} href={`/produtos/${product.slug}`}>
                      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <div className="h-52 bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center overflow-hidden relative">
                          {images[0] ? (
                            <img src={images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="flex flex-col items-center gap-3 text-emerald-300">
                              <Battery size={48} />
                              <span className="text-sm font-medium">A1 Lithium</span>
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-emerald-600 text-white border-0 text-xs font-semibold">Lítio</Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          {product.category && (
                            <Badge className="bg-gray-100 text-gray-600 border-0 text-xs mb-3">{product.category}</Badge>
                          )}
                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                          {product.shortDescription && (
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.shortDescription}</p>
                          )}
                          {Object.keys(specs).length > 0 && (
                            <SpecsBadges specs={specs} compact accentColor="#10b981" />
                          )}
                          <div className="flex items-center text-emerald-600 text-sm font-semibold">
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

      {/* CTA Calculadora */}
      <section className="py-16 bg-[#0b0f19]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 mb-4">ROI Comprovado</Badge>
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Calcule a Economia da sua Frota
          </h2>
          <p className="text-gray-400 mb-8">
            Use nossa calculadora para comparar os custos operacionais de lítio vs. GLP e descobrir em quanto tempo você recupera o investimento.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8" asChild>
              <Link href="/calculadora-litio-glp">
                <TrendingUp size={18} className="mr-2" />
                Calculadora Lítio vs GLP
              </Link>
            </Button>
            <Button size="lg" className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8" onClick={() => window.open(WA_URL, "_blank")}>
              <MessageCircle size={18} className="mr-2" />
              Falar com Especialista
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
