import ModeloPageTemplate from "../ModeloPageTemplate";

const PALETRANS_LOGO = "/manus-storage/paletrans-logo_e2242b32.svg";
const BRAND_COLOR = "#003087";

export default function Manual() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "Paletrans",
        brandColor: BRAND_COLOR,
        brandLogo: PALETRANS_LOGO,
        brandPath: "/solucoes/paletrans",
        brandLabel: "Soluções Paletrans",
        name: "Equipamentos Manuais TM",
        subtitle: "Transpaletes e Empilhadeiras Manuais",
        badge: "Custo-Benefício",
        tagline:
          "A linha manual Paletrans TM oferece transpaletes e empilhadeiras manuais de alta qualidade — robustos, confiáveis e com o mesmo padrão de engenharia da linha elétrica.",
        description:
          "Linha de equipamentos manuais Paletrans TM: transpaletes e empilhadeiras manuais. Alta qualidade, baixo custo de manutenção. Representante autorizado SK Empilhadeiras.",
        image: "/manus-storage/paletrans-logo_e2242b32.svg",
        specs: [
          { label: "Capacidade de carga", value: "1.000 a 3.000 kg" },
          { label: "Altura de elevação", value: "200mm (transpalet) a 3.000mm (empilhadeira)" },
          { label: "Comprimento dos garfos", value: "1.150mm (padrão) ou customizado" },
          { label: "Operação", value: "Manual (bomba hidráulica)" },
          { label: "Manutenção", value: "Mínima — sem bateria ou motor" },
          { label: "Uso", value: "Interno (qualquer piso)" },
          { label: "Modelos", value: "TM (transpalet), TME (empilhadeira manual)" },
          { label: "Peças", value: "Disponíveis em todo o Brasil" },
        ],
        benefits: [
          "Zero custo com energia — operação 100% manual, sem bateria ou tomada",
          "Manutenção mínima — apenas óleo hidráulico e vedações",
          "Robusto e durável — construção em aço de alta resistência",
          "Ideal para operações de baixo volume ou como equipamento de apoio",
          "Custo de aquisição muito baixo — ROI imediato",
          "Peças Paletrans disponíveis em todo o Brasil — sem risco de desabastecimento",
          "Linha completa: transpaletes, empilhadeiras e acessórios",
        ],
        applications: [
          "Pequenas empresas",
          "Operações de baixo volume",
          "Equipamento de apoio/reserva",
          "Docas e recebimento",
          "Locais sem tomada elétrica",
          "Operações ocasionais",
          "Câmaras frigoríficas (sem bateria)",
        ],
        relatedModels: [
          { name: "Transpalet PT/PTL", path: "/modelos/paletrans/transpalet" },
          { name: "Retrátil PR i-series", path: "/modelos/paletrans/retratil" },
          { name: "Patolada PX/TMe", path: "/modelos/paletrans/patolada" },
          { name: "Contrabalançada PC/TE", path: "/modelos/paletrans/contrabalancada" },
        ],
      }}
    />
  );
}
