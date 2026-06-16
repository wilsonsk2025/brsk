import { useState, useEffect } from "react";
import { Link } from "wouter";
import PublicLayout from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Wrench,
  TrendingUp,
  Package,
  RefreshCw,
  Star,
  MapPin,
  Clock,
  Award,
  ChevronLeft,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import ResourcesLeadSection from "@/components/ResourcesLeadSection";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const WA_NUMBER = "5511993511560";
const WA_MSG = encodeURIComponent("Olá! Gostaria de saber mais sobre os equipamentos da SK Empilhadeiras.");
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

// Hero slides
const heroSlides = [
  {
    id: 1,
    title: "Empilhadeiras Elétricas",
    subtitle: "Paletrans — Alta Performance",
    badge: "Paletrans - Equipamentos elétricos para operação logística",
    color: "#D32F2F",
    icon: "⚡",
    features: ["Elétricas e Manuais", "Suporte SK incluso"],
    href: "/produtos/paletrans/novos",
  },
  {
    id: 2,
    title: "Equipamentos Especiais - Sideloaders e Trilaterais VNA",
    subtitle: "MiMA — Corredor Estreito",
    badge: "Especialidade SK",
    color: "#10b981",
    icon: "🏭",
    features: ["Corredores de 1,6m", "Até 15m de altura", "Máxima densidade"],
    href: "/produtos/mima",
  },
  {
    id: 3,
    title: "Baterias de Lítio",
    subtitle: "A1 Equipamentos — Alta Eficiência",
    badge: "Distribuidor Oficial A1",
    color: "#f59e0b",
    icon: "🔋",
    features: ["Zero emissão de CO₂", "Recarga em 1-2 horas", "Vida útil 3× maior"],
    href: "/solucoes/a1-lithium",
  },
];

// Metrics
const metrics = [
  { value: "350+", label: "Máquinas em Operação", icon: Package },
  { value: "120+", label: "Clientes Ativos", icon: Star },
  { value: "15+", label: "Anos de Experiência", icon: Award },
  { value: "600km", label: "Raio de Locação", icon: MapPin },
];

// Partners — logos reais do storage
const partners = [
  {
    name: "Paletrans",
    role: "Distribuidor Oficial",
    description: "Linha completa de empilhadeiras elétricas e equipamentos manuais. Representante nacional autorizado.",
    logo: "/manus-storage/LogoPaletrans_a4f91f79.png",
    fallbackText: "PALETRANS",
    color: "#1e40af",
    href: "/solucoes/paletrans",
    tag: "Vendas & Locação",
  },
  {
    name: "MiMA",
    role: "Distribuidor Oficial VNA",
    description: "Soluções para corredores estreitos (VNA). Trilaterais, pantográficas e sideloaders de alta densidade.",
    logo: "/manus-storage/mimalogo_c5829d07.png",
    fallbackText: "MiMA",
    color: "#D32F2F",
    href: "/solucoes/mima",
    tag: "Corredor Estreito - Vendas & Locação",
  },
  {
    name: "A1 Lithium",
    role: "Distribuidor Oficial",
    description: "Baterias de lítio de alta performance para empilhadeiras elétricas. Tecnologia de ponta, zero emissão.",
    logo: "/manus-storage/logo-a1-baterias_520a6418.png",
    fallbackText: "A1 LITHIUM",
    color: "#10b981",
    href: "/solucoes/a1-lithium",
    tag: "Baterias Lítio - Vendas & Locação",
  },
];

// Solutions (Três Pilares)
const solutions = [
  {
    icon: Package,
    title: "Venda de Equipamentos",
    description: "Linha completa de empilhadeiras Paletrans e toda linha MiMA de equipamentos especiais e VNA, tudo sob medida para sua operação.",
    href: "/produtos/paletrans/novos",
    color: "#D32F2F",
    bg: "from-red-900/40 to-red-950/60",
  },
  {
    icon: RefreshCw,
    title: "Aluguel de Frota",
    description: "Locação mensal com manutenção inclusa. Empilhadeiras elétricas de alto rendimento para operações fabris e logísticas.",
    href: "/aluguel",
    color: "#10b981",
    bg: "from-emerald-900/40 to-emerald-950/60",
  },
  {
    icon: Wrench,
    title: "Serviços Técnicos",
    description: "Manutenção preventiva e corretiva, peças originais Paletrans e MiMA com suporte técnico especializado e equipe certificada.",
    href: "/servicos",
    color: "#3b82f6",
    bg: "from-blue-900/40 to-blue-950/60",
  },
];

