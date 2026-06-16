import ModeloPageTemplate from "../ModeloPageTemplate";

const MIMA_LOGO = "/manus-storage/mima-logo_9e3b0a3c.png";
const BRAND_COLOR = "#C8102E";

export default function Articulada() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "MiMA",
        brandColor: BRAND_COLOR,
        brandLogo: MIMA_LOGO,
        brandPath: "/solucoes/mima",
        brandLabel: "Soluções MiMA",
        name: "Articulada",
        subtitle: "Articulated Forklift",
        badge: "Sem Trilhos",
        tagline:
          "A empilhadeira articulada MiMA opera em corredores estreitos sem necessidade de trilhos guia — flexibilidade total para layouts que mudam com frequência.",
        description:
          "Empilhadeira articulada MiMA para corredores estreitos sem trilhos guia. Flexibilidade operacional em ambientes internos e externos. Distribuidor oficial SK Empilhadeiras.",
        image: "/manus-storage/mima-articulated_d4c8e2a1.png",
        specs: [
          { label: "Largura de corredor", value: "A partir de 2,0m" },
          { label: "Altura de elevação", value: "Até 11.000mm" },
          { label: "Capacidade de carga", value: "1.000 a 2.500 kg" },
          { label: "Articulação do mastro", value: "±90° (sem girar o equipamento)" },
          { label: "Guia de corredor", value: "Não necessário" },
          { label: "Alimentação", value: "Elétrica (bateria)" },
          { label: "Uso", value: "Interno e externo" },
          { label: "Piso", value: "Liso ou levemente irregular" },
        ],
        benefits: [
          "Opera sem trilhos guia — layout flexível, sem obras de instalação",
          "Mastro articula ±90° sem girar o equipamento — corredor mais estreito que contrabalançada",
          "Uso interno e externo — transita entre galpão e pátio sem troca de equipamento",
          "Ideal para layouts que mudam com frequência — sem infraestrutura fixa",
          "Menor custo de implantação comparado ao VNA com trilhos",
          "Alta elevação em espaço reduzido — até 11.000mm",
        ],
        applications: [
          "Galpões com layout variável",
          "Operações mistas (interno/externo)",
          "Indústria geral",
          "Distribuidoras",
          "Armazéns de médio porte",
          "Operações sem trilhos guia",
        ],
        relatedModels: [
          { name: "Trilateral VNA", path: "/modelos/mima/trilateral-vna", image: "/manus-storage/mima-narrow-aisle_38bff47d.png" },
          { name: "Multidirecional", path: "/modelos/mima/multidirecional", image: "/manus-storage/mima-multidirectional_7a2e1f4b.png" },
          { name: "Contrabalançada", path: "/modelos/mima/contrabalan%C3%A7ada", image: "/manus-storage/mima-counterbalance_b3f1d9e5.png" },
          { name: "Rebocador", path: "/modelos/mima/rebocador", image: "/manus-storage/mima-tow-tractor_69511ca7.png" },
        ],
      }}
    />
  );
}
