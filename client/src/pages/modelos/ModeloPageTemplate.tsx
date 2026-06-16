import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Zap } from "lucide-react";
import ContactModal from "@/components/ContactModal";
import PublicLayout from "@/components/PublicLayout";

type BrandEnum = "Paletrans" | "MiMA" | "A1 Lithium" | "Outro";

export interface ModeloSpec {
  label: string;
  value: string;
}

export interface ModeloPageData {
  brand: BrandEnum;
  brandColor: string;       // hex
  brandLogo?: string;       // URL
  brandPath: string;        // "/solucoes/mima" ou "/solucoes/paletrans"
  brandLabel: string;       // "Soluções MiMA" ou "Soluções Paletrans"
  name: string;             // "Trilateral VNA"
  subtitle: string;         // "Very Narrow Aisle"
  tagline: string;          // frase de impacto
  description: string;      // parágrafo descritivo
  image: string;            // URL da imagem principal
  badge: string;            // "Carro-chefe VNA"
  specs: ModeloSpec[];      // ficha técnica
  benefits: string[];       // lista de benefícios
  applications: string[];   // aplicações típicas
  relatedModels?: { name: string; path: string; image?: string }[];
}

interface ModeloPageTemplateProps {
  data: ModeloPageData;
}

export default function ModeloPageTemplate({ data }: ModeloPageTemplateProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState("");

  const openModal = (intent: string) => {
    setModalIntent(intent);
    setModalOpen(true);
  };

  const WA_MSG = encodeURIComponent(
    `Olá, SK Empilhadeiras! Tenho interesse na ${data.brand} ${data.name}. Podem me enviar mais informações?`
  );
  const WA_URL = `https://wa.me/5511993511560?text=${WA_MSG}`;

  return (
    <PublicLayout
      title={`${data.name} ${data.brand} — SK Empilhadeiras`}
      description={data.description}
    >
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-800 transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href={data.brandPath} className="hover:text-gray-800 transition-colors">{data.brandLabel}</Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-gray-800">{data.name}</span>
        </div>
      </div>

      {/* Hero do modelo */}
      <section className="bg-[#0b0f19] py-16 md:py-24 overflow-hidden relative">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(ellipse at 70% 50%, ${data.brandColor} 0%, transparent 60%)`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Texto */}
            <div>
              <Link href={data.brandPath}>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white mb-6 -ml-2 gap-1">
                  <ArrowLeft size={14} />
                  {data.brandLabel}
                </Button>
              </Link>
              {data.brandLogo && (
                <img
                  src={data.brandLogo}
                  alt={data.brand}
                  className="h-8 object-contain brightness-0 invert mb-5 opacity-80"
                />
              )}
              <Badge
                className="mb-4 font-semibold text-xs"
                style={{ backgroundColor: `${data.brandColor}25`, color: data.brandColor, borderColor: `${data.brandColor}40` }}
              >
                {data.badge}
              </Badge>
              <h1
                className="text-4xl md:text-6xl font-black text-white mb-3 leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {data.name}
              </h1>
              <p className="text-xl font-semibold mb-4" style={{ color: data.brandColor }}>
                {data.subtitle}
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
                {data.tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="font-bold h-13 text-white px-8"
                  style={{ backgroundColor: data.brandColor }}
                  onClick={() => openModal("Cotação de equipamento novo")}
                >
                  <Zap size={18} className="mr-2" />
                  Solicitar Cotação
                </Button>
                <Button
                  size="lg"
                  className="font-bold h-13 text-white px-8"
                  style={{ backgroundColor: "#25D366" }}
                  onClick={() => window.open(WA_URL, "_blank")}
                >
                  <MessageCircle size={18} className="mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Imagem */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl opacity-20 blur-2xl"
                style={{ backgroundColor: data.brandColor }}
              />
              <img
                src={data.image}
                alt={`${data.brand} ${data.name}`}
                className="relative rounded-3xl w-full object-cover shadow-2xl"
                style={{ maxHeight: "420px" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ficha Técnica + Benefícios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Ficha técnica */}
            <div>
              <h2
                className="text-2xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Ficha Técnica
              </h2>
              <div className="space-y-0 border border-gray-100 rounded-2xl overflow-hidden">
                {data.specs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between px-5 py-4 ${
                      i % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <span className="text-sm text-gray-500 font-medium">{spec.label}</span>
                    <span className="text-sm font-bold text-gray-900 text-right max-w-[55%]">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
              <Button
                className="mt-6 w-full font-bold h-12"
                variant="outline"
                style={{ borderColor: data.brandColor, color: data.brandColor }}
                onClick={() => openModal("Informações técnicas")}
              >
                Solicitar Ficha Técnica Completa
              </Button>
            </div>

            {/* Benefícios + Aplicações */}
            <div className="space-y-10">
              <div>
                <h2
                  className="text-2xl font-black text-gray-900 mb-6"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Principais Benefícios
                </h2>
                <ul className="space-y-3">
                  {data.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 mt-0.5"
                        style={{ color: data.brandColor }}
                      />
                      <span className="text-gray-700 text-sm leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div>
                <h2
                  className="text-2xl font-black text-gray-900 mb-6"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Aplicações Típicas
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.applications.map((app) => (
                    <Badge
                      key={app}
                      variant="outline"
                      className="text-xs py-1.5 px-3 font-medium"
                      style={{ borderColor: `${data.brandColor}50`, color: data.brandColor }}
                    >
                      {app}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA de captura de lead */}
      <section className="py-16" style={{ backgroundColor: data.brandColor }}>
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Pronto para transformar sua operação?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Nossa equipe de especialistas analisa seu layout e apresenta a solução ideal.
            Sem compromisso, com toda a expertise SK.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white font-bold px-8 h-14"
              style={{ color: data.brandColor }}
              onClick={() => openModal("Cotação de equipamento novo")}
            >
              <Zap size={18} className="mr-2" />
              Solicitar Proposta
            </Button>
            <Button
              size="lg"
              className="font-bold px-8 h-14 text-white border-white/40 hover:bg-white/10"
              variant="outline"
              onClick={() => window.open(WA_URL, "_blank")}
            >
              <MessageCircle size={18} className="mr-2" />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Modelos relacionados */}
      {data.relatedModels && data.relatedModels.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2
              className="text-2xl font-black text-gray-900 mb-8"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Outros modelos {data.brand}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.relatedModels.map((m) => (
                <Link key={m.name} href={m.path}>
                  <div className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer group">
                    {m.image && (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="w-full h-24 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    )}
                    <p className="text-sm font-bold text-gray-900 group-hover:text-[var(--brand)] transition-colors">
                      {m.name}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-gray-400">Ver detalhes</span>
                      <ArrowRight size={11} className="text-gray-400" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Modal de contato */}
      <ContactModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        brand={data.brand}
        product={data.name}
        intent={modalIntent}
        accentColor={data.brandColor}
        brandLogo={data.brandLogo}
      />
    </PublicLayout>
  );
}
