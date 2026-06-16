import ModeloPageTemplate from "../ModeloPageTemplate";

const MIMA_LOGO = "/manus-storage/mima-logo_9e3b0a3c.png";
const BRAND_COLOR = "#C8102E";

export default function Contrabalancada() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "MiMA",
        brandColor: BRAND_COLOR,
        brandLogo: MIMA_LOGO,
        brandPath: "/solucoes/mima",
        brandLabel: "Soluções MiMA",
        name: "Contrabalançada Elétrica",
        subtitle: "Electric Counterbalance Forklift",
        badge: "Alta Capacidade",
        tagline:
          "Empilhadeira contrabalançada elétrica MiMA — robustez e performance para operações pesadas, com toda a eficiência e zero emissões da tecnologia elétrica.",
        description:
          "Empilhadeira contrabalançada elétrica MiMA, 3 e 4 rodas, capacidade até 8.000 kg. Alta performance para operações pesadas. Distribuidor oficial SK Empilhadeiras.",
        image: "/manus-storage/mima-counterbalance_b3f1d9e5.png",
        specs: [
          { label: "Capacidade de carga", value: "1.500 a 8.000 kg" },
          { label: "Altura de elevação", value: "Até 7.000mm" },
          { label: "Configuração", value: "3 rodas ou 4 rodas" },
          { label: "Alimentação", value: "Elétrica (bateria chumbo ou lítio)" },
          { label: "Transmissão", value: "AC trifásico" },
          { label: "Raio de giro", value: "A partir de 1.800mm" },
          { label: "Uso", value: "Interno e externo (piso regular)" },
          { label: "Emissões", value: "Zero emissões" },
        ],
        benefits: [
          "Zero emissões — ideal para operações em ambientes fechados e certificações ambientais",
          "Alta capacidade até 8.000 kg — substitui empilhadeiras a combustão com mais eficiência",
          "Motor AC trifásico — maior durabilidade, menor manutenção, regeneração de energia",
          "Versão 3 rodas: raio de giro mínimo para espaços reduzidos",
          "Versão 4 rodas: estabilidade máxima para cargas pesadas",
          "Compatível com baterias de lítio A1 — carregamento rápido, sem troca",
          "Baixo custo operacional vs. GLP ou diesel",
        ],
        applications: [
          "Indústria pesada",
          "Logística geral",
          "Operações em galpões fechados",
          "Certificações ISO 14001",
          "Frigoríficos",
          "Indústria química",
          "Operações com cargas pesadas",
        ],
        relatedModels: [
          { name: "Trilateral VNA", path: "/modelos/mima/trilateral-vna", image: "/manus-storage/mima-narrow-aisle_38bff47d.png" },
          { name: "Multidirecional", path: "/modelos/mima/multidirecional", image: "/manus-storage/mima-multidirectional_7a2e1f4b.png" },
          { name: "Articulada", path: "/modelos/mima/articulada", image: "/manus-storage/mima-articulated_d4c8e2a1.png" },
          { name: "Rebocador", path: "/modelos/mima/rebocador", image: "/manus-storage/mima-tow-tractor_69511ca7.png" },
        ],
      }}
    />
  );
}