// Differentials hero
const differentials = [
  { icon: Shield, text: "Distribuidor 3 Grandes Marcas" },
  { icon: Zap, text: "Especialistas em Trilaterais VNA" },
  { icon: Clock, text: "Suporte técnico desde 2010" },
  { icon: TrendingUp, text: "Faturamento direto de fábrica" },
  { icon: RefreshCw, text: "Programa Trade-In exclusivo" },
  { icon: CheckCircle2, text: "Cobertura nacional em vendas" },
];

// Why SK differentials
const whySkItems = [
  {
    title: "Expertise Técnica - Diferencial",
    desc: "Especialistas certificados dentro das fábricas - em trilaterais VNA, pantográficas, retráteis e baterias de lítio — nós estamos onde outros não chegam.",
  },
  {
    title: "Disponibilidade Dedicada",
    desc: "Equipes Estrategicamente posicionadas em Jundiaí SP e Itajaí SC, com atendimento ágil e suporte técnico contínuo para toda sua frota.",
  },
  {
    title: "Transparência Total",
    desc: "Sem letras miúdas. Proposta clara, prazo cumprido e pós-venda que funciona de verdade.",
  },
];

// Stats grid
const statsGrid = [
  { value: "2010", label: "Fundação", sub: "Mais de 15 anos de mercado", color: "#D32F2F" },
  { value: "3", label: "Marcas Exclusivas", sub: "Paletrans · MiMA · A1", color: "#10b981" },
  { value: "100%", label: "Nacional", sub: "Vendas em todo o Brasil", color: "#3b82f6" },
  { value: "VANTAGEM", label: "Competitiva", sub: "ROI real e mensurável", color: "#f59e0b" },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const { data: featuredProducts } = trpc.products.featuredWithBrand.useQuery();

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <PublicLayout title="Home" description="SK Empilhadeiras — Distribuidora e locadora autorizada Paletrans, MiMA e A1 Lithium. Especialistas em intralogística desde 2010.">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden sk-gradient-hero">
        {/* Background: imagem de operação logística com overlay escuro */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80')`,
          }}
        />
        {/* Overlay escuro premium para manter legibilidade */}
        <div className="absolute inset-0 bg-[#0b0f19]/82" />
        {/* Gradient lateral vermelho */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19]/60 via-transparent to-transparent" />

        {/* Red accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#D32F2F] to-transparent opacity-60" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

          {/* Left: Content */}
          <div className={cn("space-y-8", isVisible ? "animate-fade-in-up" : "opacity-0")}>
            <div className="space-y-2">
              <Badge className="bg-[#D32F2F]/20 text-[#ef5350] border-[#D32F2F]/30 font-semibold tracking-wide">
                ✓ Autorizado · Paletrans · MiMA · A1 Lithium
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                A Força que{" "}
                <span className="text-[#D32F2F]">Movimenta</span>{" "}
                <span className="text-white">o Brasil</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl">
                Distribuidora e locadora autorizada de empilhadeiras elétricas, soluções VNA e baterias de lítio. Desde 2010, transformando operações logísticas em vantagem competitiva.
              </p>
            </div>

            {/* Differentials */}
            <div className="grid grid-cols-2 gap-2">
              {differentials.map((d, i) => (
                <div
                  key={i}
                  className={cn("flex items-center gap-2 text-sm text-gray-300", isVisible ? "animate-fade-in-up" : "opacity-0")}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <d.icon size={14} className="text-[#D32F2F] shrink-0" />
                  <span>{d.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/produtos/paletrans/novos">
                <Button
                  size="lg"
                  className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8 gap-2 sk-btn-scale shadow-lg shadow-red-900/30"
                >
                  Ver Equipamentos
                  <ChevronRight size={18} />
                </Button>
              </Link>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 font-bold px-8 gap-2 sk-btn-scale"
                >
                  <MessageCircle size={18} />
                  Falar com Especialista
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Equipment Card Slider */}
          <div className={cn("relative", isVisible ? "animate-fade-in-up delay-200" : "opacity-0")}>
            {/* Floating badge — reposicionado acima do card, não sobreposto aos botões */}
            <div className="flex justify-end mb-3">
              <div className="bg-[#D32F2F] text-white rounded-xl px-4 py-2 shadow-lg shadow-red-900/40 inline-flex flex-col items-end">
                <div className="text-xs font-bold tracking-wide">Desde 2010</div>
                <div className="text-[10px] opacity-80">Jundiaí — SP</div>
              </div>
            </div>

            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Card Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10" style={{backgroundColor: '#292828'}}>
                <div className="flex gap-2">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveSlide(i)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === activeSlide ? "w-8 bg-[#D32F2F]" : "w-3 bg-white/30"
                      )}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={14} className="text-white" />
                  </button>
                  <button
                    onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={14} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 min-h-[320px] flex flex-col justify-between" style={{backgroundColor: '#474747'}}>
                <div>
                  <Badge
                    className="mb-4 text-xs font-bold"
                    style={{ backgroundColor: `${slide.color}20`, color: '#318dd3', borderColor: `${slide.color}40` }}
                  >
                    {slide.badge}
                  </Badge>
                  <div className="text-6xl mb-4">{slide.icon}</div>
                  <h3 className="text-white text-xl font-black mb-1 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {slide.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">{slide.subtitle}</p>
                  <ul className="space-y-2">
                    {slide.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={14} style={{ color: slide.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={slide.href}>
                  <Button
                    className="mt-6 w-full font-bold gap-2 sk-btn-scale"
                    style={{ backgroundColor: slide.color }}
                  >
                    Ver Equipamentos
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>

              {/* Bottom accent */}
              <div className="h-1 w-full" style={{ backgroundColor: slide.color }} />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-10">
          <span className="text-xs tracking-widest uppercase"></span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── TRADE-IN BANNER ──────────────────────────────────────────────── */}
      {/* Sobe levemente sobre o hero com z-index e margin negativa */}
      <section className="relative -mt-8 z-20" style={{height: '309px'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-gray-100">
            {/* Left: Trade-In */}
            <div className="bg-[#10b981] p-8 md:p-10">
              <div className="flex items-center gap-2 mb-3">
                <RefreshCw size={20} className="text-white" />
                <span className="text-white/80 text-sm font-semibold uppercase tracking-wider">Programa Exclusivo</span>
              </div>
              <h3 className="text-white text-2xl md:text-3xl font-black mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Trade-In SK
              </h3>
              <p className="text-white/85 text-sm leading-relaxed mb-5">
                Sua empilhadeira usada como crédito de entrada na máquina nova. Avaliamos, negociamos e facilitamos a renovação da sua frota com as melhores condições do mercado.
              </p>
              <div className="flex justify-end gap-3 flex-wrap">
                <Link href="/trade-in">
                  <Button className="bg-white text-[#10b981] hover:bg-gray-50 font-bold gap-2 sk-btn-scale">
                    <RefreshCw size={16} />
                    Saiba Mais
                  </Button>
                </Link>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-[#065f46] text-white hover:bg-[#064e3b] font-bold gap-2 sk-btn-scale">
                    <MessageCircle size={16} />
                    Avaliar Agora
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Faturamento Direto */}
            <div className="bg-white p-8 md:p-10 border-l border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={20} className="text-[#D32F2F]" />
                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Condição Especial</span>
              </div>
              <h3 className="text-gray-900 text-2xl md:text-3xl font-black mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Faturamento Direto
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Linha MiMA e Paletrans com faturamento direto de fábrica. Condições exclusivas para empresas com necessidade de corredores estreitos e alta densidade de armazenagem.
              </p>
              <div className="flex justify-end">
                <Link href="/solucoes/mima">
                  <Button variant="outline" className="border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white font-bold gap-2 sk-btn-scale">
                    Conhecer Condições
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── METRICS ──────────────────────────────────────────────────────── */}
      <section className="sk-section-sm bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#D32F2F]/10 border border-[#D32F2F]/20 mb-4 group-hover:bg-[#D32F2F]/20 transition-colors">
                  <m.icon size={22} className="text-[#D32F2F]" />
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-1 font-mono-tech">{m.value}</div>
                <div className="text-gray-400 text-sm font-medium">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED EQUIPMENT ────────────────────────────────────────── */}
      <section className="sk-section bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 font-semibold mb-4">
                Equipamentos em Destaque
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Linha Completa de{" "}
                <span className="text-[#D32F2F]">Alta Performance</span>
              </h2>
              <p className="text-gray-500 text-lg mt-3 max-w-xl">
                Empilhadeiras elétricas, soluções VNA e baterias de lítio — tudo com suporte técnico SK incluso.
              </p>
            </div>
            <Link href="/produtos/paletrans/novos" className="shrink-0">
              <Button variant="outline" className="border-gray-200 text-gray-700 hover:border-[#D32F2F] hover:text-[#D32F2F] font-semibold gap-2 sk-btn-scale">
                Ver Catálogo Completo
                <ArrowRight size={15} />
              </Button>
            </Link>
          </div>

          {/* Equipment Carousel — dynamic from DB, Embla horizontal scroll + autoplay */}
          {featuredProducts && featuredProducts.length > 0 ? (
            <Carousel
              opts={{ align: "start", loop: true, dragFree: false, duration: 32 }}
              plugins={[Autoplay({ delay: 3500, stopOnInteraction: true, stopOnMouseEnter: true })]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {featuredProducts.map((prod) => {
                  const brandSlug = prod.brand?.slug ?? "paletrans";
                  const brandName = prod.brand?.name ?? "SK";
                  const brandColors: Record<string, string> = {
                    paletrans: "#D32F2F",
                    mima: "#10b981",
                    "a1-lithium": "#f59e0b",
                  };
                  const accentColor = brandColors[brandSlug] ?? "#D32F2F";
                  const productImage =
                    (prod.images as string[])?.[0] ||
                    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80";
                  const specs = prod.technicalSpecs as Record<string, string> | null;
                  const specTags: string[] = [];
                  if (specs) {
                    const elevKeys = ["Altura de Elevação", "Altura de elevação", "Elevação", "Altura Máxima"];
                    const capKeys = ["Capacidade de Carga", "Capacidade", "Carga Nominal"];
                    for (const k of elevKeys) { if (specs[k]) { specTags.push(specs[k]); break; } }
                    for (const k of capKeys) { if (specs[k]) { specTags.push(specs[k]); break; } }
                    if (specTags.length < 2) Object.values(specs).slice(0, 2 - specTags.length).forEach(v => specTags.push(v));
                  }
                  const href = `/produtos/${brandSlug}/${prod.slug}`;
                  return (
                    <CarouselItem
                      key={prod.id}
                      className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
                    >
                      <Link href={href}>
                        <div className="group relative rounded-2xl overflow-hidden bg-gray-900 cursor-pointer h-[340px] flex flex-col justify-end shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                          <img
                            src={productImage}
                            alt={prod.name}
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/40 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <span
                              className="text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider"
                              style={{ backgroundColor: accentColor }}
                            >
                              {brandName}
                            </span>
                          </div>
                          <div className="relative p-5">
                            {prod.category && (
                              <p className="text-gray-400 text-xs font-medium mb-1">{prod.category}</p>
                            )}
                            <h3
                              className="text-white font-bold text-lg leading-tight mb-3"
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {prod.name}
                            </h3>
                            {specTags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mb-4">
                                {specTags.map((tag, ti) => (
                                  <span
                                    key={ti}
                                    className="bg-white/10 text-white/80 text-[10px] px-2 py-0.5 rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            <div
                              className="flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                              style={{ color: accentColor }}
                            >
                              Ver catálogo <ArrowRight size={13} />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              {/* Navigation arrows — always visible */}
              <CarouselPrevious className="-left-5 border-gray-200 text-gray-600 hover:border-[#D32F2F] hover:text-[#D32F2F] hover:bg-white bg-white shadow-md" />
              <CarouselNext className="-right-5 border-gray-200 text-gray-600 hover:border-[#D32F2F] hover:text-[#D32F2F] hover:bg-white bg-white shadow-md" />
            </Carousel>
          ) : (
            /* Fallback skeleton while loading or empty */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-gray-100 h-[340px] animate-pulse" />
              ))}
            </div>
          )}

          {/* Bottom CTA bar */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/produtos/paletrans/novos">
              <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold px-8 gap-2 sk-btn-scale">
                Catálogo Paletrans
                <ArrowRight size={15} />
              </Button>
            </Link>
            <Link href="/produtos/mima">
              <Button variant="outline" className="border-gray-200 text-gray-700 hover:border-[#10b981] hover:text-[#10b981] font-bold px-8 gap-2 sk-btn-scale">
                Catálogo MiMA VNA
                <ArrowRight size={15} />
              </Button>
            </Link>
            <Link href="/produtos/a1-lithium">
              <Button variant="outline" className="border-gray-200 text-gray-700 hover:border-[#f59e0b] hover:text-[#f59e0b] font-bold px-8 gap-2 sk-btn-scale">
                Catálogo A1 Lithium
                <ArrowRight size={15} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PARTNERS ─────────────────────────────────────────────────────── */}
      <section className="sk-section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 font-semibold mb-4">
              Parceiros Estratégicos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Marcas de Referência Mundial
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Distribuidor oficial das três marcas líderes em intralogística. Acesso direto, suporte técnico certificado e condições exclusivas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partners.map((partner, i) => (
              <Link key={i} href={partner.href}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group h-full flex flex-col">
                  {/* Logo area — altura fixa para alinhar logos de tamanhos diferentes */}
                  <div className="h-20 flex items-center mb-6">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-auto object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                          const next = (e.target as HTMLImageElement).nextElementSibling;
                          if (next) next.classList.remove("hidden");
                        }} style={{ objectFit: 'scale-down', maxHeight: '99px', maxWidth: '220px', width: '220px', height: '99px', paddingTop: '4px', paddingBottom: '1px', marginTop: '9px', marginBottom: '11px', marginLeft: '3px' }}
                      />
                    ) : null}
                    <span
                      className={cn("font-black text-2xl tracking-widest", !partner.logo ? "" : "hidden")}
                      style={{ color: partner.color }}
                    >
                      {partner.fallbackText}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        className="text-xs font-semibold"
                        style={{ backgroundColor: `${partner.color}15`, color: partner.color, borderColor: `${partner.color}30` }}
                      >
                        {partner.tag}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{partner.name}</h3>
                    <p className="text-xs text-gray-400 font-medium mb-3">{partner.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{partner.description}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all" style={{ color: partner.color }}>
                    Conhecer soluções
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS (TRÊS PILARES) ──────────────────────────────────────── */}
      <section className="sk-section bg-[#0b0f19] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #D32F2F 0%, transparent 50%), radial-gradient(circle at 80% 50%, #10b981 0%, transparent 50%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="text-center mb-14">
            <Badge className="bg-white/10 text-white/80 border-white/20 font-semibold mb-4">
              O que fazemos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Três Pilares de Excelência
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Da venda ao suporte técnico, do aluguel à renovação de frota. A SK entrega soluções completas para sua operação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((sol, i) => (
              <Link key={i} href={sol.href}>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer group h-full">
                  <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80", sol.bg)} />
                  <div className="absolute inset-0 bg-[#0b0f19]/60" />

                  <div className="relative p-8 flex flex-col h-full min-h-[280px]">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${sol.color}25`, border: `1px solid ${sol.color}40` }}
                    >
                      <sol.icon size={24} style={{ color: sol.color }} />
                    </div>
                    <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {sol.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{sol.description}</p>
                    <div className="mt-6 flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all" style={{ color: sol.color }}>
                      Saiba mais
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SK ───────────────────────────────────────────────────────── */}
      <section className="sk-section bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <Badge className="bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20 font-semibold mb-4">
                Por que a SK?
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Não vendemos máquinas.{" "}
                <span className="text-[#D32F2F]">Entregamos vantagem competitiva.</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Desde 2010, a SK Empilhadeiras é mais que uma distribuidora de máquinas. Somos o parceiro estratégico que entende profundamente a operação de cada cliente e entregamos soluções que geram ROI real e mensurável.
              </p>
              <div className="space-y-4">
                {whySkItems.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#D32F2F] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={14} className="text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 mb-0.5">{item.title}</div>
                      <div className="text-gray-500 text-sm leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-8">
                <Link href="/sobre">
                  <Button className="bg-[#D32F2F] hover:bg-[#b71c1c] text-white font-bold gap-2 sk-btn-scale">
                    Nossa História
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-gray-200 text-gray-700 font-bold gap-2 sk-btn-scale">
                    <MessageCircle size={16} />
                    Falar com Especialista
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {statsGrid.map((stat, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="text-2xl font-black mb-1 font-mono-tech leading-tight" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="font-bold text-gray-900 text-sm mb-1">{stat.label}</div>
                  <div className="text-gray-400 text-xs">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RECURSOS SK — degustação + captura de leads ───────────────── */}
      <ResourcesLeadSection />

      {/* ── CTA FINAL ────────────────────────────────────────────────────── */}
      <section className="sk-section-sm bg-[#D32F2F] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 10% 50%, white 0%, transparent 50%), radial-gradient(circle at 90% 50%, white 0%, transparent 50%)`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Pronto para transformar sua operação?
          </h2>
          <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto">
            Fale agora com um especialista SK. Sem compromisso, com a expertise de quem entende de intralogística de verdade.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-[#D32F2F] hover:bg-gray-50 font-bold px-10 gap-2 sk-btn-scale shadow-lg"
              >
                <MessageCircle size={20} />
                Falar no WhatsApp Agora
              </Button>
            </a>
            <Link href="/calculadora-espaco">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/15 font-bold px-10 gap-2 sk-btn-scale"
              >
                <Play size={18} />
                Calcular Meu Espaço
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </PublicLayout>
  );
}
