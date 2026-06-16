import ModeloPageTemplate from "../ModeloPageTemplate";

const MIMA_LOGO = "/manus-storage/mima-logo_9e3b0a3c.png";
const BRAND_COLOR = "#C8102E";

export default function TrilateralVNA() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "MiMA",
        brandColor: BRAND_COLOR,
        brandLogo: MIMA_LOGO,
        brandPath: "/solucoes/mima",
        brandLabel: "Soluções MiMA",
        name: "Trilateral VNA",
        subtitle: "Very Narrow Aisle — Corredor Estreito",
        badge: "Carro-chefe VNA",
        tagline:
          "A empilhadeira trilateral MiMA opera em corredores de apenas 1,6m, com garfos que giram 90° para ambos os lados — sem mover o equipamento. Máxima densidade de estocagem, máxima produtividade.",
        description:
          "Empilhadeira trilateral MiMA VNA para operação em corredores de 1,6m a 1,8m. Garfos trilaterais com rotação 90°, elevação até 12.500mm. Distribuidor oficial SK Empilhadeiras.",
        image: "/manus-storage/mima-narrow-aisle_38bff47d.png",
        specs: [
          { label: "Largura de corredor", value: "1,6m a 1,8m" },
          { label: "Altura de elevação", value: "Até 12.500mm" },
          { label: "Capacidade de carga", value: "1.000 a 1.500 kg" },
          { label: "Tipo de garfo", value: "Trilateral (rotação 90°)" },
          { label: "Alimentação", value: "Elétrica (bateria chumbo ou lítio)" },
          { label: "Guia de corredor", value: "Trilhos ou indutivo" },
          { label: "Operação", value: "Operador a bordo (cabine elevável)" },
          { label: "Aplicação", value: "Armazenagem vertical intensiva" },
        ],
        benefits: [
          "Corredor 60% mais estreito que empilhadeiras convencionais — até 60% mais posições de estoque no mesmo galpão",
          "Garfos trilaterais giram 90° sem mover o equipamento — picking ultra-rápido",
          "Elevação até 12.500mm — aproveitamento máximo do pé-direito",
          "Cabine elevável para o operador — ergonomia e visibilidade em qualquer altura",
          "Compatível com baterias de lítio A1 — zero paradas para troca de bateria",
          "Guia por trilhos ou sistema indutivo — precisão milimétrica no corredor",
          "ROI comprovado: redução de área de armazém e aumento de capacidade simultâneos",
        ],
        applications: [
          "Armazéns logísticos",
          "Centros de distribuição",
          "Indústria farmacêutica",
          "Indústria alimentícia",
          "E-commerce / fulfillment",
          "Câmaras frigoríficas",
          "Operações 24/7",
          "Alto giro de estoque",
        ],
        relatedModels: [
          { name: "Multidirecional", path: "/modelos/mima/multidirecional", image: "/manus-storage/mima-multidirectional_7a2e1f4b.png" },
          { name: "Articulada", path: "/modelos/mima/articulada", image: "/manus-storage/mima-articulated_d4c8e2a1.png" },
          { name: "Contrabalançada", path: "/modelos/mima/contrabalan%C3%A7ada", image: "/manus-storage/mima-counterbalance_b3f1d9e5.png" },
          { name: "Rebocador", path: "/modelos/mima/rebocador", image: "/manus-storage/mima-tow-tractor_69511ca7.png" },
        ],
      }}
    />
  );
}
